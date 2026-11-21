import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { Inquiry } from '@/models/Inquiry';
import { InquiryFormSchema } from '@/lib/validations';
import { sendInquiryNotification } from '@/lib/email';
import { getCurrentAdmin } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = InquiryFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    const data = result.data;
    await connectToDatabase();

    const clientIp = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const userAgent = request.headers.get('user-agent') || '';

    // Step 1: Securely save inquiry into MongoDB first
    const inquiry = await Inquiry.create({
      status: 'new',
      customerName: data.customerName,
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      countryOrArea: data.countryOrArea,
      productOrCategoryInterest: data.productOrCategoryInterest,
      productId: data.productId || undefined,
      estimatedQuantity: data.estimatedQuantity,
      preferredPackaging: data.preferredPackaging,
      message: data.message,
      ipAddress: clientIp,
      userAgent,
      statusHistory: [
        {
          status: 'new',
          changedBy: 'System (Public Form)',
          note: 'Inquiry received via online portal',
          timestamp: new Date(),
        },
      ],
    });

    // Step 2: Attempt email dispatch (non-blocking for inquiry creation)
    const emailResult = await sendInquiryNotification({
      inquiryId: inquiry._id.toString(),
      customerName: data.customerName,
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      countryOrArea: data.countryOrArea,
      productOrCategoryInterest: data.productOrCategoryInterest,
      estimatedQuantity: data.estimatedQuantity,
      preferredPackaging: data.preferredPackaging,
      message: data.message,
    });

    // Step 3: Record email notification status
    inquiry.emailNotificationSent = emailResult.success;
    if (!emailResult.success && emailResult.error) {
      inquiry.emailError = emailResult.error;
    }
    await inquiry.save();

    return NextResponse.json({
      success: true,
      inquiryId: inquiry._id.toString(),
      message: 'Inquiry successfully received and queued for review.',
    });
  } catch (error) {
    console.error('Error creating inquiry:', error);
    return NextResponse.json(
      { error: 'An error occurred while submitting your quotation request. Please try again or call directly.' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [
        { customerName: regex },
        { companyName: regex },
        { email: regex },
        { phone: regex },
        { productOrCategoryInterest: regex },
      ];
    }

    const [inquiries, total] = await Promise.all([
      Inquiry.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Inquiry.countDocuments(query),
    ]);

    return NextResponse.json({
      inquiries,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return NextResponse.json({ error: 'Failed to retrieve inquiries' }, { status: 500 });
  }
}

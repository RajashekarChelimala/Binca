import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { Inquiry } from '@/models/Inquiry';
import { getCurrentAdmin } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();

    const headers = [
      'ID',
      'Date',
      'Status',
      'Customer Name',
      'Company Name',
      'Email',
      'Phone',
      'Area',
      'Product Interest',
      'Quantity',
      'Packaging',
      'Message',
    ];

    const rows = inquiries.map((inq) => [
      inq._id.toString(),
      new Date(inq.createdAt).toISOString(),
      inq.status,
      `"${(inq.customerName || '').replace(/"/g, '""')}"`,
      `"${(inq.companyName || '').replace(/"/g, '""')}"`,
      inq.email,
      `"${(inq.phone || '').replace(/"/g, '""')}"`,
      `"${(inq.countryOrArea || '').replace(/"/g, '""')}"`,
      `"${(inq.productOrCategoryInterest || '').replace(/"/g, '""')}"`,
      `"${(inq.estimatedQuantity || '').replace(/"/g, '""')}"`,
      `"${(inq.preferredPackaging || '').replace(/"/g, '""')}"`,
      `"${(inq.message || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    await recordAuditLog({
      action: 'EXPORT_INQUIRIES_CSV',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'Inquiry',
      details: { totalExported: inquiries.length },
    });

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="binca_inquiries_${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });
  } catch (error) {
    console.error('CSV Export Error:', error);
    return NextResponse.json({ error: 'Failed to export CSV' }, { status: 500 });
  }
}

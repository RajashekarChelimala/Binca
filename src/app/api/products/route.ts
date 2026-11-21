import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { Product } from '@/models/Product';
import { getCurrentAdmin } from '@/lib/auth';
import { ProductSchemaValidation } from '@/lib/validations';
import { recordAuditLog } from '@/lib/audit';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '50', 10);
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = {};

    if (categoryId) {
      query.categoryId = categoryId;
    }

    if (status === 'published') {
      query.isPublished = true;
    } else if (status === 'draft') {
      query.isPublished = false;
    }

    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [
        { 'name.en': regex },
        { 'name.ar': regex },
        { 'cutForm.en': regex },
        { 'cutForm.ar': regex },
        { 'slug.en': regex },
      ];
    }

    const [products, total] = await Promise.all([
      Product.find(query).populate('categoryId').sort({ sortOrder: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      Product.countDocuments(query),
    ]);

    return NextResponse.json({
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to retrieve products' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = ProductSchemaValidation.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const product = await Product.create(result.data);

    await recordAuditLog({
      action: 'CREATE_PRODUCT',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'Product',
      entityId: product._id.toString(),
      details: { nameEn: product.name.en, nameAr: product.name.ar, slug: product.slug },
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error: unknown) {
    console.error('Error creating product:', error);
    const msg = error instanceof Error ? error.message : 'Failed to create product';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

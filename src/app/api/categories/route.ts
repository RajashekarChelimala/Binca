import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { ProductCategory } from '@/models/ProductCategory';
import { getCurrentAdmin } from '@/lib/auth';
import { ProductCategorySchema } from '@/lib/validations';
import { recordAuditLog } from '@/lib/audit';

export async function GET() {
  try {
    await connectToDatabase();
    const categories = await ProductCategory.find().sort({ sortOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({ categories });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ error: 'Failed to retrieve categories' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = ProductCategorySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const category = await ProductCategory.create(result.data);

    await recordAuditLog({
      action: 'CREATE_CATEGORY',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'ProductCategory',
      entityId: category._id.toString(),
      details: { slug: category.slug, nameEn: category.name.en },
    });

    return NextResponse.json({ success: true, category }, { status: 201 });
  } catch (error: unknown) {
    console.error('Error creating category:', error);
    const msg = error instanceof Error ? error.message : 'Failed to create category';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

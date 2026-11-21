import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { ProductCategory } from '@/models/ProductCategory';
import { Product } from '@/models/Product';
import { getCurrentAdmin } from '@/lib/auth';
import { ProductCategorySchema } from '@/lib/validations';
import { recordAuditLog } from '@/lib/audit';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const result = ProductCategorySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const category = await ProductCategory.findByIdAndUpdate(id, result.data, {
      new: true,
      runValidators: true,
    });

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    await recordAuditLog({
      action: 'UPDATE_CATEGORY',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'ProductCategory',
      entityId: id,
      details: { slug: category.slug, nameEn: category.name.en },
    });

    return NextResponse.json({ success: true, category });
  } catch (error: unknown) {
    console.error('Error updating category:', error);
    const msg = error instanceof Error ? error.message : 'Failed to update category';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await connectToDatabase();

    // Check if category has associated products
    const productCount = await Product.countDocuments({ categoryId: id });
    if (productCount > 0) {
      return NextResponse.json(
        { error: `Cannot delete category: ${productCount} products are assigned to it. Reassign or delete products first.` },
        { status: 400 }
      );
    }

    const category = await ProductCategory.findByIdAndDelete(id);

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    await recordAuditLog({
      action: 'DELETE_CATEGORY',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'ProductCategory',
      entityId: id,
      details: { slug: category.slug, nameEn: category.name.en },
    });

    return NextResponse.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    console.error('Error deleting category:', error);
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { MediaAsset } from '@/models/MediaAsset';
import { getCurrentAdmin } from '@/lib/auth';
import { deleteFromCloudinary } from '@/lib/cloudinary';
import { recordAuditLog } from '@/lib/audit';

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
    const asset = await MediaAsset.findById(id);

    if (!asset) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
    }

    // Attempt deletion from Cloudinary
    await deleteFromCloudinary(asset.publicId);

    // Delete from MongoDB
    await MediaAsset.findByIdAndDelete(id);

    await recordAuditLog({
      action: 'DELETE_MEDIA',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'MediaAsset',
      entityId: id,
      details: { publicId: asset.publicId },
    });

    return NextResponse.json({ success: true, message: 'Asset deleted' });
  } catch (error) {
    console.error('Error deleting media asset:', error);
    return NextResponse.json({ error: 'Failed to delete media asset' }, { status: 500 });
  }
}

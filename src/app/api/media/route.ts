import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { MediaAsset } from '@/models/MediaAsset';
import { getCurrentAdmin } from '@/lib/auth';
import { uploadToCloudinary, isCloudinaryConfigured } from '@/lib/cloudinary';
import { recordAuditLog } from '@/lib/audit';

export async function GET(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '30', 10);
    const search = searchParams.get('search');
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = {};
    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [{ altEn: regex }, { altAr: regex }, { publicId: regex }];
    }

    const [assets, total] = await Promise.all([
      MediaAsset.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      MediaAsset.countDocuments(query),
    ]);

    return NextResponse.json({
      assets,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      cloudinaryConfigured: isCloudinaryConfigured(),
    });
  } catch (error) {
    console.error('Error fetching media assets:', error);
    return NextResponse.json({ error: 'Failed to retrieve media assets' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const altEn = (formData.get('altEn') as string) || '';
    const altAr = (formData.get('altAr') as string) || '';
    const folder = (formData.get('folder') as string) || 'binca/products';

    if (!file) {
      return NextResponse.json({ error: 'No image file uploaded' }, { status: 400 });
    }

    // Convert file to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let uploadResult;
    if (isCloudinaryConfigured()) {
      uploadResult = await uploadToCloudinary(buffer, folder);
    } else {
      // In dev environment without credentials, store mock asset
      console.warn('Cloudinary not configured. Generating simulated local asset for dev.');
      uploadResult = {
        publicId: `binca_local_${Date.now()}`,
        secureUrl: `https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80`,
        format: file.type.split('/')[1] || 'jpg',
        bytes: buffer.byteLength,
        width: 1200,
        height: 800,
      };
    }

    await connectToDatabase();
    const asset = await MediaAsset.create({
      publicId: uploadResult.publicId,
      secureUrl: uploadResult.secureUrl,
      format: uploadResult.format,
      bytes: uploadResult.bytes,
      width: uploadResult.width,
      height: uploadResult.height,
      altEn,
      altAr,
      folder,
    });

    await recordAuditLog({
      action: 'UPLOAD_MEDIA',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'MediaAsset',
      entityId: asset._id.toString(),
      details: { publicId: asset.publicId, secureUrl: asset.secureUrl },
    });

    return NextResponse.json({ success: true, asset }, { status: 201 });
  } catch (error: unknown) {
    console.error('Media upload error:', error);
    const msg = error instanceof Error ? error.message : 'Media upload failed';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

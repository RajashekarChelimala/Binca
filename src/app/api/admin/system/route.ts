import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/db';
import { getCurrentAdmin } from '@/lib/auth';
import { isCloudinaryConfigured } from '@/lib/cloudinary';
import { AdminUser } from '@/models/AdminUser';
import { MediaAsset } from '@/models/MediaAsset';
import { AuditLog } from '@/models/AuditLog';
import { seedInitialData } from '@/lib/seed';
import { recordAuditLog } from '@/lib/audit';

export async function GET() {
  try {
    const current = await getCurrentAdmin();
    if (!current) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (current.role !== 'superadmin') {
      return NextResponse.json({ error: 'Forbidden: Superadmin access required' }, { status: 403 });
    }

    await connectToDatabase();

    const [superadminCount, adminCount, mediaAssetCount, recentLogs] = await Promise.all([
      AdminUser.countDocuments({ role: 'superadmin' }),
      AdminUser.countDocuments({ role: 'admin' }),
      MediaAsset.countDocuments(),
      AuditLog.find({}).sort({ createdAt: -1 }).limit(30).lean(),
    ]);

    return NextResponse.json({
      health: {
        mongodbConnected: mongoose.connection.readyState === 1,
        databaseName: mongoose.connection.name || 'binca',
        cloudinaryConfigured: isCloudinaryConfigured(),
        emailConfigured: Boolean(process.env.RESEND_API_KEY || process.env.SMTP_HOST),
        superadminCount,
        adminCount,
        mediaAssetCount,
      },
      auditLogs: recentLogs,
    });
  } catch (error) {
    console.error('System diagnostics error:', error);
    return NextResponse.json({ error: 'Failed to load system diagnostics' }, { status: 500 });
  }
}

export async function POST() {
  try {
    const current = await getCurrentAdmin();
    if (!current) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (current.role !== 'superadmin') {
      return NextResponse.json({ error: 'Forbidden: Superadmin access required' }, { status: 403 });
    }

    const res = await seedInitialData(false);
    await recordAuditLog({
      action: 'SYSTEM_SEED_TRIGGERED',
      adminId: current.userId,
      adminEmail: current.email,
      entityType: 'System',
      details: res,
    });

    return NextResponse.json({ success: true, ...res });
  } catch (error) {
    console.error('System seed error:', error);
    return NextResponse.json({ error: 'Failed to run system initialization' }, { status: 500 });
  }
}

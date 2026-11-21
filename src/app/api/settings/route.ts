import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { SiteSettings } from '@/models/SiteSettings';
import { getCurrentAdmin } from '@/lib/auth';
import { SiteSettingsSchemaValidation } from '@/lib/validations';
import { recordAuditLog } from '@/lib/audit';

export async function GET() {
  try {
    await connectToDatabase();
    const settings = await SiteSettings.findOne().lean();
    return NextResponse.json({ settings });
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ error: 'Failed to retrieve site settings' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = SiteSettingsSchemaValidation.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      result.data,
      { upsert: true, new: true, runValidators: true }
    );

    await recordAuditLog({
      action: 'UPDATE_SITE_SETTINGS',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'SiteSettings',
      details: { updatedBy: admin.email },
    });

    return NextResponse.json({ success: true, settings });
  } catch (error: unknown) {
    console.error('Error updating site settings:', error);
    const msg = error instanceof Error ? error.message : 'Failed to update site settings';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { clearAdminSessionCookie, getCurrentAdmin } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function POST() {
  const currentAdmin = await getCurrentAdmin();
  if (currentAdmin) {
    await recordAuditLog({
      action: 'ADMIN_LOGOUT',
      adminId: currentAdmin.userId,
      adminEmail: currentAdmin.email,
      entityType: 'AdminUser',
      entityId: currentAdmin.userId,
    });
  }

  await clearAdminSessionCookie();
  return NextResponse.json({ success: true });
}

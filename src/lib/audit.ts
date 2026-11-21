import { connectToDatabase } from '@/lib/db';
import { AuditLog } from '@/models/AuditLog';

interface RecordAuditLogParams {
  action: string;
  adminEmail: string;
  adminId?: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}

export async function recordAuditLog(params: RecordAuditLogParams): Promise<void> {
  try {
    await connectToDatabase();
    await AuditLog.create({
      action: params.action,
      adminEmail: params.adminEmail,
      adminId: params.adminId,
      entityType: params.entityType,
      entityId: params.entityId,
      details: params.details,
      ipAddress: params.ipAddress,
      userAgent: params.userAgent,
    });
  } catch (error) {
    console.error('Failed to write audit log:', error);
  }
}

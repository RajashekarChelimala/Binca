import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { connectToDatabase } from '@/lib/db';
import { AdminUser } from '@/models/AdminUser';
import { getCurrentAdmin, hashPassword } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

const UpdateAdminSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  role: z.enum(['admin', 'superadmin']).optional(),
  isActive: z.boolean().optional(),
  newPassword: z.string().min(8).max(128).optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const current = await getCurrentAdmin();
    if (!current) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (current.role !== 'superadmin') {
      return NextResponse.json({ error: 'Forbidden: Superadmin access required' }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const parsed = UpdateAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.format() },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const target = await AdminUser.findById(id);
    if (!target) {
      return NextResponse.json({ error: 'Admin user not found' }, { status: 404 });
    }

    const isSelf = target._id.toString() === current.userId;
    if (isSelf && parsed.data.isActive === false) {
      return NextResponse.json({ error: 'You cannot deactivate your own account' }, { status: 400 });
    }
    if (isSelf && parsed.data.role && parsed.data.role !== 'superadmin') {
      return NextResponse.json({ error: 'You cannot demote your own superadmin role' }, { status: 400 });
    }

    if (parsed.data.name) target.name = parsed.data.name.trim();
    if (parsed.data.role) target.role = parsed.data.role;
    if (typeof parsed.data.isActive === 'boolean') target.isActive = parsed.data.isActive;
    if (parsed.data.newPassword) {
      target.passwordHash = await hashPassword(parsed.data.newPassword);
    }

    await target.save();

    await recordAuditLog({
      action: 'UPDATE_ADMIN_USER',
      adminId: current.userId,
      adminEmail: current.email,
      entityType: 'AdminUser',
      entityId: target._id.toString(),
      details: {
        updatedFields: Object.keys(parsed.data),
        targetEmail: target.email,
      },
    });

    return NextResponse.json({
      user: {
        _id: target._id,
        name: target.name,
        email: target.email,
        role: target.role,
        isActive: target.isActive,
        lastLoginAt: target.lastLoginAt,
        createdAt: target.createdAt,
      },
    });
  } catch (error) {
    console.error('Error updating admin user:', error);
    return NextResponse.json({ error: 'Failed to update admin user' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const current = await getCurrentAdmin();
    if (!current) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (current.role !== 'superadmin') {
      return NextResponse.json({ error: 'Forbidden: Superadmin access required' }, { status: 403 });
    }

    const { id } = await params;
    if (id === current.userId) {
      return NextResponse.json({ error: 'You cannot delete your own account' }, { status: 400 });
    }

    await connectToDatabase();
    const deleted = await AdminUser.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Admin user not found' }, { status: 404 });
    }

    await recordAuditLog({
      action: 'DELETE_ADMIN_USER',
      adminId: current.userId,
      adminEmail: current.email,
      entityType: 'AdminUser',
      entityId: id,
      details: { deletedEmail: deleted.email },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting admin user:', error);
    return NextResponse.json({ error: 'Failed to delete admin user' }, { status: 500 });
  }
}

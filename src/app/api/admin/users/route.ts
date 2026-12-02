import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { connectToDatabase } from '@/lib/db';
import { AdminUser } from '@/models/AdminUser';
import { getCurrentAdmin, hashPassword } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

const CreateAdminSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  role: z.enum(['admin', 'superadmin']).default('admin'),
});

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
    const users = await AdminUser.find({})
      .select('-passwordHash')
      .sort({ role: -1, createdAt: 1 })
      .lean();

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Error listing admin users:', error);
    return NextResponse.json({ error: 'Failed to load admin users' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const current = await getCurrentAdmin();
    if (!current) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (current.role !== 'superadmin') {
      return NextResponse.json({ error: 'Forbidden: Superadmin access required' }, { status: 403 });
    }

    const body = await request.json();
    const parsed = CreateAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { name, email, password, role } = parsed.data;
    const normalizedEmail = email.trim().toLowerCase();

    await connectToDatabase();
    const existing = await AdminUser.findOne({ email: normalizedEmail });
    if (existing) {
      return NextResponse.json(
        { error: 'An administrator with this email already exists' },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const created = await AdminUser.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role,
      isActive: true,
    });

    await recordAuditLog({
      action: 'CREATE_ADMIN_USER',
      adminId: current.userId,
      adminEmail: current.email,
      entityType: 'AdminUser',
      entityId: created._id.toString(),
      details: { email: created.email, role: created.role },
    });

    return NextResponse.json(
      {
        user: {
          _id: created._id,
          name: created.name,
          email: created.email,
          role: created.role,
          isActive: created.isActive,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating admin user:', error);
    return NextResponse.json({ error: 'Failed to create admin user' }, { status: 500 });
  }
}

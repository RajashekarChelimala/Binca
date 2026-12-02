import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { AdminUser } from '@/models/AdminUser';
import { verifyPassword, signAdminToken, setAdminSessionCookie, COOKIE_NAME } from '@/lib/auth';
import { AdminLoginSchema } from '@/lib/validations';
import { recordAuditLog } from '@/lib/audit';
import { ensureSuperAdmin } from '@/lib/bootstrap';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = AdminLoginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid login details', details: result.error.format() },
        { status: 400 }
      );
    }

    const { email, password } = result.data;
    await connectToDatabase();
    await ensureSuperAdmin();

    const admin = await AdminUser.findOne({ email: email.toLowerCase() });

    if (!admin || !admin.isActive) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const isMatch = await verifyPassword(password, admin.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Update last login
    admin.lastLoginAt = new Date();
    await admin.save();

    const token = await signAdminToken({
      userId: admin._id.toString(),
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    const isHttps = process.env.NEXT_PUBLIC_SITE_URL?.startsWith('https') || false;

    await setAdminSessionCookie(token);

    await recordAuditLog({
      action: 'ADMIN_LOGIN',
      adminId: admin._id.toString(),
      adminEmail: admin.email,
      entityType: 'AdminUser',
      entityId: admin._id.toString(),
      ipAddress: request.headers.get('x-forwarded-for') || 'local',
      userAgent: request.headers.get('user-agent') || '',
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Authentication service temporarily unavailable' },
      { status: 500 }
    );
  }
}

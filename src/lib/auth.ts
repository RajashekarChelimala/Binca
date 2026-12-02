import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

export const COOKIE_NAME = 'binca_admin_token';
const JWT_SECRET = process.env.ADMIN_JWT_SECRET || 'binca-secure-default-jwt-secret-key-32chars!';
const SECRET_KEY = new TextEncoder().encode(JWT_SECRET);

export interface AdminSessionPayload {
  userId: string;
  email: string;
  name: string;
  role: 'superadmin' | 'admin';
  exp?: number;
}

/**
 * Hash plain password with bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
}

/**
 * Verify plain password against hashed password
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Create a signed JWT token for admin session
 */
export async function signAdminToken(payload: Omit<AdminSessionPayload, 'exp'>): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(SECRET_KEY);
}

/**
 * Verify JWT token string and return decoded payload
 */
export async function verifyAdminToken(token: string): Promise<AdminSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload as unknown as AdminSessionPayload;
  } catch {
    return null;
  }
}

/**
 * Get current admin session from server components or route handlers
 */
export async function getCurrentAdmin(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

/**
 * Set session cookie in Response
 */
export async function setAdminSessionCookie(token: string) {
  const cookieStore = await cookies();
  const isHttps = process.env.NEXT_PUBLIC_SITE_URL?.startsWith('https') || false;
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24, // 24 hours
    path: '/',
  });
}

/**
 * Clear admin session cookie
 */
export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

/**
 * Verify session from NextRequest (for middleware)
 */
export async function verifySessionFromRequest(request: NextRequest): Promise<AdminSessionPayload | null> {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

/**
 * Require any authenticated admin (superadmin or admin)
 */
export async function requireAdmin(): Promise<AdminSessionPayload | null> {
  const admin = await getCurrentAdmin();
  if (!admin) return null;
  if (admin.role !== 'superadmin' && admin.role !== 'admin') return null;
  return admin;
}

/**
 * Require superadmin (developer) role
 */
export async function requireSuperAdmin(): Promise<AdminSessionPayload | null> {
  const admin = await getCurrentAdmin();
  if (!admin || admin.role !== 'superadmin') return null;
  return admin;
}

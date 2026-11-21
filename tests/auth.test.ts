import { describe, it, expect } from 'vitest';
import { hashPassword, verifyPassword, signAdminToken, verifyAdminToken } from '../src/lib/auth';

describe('Authentication & Cryptography', () => {
  it('hashes passwords securely and verifies correct plain passwords', async () => {
    const password = 'BincaOman2026!SecurePassword';
    const hash = await hashPassword(password);

    expect(hash).not.toBe(password);
    expect(hash.length).toBeGreaterThan(30);

    const isMatch = await verifyPassword(password, hash);
    expect(isMatch).toBe(true);

    const isWrongMatch = await verifyPassword('WrongPassword123', hash);
    expect(isWrongMatch).toBe(false);
  });

  it('signs and verifies JWT admin session tokens', async () => {
    const payload = {
      userId: '654321654321654321654321',
      email: 'admin@bincainternational.com',
      name: 'Binca Master Administrator',
      role: 'superadmin' as const,
    };

    const token = await signAdminToken(payload);
    expect(typeof token).toBe('string');
    expect(token.split('.').length).toBe(3); // Standard JWT 3 parts

    const verified = await verifyAdminToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.email).toBe(payload.email);
    expect(verified?.userId).toBe(payload.userId);
    expect(verified?.role).toBe('superadmin');
  });

  it('rejects tampered JWT tokens', async () => {
    const token = await signAdminToken({
      userId: '123',
      email: 'test@bincainternational.com',
      name: 'Admin',
      role: 'admin',
    });

    const tampered = token.slice(0, -6) + 'abcdef';
    const verified = await verifyAdminToken(tampered);
    expect(verified).toBeNull();
  });
});

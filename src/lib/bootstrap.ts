import { connectToDatabase } from '@/lib/db';
import { AdminUser } from '@/models/AdminUser';
import { hashPassword } from '@/lib/auth';

let bootstrapDone = false;
let bootstrapPromise: Promise<void> | null = null;

/**
 * Automatically creates the initial Superadmin (developer) account in MongoDB
 * on first application load using environment variables (never hardcoded).
 */
export async function ensureSuperAdmin(): Promise<void> {
  if (bootstrapDone) return;
  if (bootstrapPromise) return bootstrapPromise;

  bootstrapPromise = (async () => {
    try {
      await connectToDatabase();

      const existingSuperAdmin = await AdminUser.findOne({ role: 'superadmin' }).lean();
      if (existingSuperAdmin) {
        bootstrapDone = true;
        return;
      }

      const email = (process.env.SUPERADMIN_EMAIL || process.env.ADMIN_BOOTSTRAP_EMAIL || '').trim().toLowerCase();
      const password = process.env.SUPERADMIN_PASSWORD || process.env.ADMIN_BOOTSTRAP_PASSWORD || '';
      const name = process.env.SUPERADMIN_NAME || 'Superadmin (Developer)';

      if (!email || !password) {
        console.warn(
          '[Bootstrap] No superadmin exists and SUPERADMIN_EMAIL / SUPERADMIN_PASSWORD (or ADMIN_BOOTSTRAP_*) are not set in env.'
        );
        return;
      }

      // If an account with that email exists as regular admin, promote it to superadmin; otherwise create it
      const existingByEmail = await AdminUser.findOne({ email });
      const passwordHash = await hashPassword(password);

      if (existingByEmail) {
        existingByEmail.role = 'superadmin';
        existingByEmail.isActive = true;
        existingByEmail.passwordHash = passwordHash;
        await existingByEmail.save();
      } else {
        await AdminUser.create({
          email,
          name,
          passwordHash,
          role: 'superadmin',
          isActive: true,
        });
      }

      bootstrapDone = true;
    } catch (error) {
      console.error('[Bootstrap] ensureSuperAdmin error:', error);
    } finally {
      bootstrapPromise = null;
    }
  })();

  return bootstrapPromise;
}

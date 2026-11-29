import { NextRequest, NextResponse } from 'next/server';
import { seedInitialData } from '@/lib/seed';
import { getCurrentAdmin } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    const authHeader = request.headers.get('x-seed-token');
    const validSeedToken = process.env.SEED_TOKEN || 'binca-seed-secure-token-2026';

    const isAuthorized = (admin && admin.role === 'superadmin') || authHeader === validSeedToken;

    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized to trigger database seed' }, { status: 401 });
    }

    const force = request.nextUrl.searchParams.get('force') === 'true';
    const result = await seedInitialData(force);
    return NextResponse.json({ success: true, ...result });
  } catch (error: unknown) {
    console.error('Seed error:', error);
    const msg = error instanceof Error ? error.message : 'Database seeding failed';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

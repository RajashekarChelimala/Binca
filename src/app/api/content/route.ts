import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { PageContent } from '@/models/PageContent';
import { getCurrentAdmin } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const pageKey = searchParams.get('pageKey');

    if (pageKey) {
      const page = await PageContent.findOne({ pageKey }).lean();
      return NextResponse.json({ page });
    }

    const pages = await PageContent.find().select('pageKey seoTitle isPublished updatedAt').lean();
    return NextResponse.json({ pages });
  } catch (error) {
    console.error('Error fetching page content:', error);
    return NextResponse.json({ error: 'Failed to retrieve page content' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { pageKey, seoTitle, seoDescription, sections, isPublished } = body;

    if (!pageKey) {
      return NextResponse.json({ error: 'pageKey is required' }, { status: 400 });
    }

    await connectToDatabase();
    const page = await PageContent.findOneAndUpdate(
      { pageKey },
      {
        pageKey,
        seoTitle,
        seoDescription,
        sections,
        isPublished: isPublished ?? true,
      },
      { upsert: true, new: true, runValidators: true }
    );

    await recordAuditLog({
      action: 'UPDATE_PAGE_CONTENT',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'PageContent',
      entityId: pageKey,
      details: { pageKey },
    });

    return NextResponse.json({ success: true, page });
  } catch (error: unknown) {
    console.error('Error updating page content:', error);
    const msg = error instanceof Error ? error.message : 'Failed to update page content';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

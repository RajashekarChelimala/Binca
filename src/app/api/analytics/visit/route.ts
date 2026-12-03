import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { VisitorStat } from '@/models/VisitorStat';
import { getCurrentAdmin } from '@/lib/auth';

function formatDateKey(d: Date): string {
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

function formatMonthKey(d: Date): string {
  return d.toISOString().slice(0, 7); // YYYY-MM
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const isUniqueToday = Boolean(body?.isUniqueToday);

    const now = new Date();
    const dateKey = formatDateKey(now);
    const monthKey = formatMonthKey(now);

    await connectToDatabase();
    await VisitorStat.findOneAndUpdate(
      { dateKey },
      {
        $setOnInsert: { dateKey, monthKey },
        $inc: {
          pageViews: 1,
          uniqueVisitors: isUniqueToday ? 1 : 0,
        },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Visitor track error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectToDatabase();
    const now = new Date();
    const todayKey = formatDateKey(now);
    const thisMonthKey = formatMonthKey(now);

    const prevMonthDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
    const lastMonthKey = formatMonthKey(prevMonthDate);

    // Fetch last 180 days of stats for fast aggregation
    const sixMonthsAgo = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1));
    const startKey = formatDateKey(sixMonthsAgo);

    const [allTotals, recentDocs, admin] = await Promise.all([
      VisitorStat.aggregate([
        {
          $group: {
            _id: null,
            totalPageViews: { $sum: '$pageViews' },
            totalUniqueVisitors: { $sum: '$uniqueVisitors' },
          },
        },
      ]),
      VisitorStat.find({ dateKey: { $gte: startKey } }).sort({ dateKey: 1 }).lean(),
      getCurrentAdmin(),
    ]);

    const todayDoc = recentDocs.find((d) => d.dateKey === todayKey);
    const thisMonthViews = recentDocs
      .filter((d) => d.monthKey === thisMonthKey)
      .reduce((acc, d) => acc + (d.pageViews || 0), 0);
    const lastMonthViews = recentDocs
      .filter((d) => d.monthKey === lastMonthKey)
      .reduce((acc, d) => acc + (d.pageViews || 0), 0);

    const monthlyGrowthPct =
      lastMonthViews > 0
        ? Math.round(((thisMonthViews - lastMonthViews) / lastMonthViews) * 100)
        : thisMonthViews > 0
          ? 100
          : 0;

    const summary = {
      todayPageViews: todayDoc?.pageViews || 0,
      todayUniqueVisitors: todayDoc?.uniqueVisitors || 0,
      thisMonthViews,
      lastMonthViews,
      monthlyGrowthPct,
      totalPageViews: allTotals[0]?.totalPageViews || 0,
      totalUniqueVisitors: allTotals[0]?.totalUniqueVisitors || 0,
    };

    if (!admin) {
      return NextResponse.json({ summary });
    }

    // Build 14-day daily series (fill gaps with 0)
    const docMap = new Map(recentDocs.map((d) => [d.dateKey, d]));
    const dailySeries: Array<{ dateKey: string; label: string; pageViews: number; uniqueVisitors: number }> = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      const dk = formatDateKey(d);
      const found = docMap.get(dk);
      dailySeries.push({
        dateKey: dk,
        label: dk.slice(5), // MM-DD
        pageViews: found?.pageViews || 0,
        uniqueVisitors: found?.uniqueVisitors || 0,
      });
    }

    // Build 6-month monthly series
    const monthlySeries: Array<{ monthKey: string; label: string; pageViews: number; uniqueVisitors: number }> = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (let m = 5; m >= 0; m--) {
      const md = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - m, 1));
      const mk = formatMonthKey(md);
      const matching = recentDocs.filter((d) => d.monthKey === mk);
      monthlySeries.push({
        monthKey: mk,
        label: `${monthNames[md.getUTCMonth()]} ${String(md.getUTCFullYear()).slice(-2)}`,
        pageViews: matching.reduce((s, x) => s + (x.pageViews || 0), 0),
        uniqueVisitors: matching.reduce((s, x) => s + (x.uniqueVisitors || 0), 0),
      });
    }

    return NextResponse.json({ summary, dailySeries, monthlySeries });
  } catch (error) {
    console.error('Visitor stats fetch error:', error);
    return NextResponse.json({ error: 'Failed to load visitor analytics' }, { status: 500 });
  }
}

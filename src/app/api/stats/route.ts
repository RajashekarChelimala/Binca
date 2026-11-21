import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { Inquiry } from '@/models/Inquiry';
import { Product } from '@/models/Product';
import { ProductCategory } from '@/models/ProductCategory';
import { MediaAsset } from '@/models/MediaAsset';
import { getCurrentAdmin } from '@/lib/auth';

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();

    const [
      totalInquiries,
      newInquiries,
      inquiriesByStatus,
      recentInquiries,
      totalProducts,
      publishedProducts,
      draftProducts,
      totalCategories,
      totalMediaAssets,
    ] = await Promise.all([
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Inquiry.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Inquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
      Product.countDocuments(),
      Product.countDocuments({ isPublished: true }),
      Product.countDocuments({ isPublished: false }),
      ProductCategory.countDocuments(),
      MediaAsset.countDocuments(),
    ]);

    const statusCounts: Record<string, number> = {
      new: 0,
      contacted: 0,
      quotation_sent: 0,
      converted: 0,
      closed: 0,
    };

    inquiriesByStatus.forEach((item: { _id: string; count: number }) => {
      if (item._id) {
        statusCounts[item._id] = item.count;
      }
    });

    return NextResponse.json({
      stats: {
        totalInquiries,
        newInquiries,
        statusCounts,
        totalProducts,
        publishedProducts,
        draftProducts,
        totalCategories,
        totalMediaAssets,
      },
      recentInquiries,
    });
  } catch (error) {
    console.error('Error fetching admin dashboard stats:', error);
    return NextResponse.json({ error: 'Failed to retrieve stats' }, { status: 500 });
  }
}

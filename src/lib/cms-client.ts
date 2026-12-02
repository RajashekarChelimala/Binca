import { connectToDatabase, isDatabaseConnected } from '@/lib/db';
import { SiteSettings, ISiteSettings } from '@/models/SiteSettings';
import { PageContent, IPageContent } from '@/models/PageContent';
import { ProductCategory, IProductCategory } from '@/models/ProductCategory';
import { Product, IProduct } from '@/models/Product';
import { Locale } from '@/lib/i18n';

/**
 * Fetch global SiteSettings from MongoDB with error fallback
 */
export async function getSiteSettings(): Promise<Partial<ISiteSettings>> {
  try {
    const isConnected = await isDatabaseConnected();
    if (!isConnected) {
      return {};
    }
    const settings = await SiteSettings.findOne().lean();
    if (settings) {
      return JSON.parse(JSON.stringify(settings));
    }
    return {};
  } catch (error) {
    console.error('Failed to get site settings from database:', error);
    return {};
  }
}

/**
 * Fetch PageContent for a given pageKey
 */
export async function getPageContent(pageKey: string): Promise<Partial<IPageContent> | null> {
  try {
    const isConnected = await isDatabaseConnected();
    if (!isConnected) return null;
    const page = await PageContent.findOne({ pageKey, isPublished: true }).lean();
    if (page) {
      return JSON.parse(JSON.stringify(page));
    }
    return null;
  } catch (error) {
    console.error(`Failed to get page content for ${pageKey}:`, error);
    return null;
  }
}

/**
 * Fetch published product categories
 */
export async function getPublishedCategories(): Promise<IProductCategory[]> {
  try {
    const isConnected = await isDatabaseConnected();
    if (!isConnected) return [];
    await connectToDatabase();
    const categories = await ProductCategory.find({ isPublished: true })
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(categories));
  } catch (error) {
    console.error('Failed to get published categories:', error);
    return [];
  }
}

/**
 * Fetch published products with category filter and search
 */
export async function getPublishedProducts(options: {
  categorySlug?: string;
  isFeatured?: boolean;
  search?: string;
  limit?: number;
  locale?: Locale;
} = {}): Promise<IProduct[]> {
  try {
    const isConnected = await isDatabaseConnected();
    if (!isConnected) return [];
    await connectToDatabase();

    const query: Record<string, unknown> = { isPublished: true };

    if (options.categorySlug) {
      const category = await ProductCategory.findOne({ slug: options.categorySlug });
      if (category) {
        query.categoryId = category._id;
      }
    }

    if (options.isFeatured) {
      query.isFeatured = true;
    }

    if (options.search) {
      const regex = new RegExp(options.search, 'i');
      query.$or = [
        { 'name.en': regex },
        { 'name.ar': regex },
        { 'cutForm.en': regex },
        { 'cutForm.ar': regex },
        { 'description.en': regex },
        { 'description.ar': regex },
      ];
    }

    let productQuery = Product.find(query).populate('categoryId').sort({ sortOrder: 1, createdAt: -1 });

    if (options.limit) {
      productQuery = productQuery.limit(options.limit);
    }

    const products = await productQuery.lean();
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error('Failed to get published products:', error);
    return [];
  }
}

/**
 * Fetch single product by slug (English or Arabic)
 */
export async function getProductBySlug(slug: string): Promise<IProduct | null> {
  try {
    const isConnected = await isDatabaseConnected();
    if (!isConnected) return null;
    await connectToDatabase();
    const product = await Product.findOne({
      isPublished: true,
      $or: [{ 'slug.en': slug }, { 'slug.ar': slug }],
    })
      .populate('categoryId')
      .lean();

    if (product) {
      return JSON.parse(JSON.stringify(product));
    }
    return null;
  } catch (error) {
    console.error(`Failed to get product by slug ${slug}:`, error);
    return null;
  }
}

/**
 * Fetch related products from the same category
 */
export async function getRelatedProducts(categoryId: string | any, excludeProductId: string): Promise<IProduct[]> {
  try {
    const isConnected = await isDatabaseConnected();
    if (!isConnected) return [];
    await connectToDatabase();
    const catId = typeof categoryId === 'object' && categoryId?._id ? categoryId._id : categoryId;
    const products = await Product.find({
      isPublished: true,
      categoryId: catId,
      _id: { $ne: excludeProductId },
    })
      .limit(3)
      .lean();
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error('Failed to get related products:', error);
    return [];
  }
}

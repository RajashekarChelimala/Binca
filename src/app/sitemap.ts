import { MetadataRoute } from 'next';
import { connectToDatabase, isDatabaseConnected } from '@/lib/db';
import { Product } from '@/models/Product';
import { ProductCategory } from '@/models/ProductCategory';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bincainternational.com';
  const currentDate = new Date();

  // Static core pages
  const staticPages = [
    '',
    '/products',
    '/cold-storage',
    '/industries',
    '/about',
    '/contact',
    '/quote',
    '/privacy',
    '/terms',
  ];

  const staticEntries: MetadataRoute.Sitemap = [];

  for (const page of staticPages) {
    staticEntries.push({
      url: `${siteUrl}/en${page}`,
      lastModified: currentDate,
      changeFrequency: page === '' || page === '/products' ? 'daily' : 'weekly',
      priority: page === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          en: `${siteUrl}/en${page}`,
          ar: `${siteUrl}/ar${page}`,
        },
      },
    });

    staticEntries.push({
      url: `${siteUrl}/ar${page}`,
      lastModified: currentDate,
      changeFrequency: page === '' || page === '/products' ? 'daily' : 'weekly',
      priority: page === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          en: `${siteUrl}/en${page}`,
          ar: `${siteUrl}/ar${page}`,
        },
      },
    });
  }

  // Dynamic Product and Category Entries
  const dynamicEntries: MetadataRoute.Sitemap = [];

  try {
    const isConnected = await isDatabaseConnected();
    if (isConnected) {
      await connectToDatabase();

      const [categories, products] = await Promise.all([
        ProductCategory.find({ isPublished: true }).select('slug updatedAt').lean(),
        Product.find({ isPublished: true }).select('slug updatedAt').lean(),
      ]);

      // Category URLs
      for (const cat of categories) {
        dynamicEntries.push({
          url: `${siteUrl}/en/products?category=${cat.slug}`,
          lastModified: cat.updatedAt || currentDate,
          changeFrequency: 'weekly',
          priority: 0.8,
          alternates: {
            languages: {
              en: `${siteUrl}/en/products?category=${cat.slug}`,
              ar: `${siteUrl}/ar/products?category=${cat.slug}`,
            },
          },
        });
        dynamicEntries.push({
          url: `${siteUrl}/ar/products?category=${cat.slug}`,
          lastModified: cat.updatedAt || currentDate,
          changeFrequency: 'weekly',
          priority: 0.8,
          alternates: {
            languages: {
              en: `${siteUrl}/en/products?category=${cat.slug}`,
              ar: `${siteUrl}/ar/products?category=${cat.slug}`,
            },
          },
        });
      }

      // Individual Product URLs
      for (const prod of products) {
        const enSlug = prod.slug?.en;
        const arSlug = prod.slug?.ar || prod.slug?.en;

        if (enSlug) {
          dynamicEntries.push({
            url: `${siteUrl}/en/products/${enSlug}`,
            lastModified: prod.updatedAt || currentDate,
            changeFrequency: 'weekly',
            priority: 0.9,
            alternates: {
              languages: {
                en: `${siteUrl}/en/products/${enSlug}`,
                ar: `${siteUrl}/ar/products/${arSlug}`,
              },
            },
          });
          dynamicEntries.push({
            url: `${siteUrl}/ar/products/${arSlug}`,
            lastModified: prod.updatedAt || currentDate,
            changeFrequency: 'weekly',
            priority: 0.9,
            alternates: {
              languages: {
                en: `${siteUrl}/en/products/${enSlug}`,
                ar: `${siteUrl}/ar/products/${arSlug}`,
              },
            },
          });
        }
      }
    }
  } catch (error) {
    console.error('Error generating dynamic sitemap from database:', error);
  }

  return [...staticEntries, ...dynamicEntries];
}

import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';
import { getPublishedCategories, getPublishedProducts } from '@/lib/cms-client';
import { ProductCard } from '@/components/ProductCard';
import { Search, Filter, ShieldAlert } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface ProductsPageProps {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ category?: string; search?: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';

  const title = isArabic
    ? 'كتالوج اللحوم والأغذية المستوردة بالجملة في عمان | بينكا إنترناشيونال'
    : 'Wholesale Raw Meat & Food Import Catalog in Oman | Binca International';

  const description = isArabic
    ? 'تصفح قائمة قطع اللحوم النيئة المستوردة، لحوم الأبقار والضأن والدواجن والمأكولات البحرية للمطاعم في سلطنة عمان.'
    : 'Browse imported raw beef primal cuts, lamb carcasses, poultry, and seafood selections for restaurants and commercial buyers in Oman.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/products`,
      languages: {
        en: '/en/products',
        ar: '/ar/products',
      },
    },
  };
}

export default async function ProductsPage({ params, searchParams }: ProductsPageProps) {
  const { locale } = await params;
  const { category, search } = await searchParams;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);

  const [categories, products] = await Promise.all([
    getPublishedCategories(),
    getPublishedProducts({
      categorySlug: category,
      search,
      locale,
    }),
  ]);

  const activeCategory = categories.find((c) => c.slug === category);

  return (
    <div className="py-16 bg-[#fbfbfd] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold uppercase tracking-[0.2em] text-[#0e683d] mb-3">
            <span>{dict.nav.products}</span>
            <span>•</span>
            <span>{dict.common.bincaInternational}</span>
          </div>
          <h1 className="font-serif font-black text-3xl sm:text-5xl text-[#0a1c3d] tracking-tight">
            {activeCategory
              ? isArabic
                ? activeCategory.name.ar
                : activeCategory.name.en
              : isArabic
                ? 'كتالوج المنتجات المستوردة بالجملة'
                : 'Commercial Wholesale Product Range'}
          </h1>
          <p className="mt-4 text-base text-stone-600 leading-relaxed font-normal">
            {activeCategory
              ? isArabic
                ? activeCategory.description.ar
                : activeCategory.description.en
              : isArabic
                ? 'استكشف تشكيلتنا الموثوقة من الجوزا والشوماي والهارغاو والموموز وتيمبورا الروبيان المحفوظة في مخازن التبريد بمسقط.'
                : 'Explore our verified range of frozen Gyoza, Shumai, Hargao Prawn Dumplings, Momos, and Prawn Tempura maintained under continuous cold-storage conditions in Muscat.'}
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="bg-white rounded-2xl border border-stone-200/90 p-4 shadow-sm mb-12 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse overflow-x-auto pb-2 md:pb-0 text-xs font-semibold">
            <Link
              href={`/${locale}/products`}
              className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all font-bold ${
                !category
                  ? 'bg-[#0a1c3d] text-white shadow-md'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {dict.common.allCategories}
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${locale}/products?category=${cat.slug}`}
                className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all font-bold ${
                  category === cat.slug
                    ? 'bg-[#0a1c3d] text-white shadow-md'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {isArabic ? cat.name.ar : cat.name.en}
              </Link>
            ))}
          </div>

          {/* Search Bar */}
          <form method="GET" action={`/${locale}/products`} className="relative min-w-[280px]">
            {category && <input type="hidden" name="category" value={category} />}
            <input
              type="text"
              name="search"
              defaultValue={search || ''}
              placeholder={dict.common.search}
              className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#c84824] bg-stone-50/50"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-3" />
          </form>
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product._id.toString()} product={product} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-stone-200 p-12 text-center max-w-lg mx-auto shadow-sm">
            <ShieldAlert className="w-12 h-12 text-stone-400 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-stone-900 mb-1">
              {dict.common.noProductsFound}
            </h3>
            <p className="text-xs text-stone-500 mb-6">
              {isArabic
                ? 'جرّب إزالة الفلاتر أو البحث عن منتجات أخرى، أو تواصل مع مكتب التوريد مباشرة لتلبية احتياجاتك الخاصة.'
                : 'Try adjusting your search criteria, or contact our commercial supply desk directly for specialized procurement.'}
            </p>
            <Link
              href={`/${locale}/products`}
              className="px-5 py-2 rounded-lg text-xs font-semibold bg-emerald-800 text-white hover:bg-emerald-900 transition-colors"
            >
              {dict.common.allCategories}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

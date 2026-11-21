import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Locale, getDictionary } from '@/lib/i18n';
import { getProductBySlug, getRelatedProducts } from '@/lib/cms-client';
import { ProductCard } from '@/components/ProductCard';
import { ShieldCheck, Thermometer, Box, Truck, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

interface ProductDetailPageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  const isArabic = locale === 'ar';
  const title = isArabic ? product.name.ar : product.name.en;
  const description = isArabic ? product.description.ar : product.description.en;
  const primaryImage = product.images?.[0]?.url || '';

  return {
    title: `${title} | Binca International Oman`,
    description: description.slice(0, 160),
    alternates: {
      canonical: `/${locale}/products/${slug}`,
      languages: {
        en: `/en/products/${product.slug.en}`,
        ar: `/ar/products/${product.slug.ar || product.slug.en}`,
      },
    },
    openGraph: {
      title,
      description,
      images: primaryImage ? [{ url: primaryImage }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { locale, slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);
  const ArrowIcon = isArabic ? ArrowRight : ArrowLeft;

  const title = isArabic ? product.name.ar : product.name.en;
  const description = isArabic ? product.description.ar : product.description.en;
  const origin = isArabic ? product.originCountry?.ar : product.originCountry?.en;
  const cutForm = isArabic ? product.cutForm?.ar : product.cutForm?.en;
  const packaging = isArabic ? product.packagingStorage?.ar : product.packagingStorage?.en;

  const relatedProducts = await getRelatedProducts(
    product.categoryId.toString(),
    product._id.toString()
  );

  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0] || {
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    };

  // Schema.org Product structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description,
    image: primaryImage.url,
    category: (product.categoryId as { name?: { en: string; ar: string } })?.name?.en || 'Meat & Food Import',
    brand: {
      '@type': 'Brand',
      name: 'Binca International',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="py-12 bg-stone-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-stone-500 mb-8">
            <Link href={`/${locale}`} className="hover:text-stone-900 transition-colors">
              {dict.nav.home}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/products`} className="hover:text-stone-900 transition-colors">
              {dict.nav.products}
            </Link>
            <span>/</span>
            <span className="text-stone-900 font-semibold truncate max-w-xs">{title}</span>
          </nav>

          {/* Main Product Card Overview */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm p-6 sm:p-10 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Image Gallery */}
              <div className="space-y-4">
                <div className="relative h-96 sm:h-[450px] w-full rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
                  <Image
                    src={primaryImage.url}
                    alt={isArabic ? primaryImage.altAr || title : primaryImage.altEn || title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                {product.images && product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {product.images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative h-20 rounded-lg overflow-hidden bg-stone-100 border border-stone-200 cursor-pointer"
                      >
                        <Image
                          src={img.url}
                          alt={title}
                          fill
                          className="object-cover hover:opacity-80 transition-opacity"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Specifications & Details */}
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{origin || (isArabic ? 'استيراد دولي معتمد' : 'Verified Commercial Import')}</span>
                  </div>
                  <h1 className="font-serif font-black text-2xl sm:text-4xl text-stone-900 leading-tight">
                    {title}
                  </h1>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed">
                  {description}
                </p>

                {/* Highlights Grid */}
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-stone-100 text-xs">
                  {cutForm && (
                    <div className="p-3 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-stone-500 block mb-1">{dict.common.cutForm}</span>
                      <span className="font-bold text-stone-900">{cutForm}</span>
                    </div>
                  )}
                  {packaging && (
                    <div className="p-3 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-stone-500 block mb-1">{dict.common.storagePackaging}</span>
                      <span className="font-bold text-stone-900">{packaging}</span>
                    </div>
                  )}
                </div>

                {/* Specifications List */}
                {product.specifications && product.specifications.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-sm text-stone-900 uppercase tracking-wider">
                      {dict.common.specifications}
                    </h3>
                    <div className="border border-stone-200 rounded-lg overflow-hidden text-xs">
                      {product.specifications.map((spec, i) => (
                        <div
                          key={i}
                          className={`flex justify-between p-3 ${
                            i % 2 === 0 ? 'bg-stone-50' : 'bg-white'
                          } border-b last:border-0 border-stone-200`}
                        >
                          <span className="font-medium text-stone-600">
                            {isArabic ? spec.labelAr : spec.labelEn}
                          </span>
                          <span className="font-bold text-stone-900">
                            {isArabic ? spec.valueAr : spec.valueEn}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direct Action Area */}
                <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <Link
                    href={`/${locale}/quote?productId=${product._id}&productName=${encodeURIComponent(title)}`}
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md transition-colors"
                  >
                    {dict.common.requestAQuote}
                  </Link>
                  <Link
                    href={`/${locale}/products`}
                    className="inline-flex items-center justify-center space-x-1.5 rtl:space-x-reverse px-6 py-3.5 rounded-lg text-sm font-semibold border border-stone-300 text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    <ArrowIcon className="w-4 h-4" />
                    <span>{dict.common.backToCatalog}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <div className="mb-8">
                <h2 className="font-serif font-black text-2xl text-stone-900">
                  {dict.common.relatedProducts}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel._id.toString()} product={rel} locale={locale} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

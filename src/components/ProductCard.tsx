import Link from 'next/link';
import Image from 'next/image';
import { Locale, getDictionary } from '@/lib/i18n';
import { IProduct } from '@/models/Product';
import { ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

interface ProductCardProps {
  product: IProduct;
  locale: Locale;
}

export function ProductCard({ product, locale }: ProductCardProps) {
  const dict = getDictionary(locale);
  const isArabic = locale === 'ar';
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const title = isArabic ? product.name.ar : product.name.en;
  const slug = isArabic ? product.slug.ar || product.slug.en : product.slug.en;
  const description = isArabic ? product.description.ar : product.description.en;
  const cutForm = isArabic ? product.cutForm?.ar : product.cutForm?.en;
  const origin = isArabic ? product.originCountry?.ar : product.originCountry?.en;

  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0] || {
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      altEn: title,
      altAr: title,
    };

  const availabilityBadgeColors: Record<string, string> = {
    in_stock: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    upon_request: 'bg-amber-100 text-amber-800 border-amber-300',
    seasonal: 'bg-blue-100 text-blue-800 border-blue-300',
    out_of_stock: 'bg-stone-200 text-stone-700 border-stone-300',
  };

  const statusLabel =
    dict.availability[product.availabilityStatus as keyof typeof dict.availability] ||
    dict.availability.upon_request;

  return (
    <div className="group bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md hover:border-amber-400 transition-all flex flex-col justify-between">
      <div>
        {/* Product Image Frame */}
        <div className="relative h-52 w-full bg-stone-100 overflow-hidden">
          <Image
            src={primaryImage.url}
            alt={isArabic ? primaryImage.altAr || title : primaryImage.altEn || title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3">
            <span
              className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full border shadow-sm ${
                availabilityBadgeColors[product.availabilityStatus] || availabilityBadgeColors.upon_request
              }`}
            >
              {statusLabel}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5">
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-emerald-800 font-semibold mb-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{origin || (isArabic ? 'استيراد دولي معتمد' : 'Verified International Import')}</span>
          </div>

          <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-emerald-800 transition-colors line-clamp-1 mb-2">
            <Link href={`/${locale}/products/${slug}`}>{title}</Link>
          </h3>

          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
            {description}
          </p>

          {cutForm && (
            <div className="border-t border-stone-100 pt-3 flex justify-between text-xs text-stone-500">
              <span className="font-medium">{dict.common.cutForm}:</span>
              <span className="text-stone-800 font-semibold">{cutForm}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="p-5 pt-0 border-t border-stone-100 mt-2 flex items-center justify-between gap-2">
        <Link
          href={`/${locale}/products/${slug}`}
          className="text-xs font-semibold text-emerald-800 hover:text-emerald-600 flex items-center space-x-1 rtl:space-x-reverse transition-colors py-2"
        >
          <span>{dict.common.viewDetails}</span>
          <ArrowIcon className="w-3.5 h-3.5" />
        </Link>
        <Link
          href={`/${locale}/quote?productId=${product._id}&productName=${encodeURIComponent(title)}`}
          className="px-3.5 py-1.5 text-xs font-semibold rounded bg-amber-500 hover:bg-amber-400 text-stone-950 transition-colors shadow-sm"
        >
          {dict.common.inquireNow}
        </Link>
      </div>
    </div>
  );
}

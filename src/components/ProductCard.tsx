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
    in_stock: 'bg-[#0e683d]/10 text-[#0e683d] border-[#0e683d]/25 backdrop-blur-md',
    upon_request: 'bg-[#c84824]/10 text-[#c84824] border-[#c84824]/25 backdrop-blur-md',
    seasonal: 'bg-[#0a1c3d]/10 text-[#0a1c3d] border-[#0a1c3d]/25 backdrop-blur-md',
    out_of_stock: 'bg-stone-200 text-stone-700 border-stone-300',
  };

  const statusLabel =
    dict.availability[product.availabilityStatus as keyof typeof dict.availability] ||
    dict.availability.upon_request;

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#c84824]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Product Image Frame */}
        <div className="relative h-56 w-full bg-stone-100 overflow-hidden">
          <Image
            src={primaryImage.url}
            alt={isArabic ? primaryImage.altAr || title : primaryImage.altEn || title}
            fill
            className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3.5 right-3.5 rtl:right-auto rtl:left-3.5">
            <span
              className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full border shadow-sm ${
                availabilityBadgeColors[product.availabilityStatus] || availabilityBadgeColors.upon_request
              }`}
            >
              {statusLabel}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-[#0e683d] font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0e683d]" />
            <span>{origin || (isArabic ? 'استيراد دولي معتمد' : 'Verified International Import')}</span>
          </div>

          <h3 className="font-serif font-bold text-xl text-[#0a1c3d] group-hover:text-[#c84824] transition-colors line-clamp-1 mb-2">
            <Link href={`/${locale}/products/${slug}`}>{title}</Link>
          </h3>

          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
            {description}
          </p>

          {cutForm && (
            <div className="border-t border-stone-100 pt-3.5 flex justify-between text-xs text-stone-500">
              <span className="font-medium">{dict.common.cutForm}:</span>
              <span className="text-[#0a1c3d] font-bold">{cutForm}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="p-6 pt-0 border-t border-stone-100 mt-2 flex items-center justify-between gap-3">
        <Link
          href={`/${locale}/products/${slug}`}
          className="text-xs font-bold text-[#0a1c3d] hover:text-[#c84824] flex items-center space-x-1.5 rtl:space-x-reverse transition-colors py-2"
        >
          <span>{dict.common.viewDetails}</span>
          <ArrowIcon className="w-3.5 h-3.5" />
        </Link>
        <Link
          href={`/${locale}/quote?productId=${product._id}&productName=${encodeURIComponent(title)}`}
          className="px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-[#c84824] to-[#b03c1b] hover:from-[#d95b36] hover:to-[#c84824] text-white transition-all shadow-md shadow-[#c84824]/20 hover:shadow-[#c84824]/35 hover:-translate-y-0.5"
        >
          {dict.common.inquireNow}
        </Link>
      </div>
    </div>
  );
}

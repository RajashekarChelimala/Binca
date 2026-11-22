import { Locale, getDictionary } from '@/lib/i18n';
import { QuoteForm } from '@/components/QuoteForm';
import { ShieldCheck, Clock, FileText } from 'lucide-react';
import type { Metadata } from 'next';

interface QuotePageProps {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ productId?: string; productName?: string }>;
}

export async function generateMetadata({ params }: QuotePageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  return {
    title: isArabic
      ? 'طلب تسعيرة تجارية | بينكا إنترناشيونال عمان'
      : 'Request a Commercial Quotation | Binca International Oman',
    description: isArabic
      ? 'اطلب عرض أسعار مخصص للكميات التجارية من اللحوم النيئة والأغذية المستوردة للمطاعم في سلطنة عمان.'
      : 'Request a customized wholesale quotation for imported raw meat and food products in Oman.',
    alternates: {
      canonical: `/${locale}/quote`,
      languages: { en: '/en/quote', ar: '/ar/quote' },
    },
  };
}

export default async function QuotePage({ params, searchParams }: QuotePageProps) {
  const { locale } = await params;
  const { productId, productName } = await searchParams;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);

  return (
    <div className="bg-[#fbfbfd] min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-[#0e683d] uppercase tracking-[0.2em] mb-3">
            <span>{dict.nav.requestQuote}</span>
            <span>•</span>
            <span>{dict.common.bincaInternational}</span>
          </div>
          <h1 className="font-serif font-black text-3xl sm:text-5xl lg:text-6xl text-[#0a1c3d] tracking-tight leading-tight">
            {dict.quoteForm.title}
          </h1>
          <p className="mt-4 text-base text-stone-600 leading-relaxed font-normal">
            {dict.quoteForm.subtitle}
          </p>
        </div>

        {/* Feature Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-xs">
          <div className="bg-white p-4 rounded-xl border border-stone-200 flex items-center space-x-3 rtl:space-x-reverse shadow-sm">
            <Clock className="w-5 h-5 text-[#c84824] shrink-0" />
            <span className="text-stone-700 font-medium">
              {isArabic ? 'استجابة سريعة لطلبات التوريد' : 'Fast response within business hours'}
            </span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-stone-200 flex items-center space-x-3 rtl:space-x-reverse shadow-sm">
            <FileText className="w-5 h-5 text-[#c84824] shrink-0" />
            <span className="text-stone-700 font-medium">
              {isArabic ? 'عروض أسعار تجارية مفصلة' : 'Transparent wholesale price sheets'}
            </span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-stone-200 flex items-center space-x-3 rtl:space-x-reverse shadow-sm">
            <ShieldCheck className="w-5 h-5 text-[#0e683d] shrink-0" />
            <span className="text-stone-700 font-medium">
              {isArabic ? 'سلسلة تبريد مضمونة من مسقط' : 'Guaranteed cold storage supply in Oman'}
            </span>
          </div>
        </div>

        {/* Form */}
        <QuoteForm
          locale={locale}
          defaultProductId={productId}
          defaultProductName={productName}
        />
      </div>
    </div>
  );
}

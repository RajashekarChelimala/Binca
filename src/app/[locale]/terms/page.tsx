import { Locale, getDictionary } from '@/lib/i18n';
import { getPageContent } from '@/lib/cms-client';
import type { Metadata } from 'next';

interface TermsPageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: TermsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  return {
    title: isArabic ? 'الشروط والأحكام | بينكا إنترناشيونال' : 'Terms & Conditions | Binca International',
    description: 'Commercial supply terms and quotation policies for Binca International in Oman.',
    alternates: {
      canonical: `/${locale}/terms`,
      languages: { en: '/en/terms', ar: '/ar/terms' },
    },
  };
}

export default async function TermsPage({ params }: TermsPageProps) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);
  const pageContent = await getPageContent('terms');
  const section = pageContent?.sections?.find((s) => s.sectionKey === 'terms_body');

  const title = isArabic
    ? section?.title?.ar || 'الشروط والأحكام التجارية (مسودة للمراجعة)'
    : section?.title?.en || 'Terms & Commercial Conditions (Draft for Review)';

  const body = isArabic
    ? section?.body?.ar || 'تعد جميع مواصفات المنتجات وعروض الأسعار التقديرية الصادرة عبر هذا الموقع دعوات تجارية أولية للمطاعم والشركات في سلطنة عمان، وتخضع للتأكيد النهائي عبر عقود التوريد الرسمية.'
    : section?.body?.en || 'All product specifications, availability, and pricing quotations issued through this website are preliminary commercial invitations for restaurants and food businesses operating in Oman, subject to formal wholesale contract confirmation.';

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-stone-200 p-8 sm:p-12 shadow-sm space-y-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            {dict.common.bincaInternational}
          </div>
          <h1 className="font-serif font-black text-3xl text-stone-900">{title}</h1>
          <div className="text-sm text-stone-700 leading-relaxed space-y-4">
            <p>{body}</p>
            <h2 className="font-serif font-bold text-lg text-stone-900 pt-4">
              {isArabic ? '1. صلاحية عروض الأسعار والمواصفات' : '1. Quotation Validity & Cut Specifications'}
            </h2>
            <p>
              {isArabic
                ? 'تعتمد أسعار اللحوم المستوردة على أسعار الصرف العالمية وتكاليف الشحن وسلسلة التبريد، وتُحدد الصلاحية الزمنية لكل تسعيرة عند إصدارها بشكل رسمي للمشتري.'
                : 'Imported meat pricing reflects international market benchmarks, ocean cold-chain freight rates, and seasonal supply cycles. Individual quotations state specific validity terms.'}
            </p>
            <h2 className="font-serif font-bold text-lg text-stone-900 pt-4">
              {isArabic ? '2. استلام البضائع وفحص درجات الحرارة' : '2. Receiving & Cold-Chain Acceptance'}
            </h2>
            <p>
              {isArabic
                ? 'يلتزم المشتري التجاري بفحص درجات حرارة الشحنة فور وصولها إلى موقع الاستلام قبل التوقيع على سند الاستلام لضمان سلامة سلسلة التبريد.'
                : 'Commercial customers must inspect and verify arrival temperature logs at the receiving dock prior to sign-off, ensuring unbroken custody of the cold chain.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

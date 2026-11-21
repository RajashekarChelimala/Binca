import { Locale, getDictionary } from '@/lib/i18n';
import { getPageContent } from '@/lib/cms-client';
import type { Metadata } from 'next';

interface PrivacyPageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  return {
    title: isArabic ? 'سياسة الخصوصية | بينكا إنترناشيونال' : 'Privacy Policy | Binca International',
    description: 'Privacy policy and data handling statement for Binca International website visitors and commercial partners.',
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: { en: '/en/privacy', ar: '/ar/privacy' },
    },
  };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);
  const pageContent = await getPageContent('privacy');
  const section = pageContent?.sections?.find((s) => s.sectionKey === 'privacy_body');

  const title = isArabic
    ? section?.title?.ar || 'سياسة الخصوصية (مسودة للمراجعة)'
    : section?.title?.en || 'Privacy Policy (Draft for Review)';

  const body = isArabic
    ? section?.body?.ar || 'تلتزم شركة بينكا إنترناشيونال بحماية خصوصية شركائها التجاريين وزوار موقعها الإلكتروني في سلطنة عمان. تُستخدم البيانات المستلمة عبر هذا الموقع حصرياً للرد على استفسارات الأسعار وإدارة طلبات التوريد التجاري.'
    : section?.body?.en || 'Binca International SPC is committed to respecting the privacy of our commercial partners and website visitors in the Sultanate of Oman. Inquiries submitted via this website are utilized solely for responding to quotations, managing customer relationships, and fulfilling commercial food supply requests.';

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
              {isArabic ? '1. جمع البيانات التجارية واستخدامها' : '1. Commercial Data Collection & Use'}
            </h2>
            <p>
              {isArabic
                ? 'نقوم بجمع معلومات الاتصال الأساسية مثل اسم المسؤول، اسم المنشأة أو المطعم، البريد الإلكتروني، ورقم الهاتف أو الواتساب، وذلك لتزويدكم بعروض الأسعار ومتابعة عقود التوريد.'
                : 'We collect relevant commercial information—such as contact person name, restaurant/company name, business email, and telephone/WhatsApp numbers—purely to process wholesale quotations and supply agreements.'}
            </p>
            <h2 className="font-serif font-bold text-lg text-stone-900 pt-4">
              {isArabic ? '2. أمن البيانات وسريتها' : '2. Data Security & Storage'}
            </h2>
            <p>
              {isArabic
                ? 'تُحفظ جميع البيانات في قواعد بيانات مؤمنة ومشفرة، ولا يتم بيع أو مشاركة أي بيانات تجارية مع أطراف ثالثة دون إذن صريح.'
                : 'Inquiries are securely preserved in encrypted databases. We do not sell or distribute customer contact details to third-party marketers.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

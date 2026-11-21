import Image from 'next/image';
import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';
import { getPageContent, getSiteSettings } from '@/lib/cms-client';
import { ShieldCheck, Warehouse, Globe, Award, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

interface AboutPageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  return {
    title: isArabic
      ? 'من نحن | بينكا إنترناشيونال لاستيراد الأغذية في مسقط، عمان'
      : 'About Binca International | Food Importer in Muscat, Oman',
    description: isArabic
      ? 'تعرف على قنوات الاستيراد الدولية والتخزين المبرد وخدمات التوريد للمطاعم في سلطنة عمان من شركة بينكا إنترناشيونال.'
      : 'Learn about Binca International’s sourcing partners, cold storage hub in Muscat, and commercial restaurant supply in Oman.',
    alternates: {
      canonical: `/${locale}/about`,
      languages: { en: '/en/about', ar: '/ar/about' },
    },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);

  const [pageContent, settings] = await Promise.all([
    getPageContent('about'),
    getSiteSettings(),
  ]);

  const overviewSection = pageContent?.sections?.find((s) => s.sectionKey === 'company_overview');

  const title = isArabic
    ? overviewSection?.title?.ar || 'شريك التوريد الغذائي الموثوق في سلطنة عمان'
    : overviewSection?.title?.en || 'Reliable Food Sourcing & Cold Chain Partner in Oman';

  const body = isArabic
    ? overviewSection?.body?.ar || 'تعمل شركة بينكا إنترناشيونال انطلاقاً من مسقط، وتختص باستيراد اللحوم النيئة والأغذية الفاخرة مباشرة من كبار المنتجين العالميين المعتمدين، موفرة للمطاعم وشركات التموين توريداً منتظماً وتخزيناً مبرداً فائق الكفاءة.'
    : overviewSection?.body?.en || 'Binca International operates from Muscat, specializing in importing high-quality raw meats and perishable food products directly from vetted international producers. We provide restaurants, catering companies, and food businesses with dependable supply agreements and rigorous cold storage handling.';

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-2">
            <span>{dict.nav.about}</span>
            <span>•</span>
            <span>{dict.common.bincaInternational}</span>
          </div>
          <h1 className="font-serif font-black text-3xl sm:text-5xl text-stone-900 tracking-tight leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-base text-stone-600 leading-relaxed font-light">
            {body}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              {isArabic ? 'استيراد دولي مباشر' : 'International Sourcing'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isArabic
                ? 'نتعامل مع منتجين عالميين معتمدين لتوفير لحوم نيئة تخضع لرقابة جودة صارمة وشهادات مطابقة قياسية.'
                : 'Direct commercial import partnerships with certified international abattoirs and food processors upholding high sanitary standards.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800">
              <Warehouse className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              {isArabic ? 'حجرات تجميد مخصصة في مسقط' : 'Dedicated Leased Cold Storage'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isArabic
                ? 'نستأجر حجرات تجميد وتبريد مخصصة لدى منشأة تخزين تجارية مرخصة في الوادي الكبير بمسقط لضمان الحفظ السليم وسرعة تلبية طلبات المطاعم.'
                : 'We maintain dedicated leased cold storage space within a licensed commercial facility in Al Wadi Al Kabir, Muscat, ensuring rapid fulfillment and certified food safety.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              {isArabic ? 'التزام مع قطاع الضيافة' : 'Foodservice Commitment'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isArabic
                ? 'نعمل جنباً إلى جنب مع الطهاة ومدراء الأغذية لتقديم حلول توريد تلبي احتياجات القوائم المتخصصة وثبات التكلفة.'
                : 'Dedicated to supporting culinary chefs and procurement directors with dependable specifications and transparent commercial terms.'}
            </p>
          </div>
        </div>

        {/* Corporate Commitment Section */}
        <div className="bg-[#0d3826] text-white rounded-3xl p-8 sm:p-14 mb-16 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h2 className="font-serif font-black text-2xl sm:text-4xl text-stone-50 leading-tight">
                {isArabic ? 'مبادئ الشفافية والسلامة الغذائية' : 'Our Quality & Safety Commitments'}
              </h2>
              <p className="text-sm text-stone-200 leading-relaxed font-light">
                {isArabic
                  ? 'ندرك في بينكا إنترناشيونال أن جودة الطبق الذي يقدمه المطعم تبدأ من سلامة المنتج وظروف نقله وتخزينه. لذلك نطبق إجراءات صارمة لسلامة الأغذية وسلسلة تبريد غير منقطعة من بلد المنشأ حتى التسليم.'
                  : 'At Binca International, we recognize that culinary reputation depends on product integrity and cold-chain stability. Every shipment is tracked, temperature-controlled, and hygienically stored.'}
              </p>
              <div className="space-y-3 text-xs text-stone-200 pt-2">
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{isArabic ? 'سجلات درجات حرارة رقمية لجميع الشحنات' : 'Digital temperature records maintained across all shipments'}</span>
                </div>
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{isArabic ? 'تنسيق مرن لمواعيد التوريد لتفادي تكدس المستودعات' : 'Flexible delivery schedules matching kitchen prep windows'}</span>
                </div>
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{isArabic ? 'خدمة عملاء مباشرة عبر الهاتف وواتساب في مسقط' : 'Direct local commercial support team in Muscat'}</span>
                </div>
              </div>
            </div>

            <div className="relative h-80 rounded-2xl overflow-hidden border border-emerald-800">
              <Image
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                alt="Binca food inspection"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href={`/${locale}/quote`}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md transition-colors"
          >
            {dict.common.requestAQuote}
          </Link>
        </div>
      </div>
    </div>
  );
}

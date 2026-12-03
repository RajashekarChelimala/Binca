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
    <div className="bg-[#fbfbfd] min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-[#0e683d] uppercase tracking-[0.2em] mb-3">
            <span>{dict.nav.about}</span>
            <span>•</span>
            <span>{dict.common.bincaInternational}</span>
          </div>
          <h1 className="font-serif font-black text-3xl sm:text-5xl lg:text-6xl text-[#0a1c3d] tracking-tight leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
            {body}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 space-y-5 hover:border-[#0e683d]/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-[#0e683d]/10 border border-[#0e683d]/20 flex items-center justify-center text-[#0e683d]">
              <Globe className="w-7 h-7" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-[#0a1c3d]">
              {isArabic ? 'استيراد دولي مباشر' : 'International Sourcing'}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              {isArabic
                ? 'نتعامل مع منتجين عالميين معتمدين لتوفير لحوم نيئة تخضع لرقابة جودة صارمة وشهادات مطابقة قياسية.'
                : 'Direct commercial import partnerships with certified international abattoirs and food processors upholding high sanitary standards.'}
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 space-y-5 hover:border-[#0e683d]/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-[#0e683d]/10 border border-[#0e683d]/20 flex items-center justify-center text-[#0e683d]">
              <Warehouse className="w-7 h-7" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-[#0a1c3d]">
              {isArabic ? 'حجرات تجميد مخصصة في مسقط' : 'Dedicated Leased Cold Storage'}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              {isArabic
                ? 'نستأجر حجرات تجميد وتبريد مخصصة لدى منشأة تخزين تجارية مرخصة في الوادي الكبير بمسقط لضمان الحفظ السليم وسرعة تلبية طلبات المطاعم.'
                : 'We maintain dedicated leased cold storage space within a licensed commercial facility in Al Wadi Al Kabir, Muscat, ensuring rapid fulfillment and certified food safety.'}
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 space-y-5 hover:border-[#0e683d]/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-[#0e683d]/10 border border-[#0e683d]/20 flex items-center justify-center text-[#0e683d]">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-[#0a1c3d]">
              {isArabic ? 'التزام مع قطاع الضيافة' : 'Foodservice Commitment'}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              {isArabic
                ? 'نعمل جنباً إلى جنب مع الطهاة ومدراء الأغذية لتقديم حلول توريد تلبي احتياجات القوائم المتخصصة وثبات التكلفة.'
                : 'Dedicated to supporting culinary chefs and procurement directors with dependable specifications and transparent commercial terms.'}
            </p>
          </div>
        </div>

        {/* Corporate Commitment Section */}
        <div className="bg-[#050f24] text-white rounded-3xl p-8 sm:p-14 mb-16 shadow-xl border border-[#132c5e]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h2 className="font-serif font-black text-2xl sm:text-4xl text-white leading-tight">
                {isArabic ? 'مبادئ الشفافية والسلامة الغذائية' : 'Our Quality & Safety Commitments'}
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed font-light">
                {isArabic
                  ? 'ندرك في بينكا إنترناشيونال أن جودة الطبق الذي يقدمه المطعم تبدأ من سلامة المنتج وظروف نقله وتخزينه. لذلك نطبق إجراءات صارمة لسلامة الأغذية وسلسلة تبريد غير منقطعة من بلد المنشأ حتى التسليم.'
                  : 'At Binca International, we recognize that culinary reputation depends on product integrity and cold-chain stability. Every shipment is tracked, temperature-controlled, and hygienically stored.'}
              </p>
              <div className="space-y-3 text-xs text-stone-200 pt-2">
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-[#c84824] shrink-0" />
                  <span>{isArabic ? 'سجلات درجات حرارة رقمية لجميع الشحنات' : 'Digital temperature records maintained across all shipments'}</span>
                </div>
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-[#c84824] shrink-0" />
                  <span>{isArabic ? 'تنسيق مرن لمواعيد التوريد لتفادي تكدس المستودعات' : 'Flexible delivery schedules matching kitchen prep windows'}</span>
                </div>
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-[#c84824] shrink-0" />
                  <span>{isArabic ? 'خدمة عملاء مباشرة عبر الهاتف وواتساب في مسقط' : 'Direct local commercial support team in Muscat'}</span>
                </div>
              </div>
            </div>

            <div className="relative h-80 rounded-2xl overflow-hidden border border-[#132c5e]">
              <Image
                src={overviewSection?.imageUrl || 'https://res.cloudinary.com/ntvgha2p/image/upload/v1796265672/binca/products/hargao-prawn-dumplings.jpg'}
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
            className="inline-flex items-center justify-center px-9 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-[#c84824] to-[#b03c1b] hover:from-[#d95b36] hover:to-[#c84824] text-white shadow-xl shadow-[#c84824]/25 hover:shadow-[#c84824]/40 hover:-translate-y-0.5 transition-all"
          >
            {dict.common.requestAQuote}
          </Link>
        </div>
      </div>
    </div>
  );
}

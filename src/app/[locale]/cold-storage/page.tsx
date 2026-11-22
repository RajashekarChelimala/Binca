import Image from 'next/image';
import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';
import { getPageContent } from '@/lib/cms-client';
import { Thermometer, ShieldCheck, Truck, Warehouse, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

interface ColdStoragePageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: ColdStoragePageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  return {
    title: isArabic
      ? 'سلسلة التبريد والتخزين المبرد في سلطنة عمان | بينكا إنترناشيونال'
      : 'Cold Chain & Leased Cold Storage in Oman | Binca International',
    description: isArabic
      ? 'تعرف على معايير بينكا إنترناشيونال في التخزين المبرد عبر حجرات تجارية مخصصة في مسقط ومركبات مجهزة لضمان جودة التوريد للمطاعم.'
      : 'Learn how Binca International utilizes dedicated commercial freezer space in Muscat and refrigerated transit to supply restaurants across Oman.',
    alternates: {
      canonical: `/${locale}/cold-storage`,
      languages: { en: '/en/cold-storage', ar: '/ar/cold-storage' },
    },
  };
}

export default async function ColdStoragePage({ params }: ColdStoragePageProps) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const pageContent = await getPageContent('cold-storage');
  const mainSection = pageContent?.sections?.find((s) => s.sectionKey === 'cold_storage_main');

  const title = isArabic
    ? mainSection?.title?.ar || 'سلسلة تبريد معتمدة وتحكم حراري دقيق'
    : mainSection?.title?.en || 'Certified Cold Chain & Temperature Control';

  const body = isArabic
    ? mainSection?.body?.ar || 'تركز بينكا إنترناشيونال على أعلى معايير الجودة والسلامة الغذائية من خلال استئجار حجرات تجميد وتخزين مبرد مخصصة لدى مشغلي التخزين المبرد المعتمدين في الوادي الكبير بمسقط، مع رقابة إلكترونية مستمرة لدرجات الحرارة.'
    : mainSection?.body?.en || 'Rather than claiming sprawling proprietary facilities, Binca International maintains dedicated leased commercial cold storage compartments within a certified, temperature-monitored facility in Al Wadi Al Kabir, Muscat, ensuring uncompromising freshness and municipal compliance.';

  return (
    <div className="bg-[#fbfbfd] min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-[#0e683d] uppercase tracking-[0.2em] mb-3">
            <span>{dict.nav.coldStorage}</span>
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

        {/* Temperature Zones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Chilled Zone */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200/90 shadow-sm space-y-5 hover:border-[#0e683d]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0e683d] bg-[#0e683d]/10 px-3.5 py-1.5 rounded-full border border-[#0e683d]/20">
                {isArabic ? 'منطقة التبريد' : 'Chilled Cold Room'}
              </span>
              <span className="font-serif font-black text-2xl sm:text-3xl text-[#0e683d]">0°C to +2°C</span>
            </div>
            <h3 className="font-serif font-bold text-2xl text-[#0a1c3d]">
              {isArabic ? 'اللحوم النيئة المبردة والذبائح' : 'Chilled Raw Meat & Fresh Carcasses'}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              {isArabic
                ? 'مخصصة للقطع المبردة الطازجة، لحوم الضأن المبردة، والريب آي والتندرلوين للحفاظ على أنسجة اللحم الطبيعية ونضارتها دون تجميد.'
                : 'Maintained for fresh chilled primals, vacuum-packed cuts, and lamb carcasses to ensure optimal aging, moisture retention, and texture without freezing.'}
            </p>
            <ul className="text-xs sm:text-sm text-stone-600 space-y-2.5 pt-3 border-t border-stone-100">
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-[#0e683d]" />
                <span>{isArabic ? 'مراقبة الرطوبة والتهوية المعقمة' : 'Controlled relative humidity & positive air filtration'}</span>
              </li>
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-[#0e683d]" />
                <span>{isArabic ? 'تجهيز سريع للطلبات اليومية' : 'Direct daily dispatch for kitchen prep shifts'}</span>
              </li>
            </ul>
          </div>

          {/* Deep Freeze Zone */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200/90 shadow-sm space-y-5 hover:border-[#0a1c3d]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0a1c3d] bg-[#0a1c3d]/10 px-3.5 py-1.5 rounded-full border border-[#0a1c3d]/20">
                {isArabic ? 'منطقة التجميد العميق' : 'Deep Freeze Storage'}
              </span>
              <span className="font-serif font-black text-2xl sm:text-3xl text-[#0a1c3d]">-18°C to -22°C</span>
            </div>
            <h3 className="font-serif font-bold text-2xl text-[#0a1c3d]">
              {isArabic ? 'المنتجات المجمدة والأسماك والدواجن' : 'Frozen Primals, Poultry & Seafood'}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              {isArabic
                ? 'حجرات تجميد عميق مخصصة ومستأجرة لحفظ الدواجن والمأكولات البحرية والقطع المجمدة لفترات التخزين مع الحفاظ التام على القيمة الغذائية والجودة.'
                : 'Dedicated leased sub-zero commercial freezer space preserving bulk poultry, seafood, and frozen primals with zero crystallization breakdown.'}
            </p>
            <ul className="text-xs sm:text-sm text-stone-600 space-y-2.5 pt-3 border-t border-stone-100">
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-[#0a1c3d]" />
                <span>{isArabic ? 'أجهزة إنذار رقمية عند تغير الحرارة' : 'Redundant backup generators & instant telemetry alarms'}</span>
              </li>
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-[#0a1c3d]" />
                <span>{isArabic ? 'تنظيم طبلي قياسي لسهولة التتبع' : 'Standardized barcode pallet tracking'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Logistics and Fleet Feature */}
        <div className="bg-white rounded-2xl border border-stone-200 p-8 sm:p-12 mb-16 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-[#0e683d] bg-[#eaf5ef] border border-[#0e683d]/20 px-3 py-1 rounded-full">
                <Truck className="w-3.5 h-3.5" />
                <span>{isArabic ? 'أسطول التوزيع المبرد' : 'Refrigerated Transit Fleet'}</span>
              </div>
              <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#0a1c3d] leading-tight">
                {isArabic
                  ? 'توصيل مبرد للمطاعم في مسقط ومختلف مناطق عمان'
                  : 'Temperature-Maintained Commercial Deliveries Across Oman'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {isArabic
                  ? 'تضمن مركباتنا المجهزة وصول اللحوم والأغذية المستوردة إلى باب مطبخك دون أي ارتفاع في درجات الحرارة، مما يحمي استثماراتك الغذائية ويضمن رضا ضيوفك.'
                  : 'From our Al Wadi Al Kabir hub, temperature-monitored refrigerated vehicles transport your orders directly to restaurant loading docks, ensuring the cold chain is strictly preserved throughout transit.'}
              </p>
              <div className="pt-2">
                <Link
                  href={`/${locale}/quote`}
                  className="inline-flex items-center space-x-2 rtl:space-x-reverse px-8 py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-[#c84824] to-[#b03c1b] hover:from-[#d95b36] hover:to-[#c84824] text-white shadow-xl shadow-[#c84824]/20 hover:-translate-y-0.5 transition-all"
                >
                  <span>{dict.common.requestAQuote}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="relative h-80 rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
              <Image
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                alt="Refrigerated logistics facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

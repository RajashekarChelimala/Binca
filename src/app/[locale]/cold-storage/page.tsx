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
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-2">
            <span>{dict.nav.coldStorage}</span>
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

        {/* Temperature Zones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Chilled Zone */}
          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {isArabic ? 'منطقة التبريد' : 'Chilled Cold Room'}
              </span>
              <span className="font-serif font-black text-2xl text-emerald-800">0°C to +2°C</span>
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              {isArabic ? 'اللحوم النيئة المبردة والذبائح' : 'Chilled Raw Meat & Fresh Carcasses'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isArabic
                ? 'مخصصة للقطع المبردة الطازجة، لحوم الضأن المبردة، والريب آي والتندرلوين للحفاظ على أنسجة اللحم الطبيعية ونضارتها دون تجميد.'
                : 'Maintained for fresh chilled primals, vacuum-packed cuts, and lamb carcasses to ensure optimal aging, moisture retention, and texture without freezing.'}
            </p>
            <ul className="text-xs text-stone-600 space-y-2 pt-2 border-t border-stone-100">
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isArabic ? 'مراقبة الرطوبة والتهوية المعقمة' : 'Controlled relative humidity & positive air filtration'}</span>
              </li>
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isArabic ? 'تجهيز سريع للطلبات اليومية' : 'Direct daily dispatch for kitchen prep shifts'}</span>
              </li>
            </ul>
          </div>

          {/* Deep Freeze Zone */}
          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                {isArabic ? 'منطقة التجميد العميق' : 'Deep Freeze Storage'}
              </span>
              <span className="font-serif font-black text-2xl text-blue-800">-18°C to -22°C</span>
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              {isArabic ? 'المنتجات المجمدة والأسماك والدواجن' : 'Frozen Primals, Poultry & Seafood'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isArabic
                ? 'حجرات تجميد عميق مخصصة ومستأجرة لحفظ الدواجن والمأكولات البحرية والقطع المجمدة لفترات التخزين مع الحفاظ التام على القيمة الغذائية والجودة.'
                : 'Dedicated leased sub-zero commercial freezer space preserving bulk poultry, seafood, and frozen primals with zero crystallization breakdown.'}
            </p>
            <ul className="text-xs text-stone-600 space-y-2 pt-2 border-t border-stone-100">
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>{isArabic ? 'أجهزة إنذار رقمية عند تغير الحرارة' : 'Redundant backup generators & instant telemetry alarms'}</span>
              </li>
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>{isArabic ? 'تنظيم طبلي قياسي لسهولة التتبع' : 'Standardized barcode pallet tracking'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Logistics and Fleet Feature */}
        <div className="bg-white rounded-2xl border border-stone-200 p-8 sm:p-12 mb-16 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                <Truck className="w-3.5 h-3.5" />
                <span>{isArabic ? 'أسطول التوزيع المبرد' : 'Refrigerated Transit Fleet'}</span>
              </div>
              <h2 className="font-serif font-black text-2xl sm:text-3xl text-stone-900 leading-tight">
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
                  className="inline-flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 rounded-lg text-xs font-bold bg-amber-500 text-stone-950 hover:bg-amber-400 transition-colors shadow"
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

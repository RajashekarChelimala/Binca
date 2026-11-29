import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';
import { getPageContent } from '@/lib/cms-client';
import { Utensils, Hotel, Users, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

interface IndustriesPageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: IndustriesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  return {
    title: isArabic
      ? 'القطاعات التي نخدمها | المطاعم والفنادق والتموين في عمان | بينكا إنترناشيونال'
      : 'Industries We Serve | Restaurants, Hotels & Catering in Oman | Binca International',
    description: isArabic
      ? 'توريد تجاري بالجملة لقطاع المطاعم، الفنادق، شركات التموين والإعاشة والمتاجر الكبرى في سلطنة عمان.'
      : 'Wholesale B2B raw meat and food supply tailored for restaurants, hotels, catering companies, and food businesses across Oman.',
    alternates: {
      canonical: `/${locale}/industries`,
      languages: { en: '/en/industries', ar: '/ar/industries' },
    },
  };
}

export default async function IndustriesPage({ params }: IndustriesPageProps) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const pageContent = await getPageContent('industries');
  const overview = pageContent?.sections?.find((s) => s.sectionKey === 'industries_overview');

  const title = isArabic
    ? overview?.title?.ar || 'حلول توريد غذائية مخصصة لقطاعات الأعمال في عمان'
    : overview?.title?.en || 'Tailored B2B Food Supply for Commercial Sectors in Oman';

  const body = isArabic
    ? overview?.body?.ar || 'من المطاعم الراقية إلى مرافق الإعاشة والتموين الضخمة، ندرك الأهمية الحاسمة لدقة مواصفات التقطيع ومواعيد التسليم الملتزمة وتوافر المخزون المستمر دون انقطاع.'
    : overview?.body?.en || 'From fine-dining kitchens to high-capacity catering facilities, we understand the critical necessity of consistent cut specifications, guaranteed delivery windows, and uninterrupted inventory.';

  const segments = [
    {
      icon: Utensils,
      title: isArabic ? 'المطاعم ومحلات المشاوي والستيك' : 'Restaurants & Steakhouses',
      desc: isArabic
        ? 'توفير قطع لحوم ممتازة وريب آي وتندرلوين طازجة ومبردة بمواصفات تقطيع دقيقة وثبات أوزان يساعد الطهاة في ضبط تكاليف الأطباق.'
        : 'Supplying prime beef cuts, ribeyes, tenderloins, and lamb primals with exact trimming specifications to keep restaurant kitchen food costs predictable.',
    },
    {
      icon: Hotel,
      title: isArabic ? 'الفنادق والمنتجعات الفاخرة' : 'Hotels & Luxury Resorts',
      desc: isArabic
        ? 'عقود توريد شاملة تلبي احتياجات المطابخ المتعددة وخدمات البوفيه والغرف مع التزام صارم بالشهادات الصحية وسلسلة التبريد.'
        : 'Comprehensive wholesale supply contracts servicing multi-outlet hotel operations, banquet catering, and fine dining with verified cold chain records.',
    },
    {
      icon: Users,
      title: isArabic ? 'شركات التموين والإعاشة المؤسسية' : 'Catering & Institutional Foodservice',
      desc: isArabic
        ? 'أحجام كميات كبيرة بأسعار جملة تنافسية وجداول تسليم موثوقة تلائم مخيمات العمل والمستشفيات والفعاليات الكبرى.'
        : 'High-volume wholesale shipments with reliable delivery cycles designed for industrial work camps, hospital nutrition, and large-scale events.',
    },
    {
      icon: ShoppingBag,
      title: isArabic ? 'أقسام الملاحم والمتاجر التجارية' : 'Commercial Butcheries & Wholesale Retail',
      desc: isArabic
        ? 'ذبائح غنم كاملة وقطع بقري كبيرة لتلبية احتياجات ملاحم التجزئة ومحلات بيع اللحوم في مسقط والمحافظات.'
        : 'Whole carcasses, 6-way cuts, and wholesale meat master boxes for commercial meat counters and wholesale butcher operations across Oman.',
    },
  ];

  return (
    <div className="bg-[#fbfbfd] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-[#0e683d] uppercase tracking-[0.2em] mb-3">
            <span>{dict.nav.industries}</span>
            <span>•</span>
            <span>{dict.common.bincaInternational}</span>
          </div>
          <h1 className="font-serif font-black text-3xl sm:text-5xl text-[#0a1c3d] tracking-tight leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed font-normal">
            {body}
          </p>
        </div>

        {/* Segments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {segments.map((seg, i) => {
            const Icon = seg.icon;
            return (
              <div
                key={i}
                className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200/80 shadow-xs space-y-4 hover:border-[#c84824]/60 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#eaf5ef] border border-[#0e683d]/20 flex items-center justify-center text-[#0e683d]">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#0a1c3d]">{seg.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{seg.desc}</p>
                <div className="pt-2">
                  <Link
                    href={`/${locale}/quote`}
                    className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-bold text-[#c84824] hover:text-[#b03c1b]"
                  >
                    <span>{dict.common.requestAQuote}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="bg-[#050f24] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 border border-[#132c5e] shadow-xl">
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-white">
            {isArabic ? 'هل تدير منشأة غذائية أو سلسلة مطاعم في عمان؟' : 'Managing a Foodservice Operation in Oman?'}
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed font-light">
            {isArabic
              ? 'تواصل معنا لمناقشة عينات المنتجات، ومواصفات التقطيع الخاصة، وجداول التوريد الدورية المتوافقة مع احتياجاتك.'
              : 'Contact our commercial wholesale desk today to request cut samples, discuss customized trimming parameters, and set up standing delivery cycles.'}
          </p>
          <div className="pt-2">
            <Link
              href={`/${locale}/quote`}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow-md transition-colors"
            >
              {dict.common.requestAQuote}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

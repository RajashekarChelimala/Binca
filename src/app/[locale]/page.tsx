import Link from 'next/link';
import Image from 'next/image';
import { Locale, getDictionary } from '@/lib/i18n';
import { getPageContent, getPublishedProducts, getPublishedCategories } from '@/lib/cms-client';
import { ProductCard } from '@/components/ProductCard';

export const dynamic = 'force-dynamic';
import {
  Thermometer,
  Truck,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Warehouse,
  Flame,
  Award,
} from 'lucide-react';

interface HomePageProps {
  params: Promise<{ locale: Locale }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const [pageContent, featuredProducts, categories] = await Promise.all([
    getPageContent('home'),
    getPublishedProducts({ isFeatured: true, limit: 6, locale }),
    getPublishedCategories(),
  ]);

  const heroSection = pageContent?.sections?.find((s) => s.sectionKey === 'hero');
  const coldChainSection = pageContent?.sections?.find((s) => s.sectionKey === 'cold_chain');

  const heroTitle = isArabic
    ? heroSection?.title?.ar || dict.home.heroTitle
    : heroSection?.title?.en || dict.home.heroTitle;

  const heroSubtitle = isArabic
    ? heroSection?.subtitle?.ar || dict.home.heroSubtitle
    : heroSection?.subtitle?.en || dict.home.heroSubtitle;

  const heroBadge = isArabic
    ? heroSection?.badge?.ar || dict.home.heroBadge
    : heroSection?.badge?.en || dict.home.heroBadge;

  // Schema.org Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment',
    name: 'Binca International',
    alternateName: 'بينكا إنترناشيونال',
    description: heroSubtitle,
    url: 'https://bincainternational.com',
    telephone: '+96892023673',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Way No. 6527, Block 165, Al Wadi Al Kabir',
      addressLocality: 'Mutrah, Muscat',
      addressCountry: 'OM',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 23.5786,
      longitude: 58.5529,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#030b1e] text-white overflow-hidden py-24 lg:py-32 border-b border-[#0a1c3d]/60">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={heroSection?.imageUrl || '/images/products/chicken-gyoza.jpg'}
            alt="Binca International SPC — Authentic Frozen Dim Sum & Gyoza"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030b1e] via-[#050f24]/90 to-[#030b1e]/70" />
        </div>

        {/* Ambient Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#0e683d]/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-7">
            <div className="inline-flex items-center space-x-2.5 rtl:space-x-reverse bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-300 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#14834e] animate-pulse" />
              <span>{heroBadge}</span>
            </div>

            <h1 className="font-serif font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-white drop-shadow-sm">
              {heroTitle}
            </h1>

            <p className="text-base sm:text-xl text-stone-200 leading-relaxed font-normal max-w-2xl">
              {heroSubtitle}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href={`/${locale}/quote`}
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-[#c84824] via-[#d95b36] to-[#b03c1b] text-white shadow-xl shadow-[#c84824]/25 hover:shadow-[#c84824]/40 hover:-translate-y-0.5 transition-all active:scale-[0.98]"
              >
                <span>{dict.home.ctaPrimary}</span>
                <ArrowIcon className="w-4 h-4 ml-2 mr-2" />
              </Link>
              <Link
                href={`/${locale}/products`}
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/25 text-white backdrop-blur-md shadow-md hover:-translate-y-0.5 transition-all"
              >
                {dict.home.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Pillars / Metrics (Floating Luxury Bar) */}
      <section className="-mt-12 relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-stone-200/90 shadow-[0_20px_50px_rgba(5,15,36,0.08)] p-4 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/60 flex items-start space-x-3.5 rtl:space-x-reverse group hover:-translate-y-0.5 transition-all">
              <div className="w-11 h-11 rounded-xl bg-[#0a1c3d]/10 flex items-center justify-center text-[#0a1c3d] shrink-0 mt-0.5">
                <Warehouse className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-[#0a1c3d] tracking-tight">{dict.home.statsYears}</h4>
                <p className="text-xs text-stone-500 mt-0.5">{isArabic ? 'الوادي الكبير، مسقط' : 'Al Wadi Al Kabir, Muscat'}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/60 flex items-start space-x-3.5 rtl:space-x-reverse group hover:-translate-y-0.5 transition-all">
              <div className="w-11 h-11 rounded-xl bg-[#0e683d]/10 flex items-center justify-center text-[#0e683d] shrink-0 mt-0.5">
                <Thermometer className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-[#0a1c3d] tracking-tight">{dict.home.statsColdChain}</h4>
                <p className="text-xs text-stone-500 mt-0.5">{isArabic ? 'حجرات مبردة مراقبة' : 'Monitored Storage'}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/60 flex items-start space-x-3.5 rtl:space-x-reverse group hover:-translate-y-0.5 transition-all">
              <div className="w-11 h-11 rounded-xl bg-[#c84824]/10 flex items-center justify-center text-[#c84824] shrink-0 mt-0.5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-[#0a1c3d] tracking-tight">{dict.home.statsSourcing}</h4>
                <p className="text-xs text-stone-500 mt-0.5">{isArabic ? 'موردون دوليون موثوقون' : 'Certified Producers'}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/60 flex items-start space-x-3.5 rtl:space-x-reverse group hover:-translate-y-0.5 transition-all">
              <div className="w-11 h-11 rounded-xl bg-[#0a1c3d]/10 flex items-center justify-center text-[#0a1c3d] shrink-0 mt-0.5">
                <Truck className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-[#0a1c3d] tracking-tight">{dict.home.statsDeliveries}</h4>
                <p className="text-xs text-stone-500 mt-0.5">{isArabic ? 'جداول توريد للمطاعم' : 'Restaurant Supply'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Categories */}
      <section className="py-24 bg-[#fbfbfd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#0e683d] block mb-2">
              {isArabic ? 'قطاعات التوريد والمنتجات' : 'Commercial Food Classifications'}
            </span>
            <h2 className="font-serif font-black text-3xl sm:text-5xl text-[#0a1c3d] tracking-tight">
              {dict.home.categoriesTitle}
            </h2>
            <p className="mt-4 text-base text-stone-600 leading-relaxed font-normal">
              {dict.home.categoriesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${locale}/products?category=${cat.slug}`}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-stone-200/80 hover:border-[#c84824]/50 hover:-translate-y-1"
              >
                <Image
                  src={cat.imageUrl || '/images/products/shumai.jpg'}
                  alt={isArabic ? cat.name.ar : cat.name.en}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030b1e] via-[#050f24]/50 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <h3 className="font-serif font-bold text-2xl mb-1.5 text-white group-hover:text-[#f27449] transition-colors">
                    {isArabic ? cat.name.ar : cat.name.en}
                  </h3>
                  <p className="text-xs text-stone-300 line-clamp-2 leading-relaxed">
                    {isArabic ? cat.description.ar : cat.description.en}
                  </p>
                  <div className="mt-3.5 inline-flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-bold text-[#c84824] group-hover:text-white transition-colors">
                    <span>{dict.common.exploreProducts}</span>
                    <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products Showcase */}
      {featuredProducts.length > 0 && (
        <section className="py-24 bg-white border-t border-b border-stone-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-14 gap-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#0e683d] block mb-2">
                  {isArabic ? 'تشكيلة مختارة' : 'Executive Chef Reserve'}
                </span>
                <h2 className="font-serif font-black text-3xl sm:text-5xl text-[#0a1c3d] tracking-tight">
                  {isArabic ? 'منتجات مختارة للمطاعم' : 'Featured Commercial Selections'}
                </h2>
                <p className="mt-3 text-base text-stone-600">
                  {isArabic
                    ? 'تشكيلة الجوزا والشوماي والهارغاو والموموز وتيمبورا الروبيان المطلوبة من مطاعم وفنادق عمان'
                    : 'Chef-trusted Dim Sum, Gyoza, Hargao, Momos & Prawn Tempura requested by restaurants across Oman'}
                </p>
              </div>
              <Link
                href={`/${locale}/products`}
                className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-sm font-bold text-[#c84824] hover:text-[#b03c1b] transition-colors"
              >
                <span>{dict.common.exploreProducts}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id.toString()} product={product} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Cold Storage & Chain Advantage */}
      <section className="py-24 bg-[#030b1e] text-white relative overflow-hidden border-t border-[#0a1c3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2.5 rtl:space-x-reverse bg-[#0e683d]/30 border border-[#14834e]/50 px-4 py-1.5 rounded-full text-xs text-emerald-300 font-bold shadow-md">
                <Thermometer className="w-4 h-4 text-emerald-400" />
                <span>{isArabic ? 'سلسلة تبريد معتمدة ومراقبة' : 'Certified Cold Chain Integrity'}</span>
              </div>

              <h2 className="font-serif font-black text-3xl sm:text-5xl text-white leading-tight">
                {isArabic
                  ? coldChainSection?.title?.ar || dict.home.coldChainTitle
                  : coldChainSection?.title?.en || dict.home.coldChainTitle}
              </h2>

              <p className="text-base text-stone-300 leading-relaxed font-normal">
                {isArabic
                  ? coldChainSection?.body?.ar || dict.home.coldChainDesc
                  : coldChainSection?.body?.en || dict.home.coldChainDesc}
              </p>

              <div className="space-y-3.5 pt-2 text-sm text-stone-200">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <CheckCircle className="w-5 h-5 text-[#14834e] shrink-0 mt-0.5" />
                  <span>
                    {isArabic
                      ? 'مراقبة رقمية إلكترونية مستمرة لدرجات الحرارة 24/7'
                      : 'Continuous 24/7 digital temperature logging & automated alerts'}
                  </span>
                </div>
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <CheckCircle className="w-5 h-5 text-[#14834e] shrink-0 mt-0.5" />
                  <span>
                    {isArabic
                      ? 'حجرات تجميد وتبريد مخصصة ومستأجرة لضمان المعايير الصحية'
                      : 'Dedicated leased freezer compartments adhering to strict sanitary codes'}
                  </span>
                </div>
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <CheckCircle className="w-5 h-5 text-[#14834e] shrink-0 mt-0.5" />
                  <span>
                    {isArabic
                      ? 'مركبات نقل مجهزة ومبردة لتوصيل الطلبات إلى المطابخ التجارية'
                      : 'Refrigerated transit fleet providing reliable restaurant drop-offs in Oman'}
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href={`/${locale}/cold-storage`}
                  className="inline-flex items-center space-x-2 rtl:space-x-reverse px-7 py-3.5 rounded-xl text-sm font-bold bg-[#c84824] text-white hover:bg-[#b03c1b] transition-all shadow-lg shadow-[#c84824]/20 hover:-translate-y-0.5"
                >
                  <span>{isArabic ? 'معايير سلسلة التبريد' : 'View Cold Chain Standards'}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden border border-[#132c5e] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                alt="Cold storage facility in Muscat Oman"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us / Buyer Benefits */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif font-black text-2xl sm:text-4xl text-[#0a1c3d] tracking-tight">
              {dict.home.whyChooseTitle}
            </h2>
            <p className="mt-3 text-sm text-stone-600 leading-relaxed">
              {dict.home.whyChooseSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-stone-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#eaf5ef] border border-[#a3d8bc] flex items-center justify-center text-[#0e683d]">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#0a1c3d]">
                {isArabic ? 'جودة وتصنيف ثابت' : 'Specification Consistency'}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {isArabic
                  ? 'ثبات في سمك القطع، وتوزيع الدهون، والأوزان المطلوبة للمحافظة على ثبات التكلفة وجودة الأطباق في مطعمك.'
                  : 'Precise portion weights, marbling consistency, and yield reliability to keep menu food cost predictable.'}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-stone-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#eef3fa] border border-[#9bb0c9] flex items-center justify-center text-[#0a1c3d]">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#0a1c3d]">
                {isArabic ? 'توريد دوري منتظم' : 'Scheduled Logistics'}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {isArabic
                  ? 'جداول تسليم أسبوعية وشهرية تناسب ذروة تشغيل المطاعم وعطلات نهاية الأسبوع دون انقطاع.'
                  : 'Weekly and bi-weekly standing delivery windows designed around weekend restaurant kitchen peaks in Oman.'}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-stone-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#fdf2ee] border border-[#f5c4b3] flex items-center justify-center text-[#c84824]">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#0a1c3d]">
                {isArabic ? 'تسعير تجاري مرن' : 'Commercial Contract Terms'}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {isArabic
                  ? 'عروض أسعار جملة تنافسية تلائم الفنادق وشركات التموين والمطاعم ذات الاستهلاك العالي.'
                  : 'Volume wholesale pricing and supply contracts adapted to hotel groups and high-volume kitchens.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Action CTA Banner */}
      <section className="bg-[#050f24] text-white py-16 border-t border-[#0a1c3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif font-black text-2xl sm:text-4xl text-stone-50">
            {dict.home.ctaBannerTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed font-light">
            {dict.home.ctaBannerSubtitle}
          </p>
          <div className="pt-2">
            <Link
              href={`/${locale}/quote`}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow-lg transition-all"
            >
              <span>{dict.home.ctaBannerButton}</span>
              <ArrowIcon className="w-4 h-4 ml-2 mr-2" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

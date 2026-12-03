import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Plus_Jakarta_Sans, Playfair_Display, Cairo } from 'next/font/google';
import { LOCALES, Locale, getDir } from '@/lib/i18n';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getSiteSettings } from '@/lib/cms-client';
import { ensureSuperAdmin } from '@/lib/bootstrap';
import { VisitorTracker } from '@/components/VisitorTracker';
import '@/app/globals.css';

export const dynamic = 'force-dynamic';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['600', '700', '800', '900'],
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (LOCALES.includes(rawLocale as Locale) ? rawLocale : 'en') as Locale;
  const isArabic = locale === 'ar';
  const settings = await getSiteSettings();

  const title = isArabic
    ? settings.seoDefaults?.metaTitle?.ar || 'بينكا إنترناشيونال | توريد واستيراد اللحوم النيئة والأغذية في عمان'
    : settings.seoDefaults?.metaTitle?.en || 'Binca International | Raw Meat & Food Import Supply in Oman';

  const description = isArabic
    ? settings.seoDefaults?.metaDescription?.ar || 'تستورد بينكا إنترناشيونال اللحوم النيئة والأغذية الفاخرة مع توفير حجرات تجميد مبردة معتمدة ومخصصة لتوريد المطاعم والشركات في سلطنة عمان.'
    : settings.seoDefaults?.metaDescription?.en || 'Binca International imports premium raw meat and food products, utilizing certified leased commercial cold storage to supply restaurants and commercial buyers across Oman.';

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bincainternational.com';

  return {
    title: {
      default: title,
      template: `%s | Binca International`,
    },
    description,
    metadataBase: new URL(siteUrl),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        ar: '/ar',
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}`,
      siteName: 'Binca International',
      locale: isArabic ? 'ar_OM' : 'en_US',
      type: 'website',
      images: [
        {
          url: settings.seoDefaults?.ogImageUrl || '/images/products/shumai.jpg',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: RootLayoutProps) {
  const { locale: rawLocale } = await params;

  if (!LOCALES.includes(rawLocale as Locale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const dir = getDir(locale);
  await ensureSuperAdmin();
  const settings = await getSiteSettings();

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${plusJakarta.variable} ${playfair.variable} ${cairo.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#fbfbfd] text-stone-900 antialiased selection:bg-[#c84824] selection:text-white font-sans">
        <VisitorTracker />
        <Header locale={locale} phone={settings.contact?.phone} logoUrl={settings.branding?.logoUrl} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} settings={settings} />
      </body>
    </html>
  );
}

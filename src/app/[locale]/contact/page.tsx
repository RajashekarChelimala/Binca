import { Locale, getDictionary } from '@/lib/i18n';
import { getSiteSettings } from '@/lib/cms-client';
import { QuoteForm } from '@/components/QuoteForm';
import { MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

interface ContactPageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  return {
    title: isArabic
      ? 'اتصل بنا | بينكا إنترناشيونال لاستيراد وتوريد الأغذية في مسقط، عمان'
      : 'Contact Binca International | Muscat, Oman Food Supply Desk',
    description: isArabic
      ? 'تواصل مع مكتب توريد الأغذية لشركة بينكا إنترناشيونال في الوادي الكبير، مسقط، عمان. هاتف: 92023673 968+.'
      : 'Contact Binca International in Al Wadi Al Kabir, Muscat, Oman. Call +968 9202 3673 or submit a B2B inquiry.',
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { en: '/en/contact', ar: '/ar/contact' },
    },
  };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const dict = getDictionary(locale);
  const settings = await getSiteSettings();

  const phone = settings?.contact?.phone || '+968 9202 3673';
  const whatsapp = settings?.contact?.whatsapp || '+968 9202 3673';
  const email = settings?.contact?.email || 'info@bincainternational.com';
  const address =
    locale === 'ar'
      ? settings?.contact?.address?.ar || 'سكة رقم 6527، مجمع 165، الوادي الكبير، مطرح، مسقط'
      : settings?.contact?.address?.en || 'Way No. 6527, Block 165, Al Wadi Al Kabir, Mutrah, Muscat';
  const hours =
    locale === 'ar'
      ? settings?.businessHours?.ar || 'الأحد – الخميس: 8:00 صباحاً – 5:00 مساءً'
      : settings?.businessHours?.en || 'Sunday – Thursday: 8:00 AM – 5:00 PM';

  return (
    <div className="bg-[#fbfbfd] min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-[#0e683d] uppercase tracking-[0.2em] mb-3">
            <span>{dict.nav.contact}</span>
            <span>•</span>
            <span>{dict.common.bincaInternational}</span>
          </div>
          <h1 className="font-serif font-black text-3xl sm:text-5xl text-[#0a1c3d] tracking-tight leading-tight">
            {isArabic ? 'تواصل مع مكتب التوريد التجاري في مسقط' : 'Connect With Our Muscat Supply Desk'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
            {isArabic
              ? 'مكتب التوريد التجاري جاهز للإجابة على استفساراتكم حول توفر المنتجات، مواصفات التقطيع، وعروض أسعار الجملة للمطاعم والمنشآت في عمان.'
              : 'Our commercial team is ready to assist with product availability, cut parameters, standing delivery arrangements, and wholesale contracts in Oman.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start mb-16">
          {/* Direct Details & Contact Cards */}
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="font-serif font-bold text-xl text-[#0a1c3d] border-b border-stone-100 pb-3">
                {dict.footer.contactInfo}
              </h2>

              <div className="space-y-5 text-xs sm:text-sm">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <MapPin className="w-5 h-5 text-[#c84824] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-stone-900 block">{dict.common.address}</span>
                    <span className="text-stone-600 mt-1 block leading-relaxed">{address}</span>
                    <span className="text-stone-500 text-xs mt-0.5 block">{dict.common.locationOman}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <Phone className="w-5 h-5 text-[#c84824] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-stone-900 block">{dict.common.phone}</span>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-[#0a1c3d] font-semibold hover:text-[#c84824] hover:underline mt-1 block"
                      dir="ltr"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <MessageSquare className="w-5 h-5 text-[#0e683d] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-stone-900 block">WhatsApp Commercial Hotline</span>
                    <a
                      href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0e683d] font-semibold hover:underline mt-1 block"
                      dir="ltr"
                    >
                      {whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <Mail className="w-5 h-5 text-[#c84824] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-stone-900 block">{dict.common.email}</span>
                    <a href={`mailto:${email}`} className="text-stone-600 hover:text-[#c84824] mt-1 block">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <Clock className="w-5 h-5 text-[#c84824] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-stone-900 block">{dict.common.workingHours}</span>
                    <span className="text-stone-600 mt-1 block leading-relaxed">{hours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center space-x-2 rtl:space-x-reverse text-xs text-stone-500">
                <ShieldCheck className="w-4 h-4 text-[#0e683d] shrink-0" />
                <span>{isArabic ? 'شركة مسجلة في سلطنة عمان' : 'Registered Business in Muscat, Oman'}</span>
              </div>
            </div>

            {/* Google Maps Embed Frame */}
            <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-sm bg-white h-64 relative">
              <iframe
                title="Binca International Location in Al Wadi Al Kabir, Muscat"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://maps.google.com/maps?q=Al+Wadi+Al+Kabir,+Muscat,+Oman&t=&z=14&ie=UTF8&iwloc=&output=embed"
              />
            </div>
          </div>

          {/* Inquiry / Quote Form */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h2 className="font-serif font-black text-2xl text-stone-900">
                {isArabic ? 'أرسل استفسارك التجاري' : 'Send Commercial Inquiry'}
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                {isArabic
                  ? 'يرجى تزويدنا بمتطلبات مؤسستكم وسيقوم فريق المبيعات بالرد الفوري.'
                  : 'Please outline your restaurant or catering needs for quick processing by our procurement desk.'}
              </p>
            </div>
            <QuoteForm locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';
import { MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import { ISiteSettings } from '@/models/SiteSettings';

interface FooterProps {
  locale: Locale;
  settings?: Partial<ISiteSettings>;
}

export function Footer({ locale, settings }: FooterProps) {
  const dict = getDictionary(locale);

  const phone = settings?.contact?.phone || '+968 9202 3673';
  const email = settings?.contact?.email || 'info@bincainternational.com';
  const whatsapp = settings?.contact?.whatsapp || '+968 9202 3673';
  const address =
    locale === 'ar'
      ? settings?.contact?.address?.ar || 'سكة رقم 6527، مجمع 165، الوادي الكبير، مطرح، مسقط'
      : settings?.contact?.address?.en || 'Way No. 6527, Block 165, Al Wadi Al Kabir, Mutrah, Muscat';
  const businessHours =
    locale === 'ar'
      ? settings?.businessHours?.ar || 'الأحد – الخميس: 8:00 صباحاً – 5:00 مساءً'
      : settings?.businessHours?.en || 'Sunday – Thursday: 8:00 AM – 5:00 PM';

  return (
    <footer className="bg-[#081f15] text-stone-300 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Brief */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-serif text-stone-950 font-black text-lg shadow-md border border-amber-300">
                B
              </div>
              <span className="font-serif font-black tracking-wider text-xl text-white uppercase">
                Binca
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {dict.footer.aboutText}
            </p>
            <div className="pt-2 flex items-center space-x-2 rtl:space-x-reverse text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>{locale === 'ar' ? 'سلسلة تبريد مجهزة للمطاعم' : 'Continuous Cold-Chain Integrity'}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-amber-400 mb-4">
              {dict.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}/products`} className="hover:text-amber-400 transition-colors">
                  {dict.nav.products}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/cold-storage`} className="hover:text-amber-400 transition-colors">
                  {dict.nav.coldStorage}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/industries`} className="hover:text-amber-400 transition-colors">
                  {dict.nav.industries}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-amber-400 transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-amber-400 transition-colors">
                  {dict.nav.contact}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/quote`} className="hover:text-amber-400 transition-colors font-medium text-amber-300">
                  {dict.nav.requestQuote}
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-amber-400 mb-4">
              {dict.footer.categories}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}/products?category=beef`} className="hover:text-amber-400 transition-colors">
                  {locale === 'ar' ? 'لحوم الأبقار المستوردة' : 'Imported Beef Cuts'}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/products?category=lamb-mutton`} className="hover:text-amber-400 transition-colors">
                  {locale === 'ar' ? 'لحوم الضأن والغنم' : 'Lamb & Mutton Carcasses'}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/products?category=poultry`} className="hover:text-amber-400 transition-colors">
                  {locale === 'ar' ? 'الدواجن المجمدة والمبردة' : 'Commercial Poultry'}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/products?category=seafood`} className="hover:text-amber-400 transition-colors">
                  {locale === 'ar' ? 'المأكولات البحرية والأسماك' : 'Imported Seafood'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location Details */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-amber-400 mb-4">
              {dict.footer.contactInfo}
            </h3>
            <ul className="space-y-3 text-xs leading-relaxed">
              <li className="flex items-start space-x-2.5 rtl:space-x-reverse">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{address}</span>
              </li>
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-amber-300" dir="ltr">
                  {phone}
                </a>
              </li>
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <MessageSquare className="w-4 h-4 text-amber-400 shrink-0" />
                <a
                  href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300"
                  dir="ltr"
                >
                  WhatsApp: {whatsapp}
                </a>
              </li>
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-amber-300">
                  {email}
                </a>
              </li>
              <li className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-12 pt-8 border-t border-emerald-950/80 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500 gap-4">
          <div>
            © {new Date().getFullYear()} Binca International SPC. {dict.common.rightsReserved}
          </div>
          <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <Link href={`/${locale}/privacy`} className="hover:text-stone-300 transition-colors">
              {dict.footer.privacyPolicy}
            </Link>
            <Link href={`/${locale}/terms`} className="hover:text-stone-300 transition-colors">
              {dict.footer.termsConditions}
            </Link>
            <Link href="/admin" className="hover:text-amber-400 transition-colors font-medium">
              {dict.footer.adminPortal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

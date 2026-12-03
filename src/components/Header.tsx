'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Locale, getDictionary } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  locale: Locale;
  phone?: string;
  logoUrl?: string;
}

export function Header({ locale, phone = '+968 9202 3673', logoUrl }: HeaderProps) {
  const dict = getDictionary(locale);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: `/${locale}/products`, label: dict.nav.products },
    { href: `/${locale}/cold-storage`, label: dict.nav.coldStorage },
    { href: `/${locale}/industries`, label: dict.nav.industries },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-sm text-stone-900 transition-all">
      {/* Top Bar for B2B Trust & Direct Supply Hotline */}
      <div className="bg-[#050f24] text-stone-300 text-[11px] sm:text-xs py-2 px-3 sm:px-8 border-b border-[#0a1c3d] flex justify-between items-center gap-2">
        <div className="flex items-center space-x-1.5 rtl:space-x-reverse min-w-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate sm:hidden">
            {locale === 'ar' ? 'مسقط، سلطنة عمان' : 'Muscat, Oman'}
          </span>
          <span className="hidden sm:inline truncate">
            {locale === 'ar'
              ? 'توريد تجاري بالجملة وسلسلة تبريد معتمدة — مسقط، سلطنة عمان'
              : 'B2B Wholesale Food Imports & Certified Cold Chain — Muscat, Oman'}
          </span>
        </div>
        <div className="flex items-center space-x-3 sm:space-x-4 rtl:space-x-reverse shrink-0">
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="flex items-center space-x-1 rtl:space-x-reverse text-slate-200 hover:text-orange-400 transition-colors whitespace-nowrap"
          >
            <PhoneCall className="w-3 h-3 text-orange-400 shrink-0" />
            <span dir="ltr">{phone}</span>
          </a>
          <Link
            href="/admin"
            className="text-slate-300 hover:text-white transition-colors whitespace-nowrap"
          >
            {dict.nav.adminLogin}
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo with Authentic Brand Artwork */}
          <Link href={`/${locale}`} className="flex items-center space-x-3 rtl:space-x-reverse group py-1.5">
            <Image
              src={logoUrl || '/images/brand/binca-logo.png'}
              alt="Binca International — Enjoy Our Service"
              width={260}
              height={143}
              className="h-11 sm:h-13 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 rtl:space-x-reverse text-sm font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#0a1c3d] hover:text-[#c84824] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:start-0 after:w-0 after:h-0.5 after:bg-[#c84824] hover:after:w-full after:transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Area: Language Switcher + Quote Button */}
          <div className="hidden lg:flex items-center space-x-4 rtl:space-x-reverse">
            <LanguageSwitcher currentLocale={locale} />
            <Link
              href={`/${locale}/quote`}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow-md hover:shadow-orange-900/20 transition-all active:scale-[0.98]"
            >
              {dict.nav.requestQuote}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse lg:hidden">
            <LanguageSwitcher currentLocale={locale} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#0a1c3d] hover:text-[#c84824] hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-[#0a1c3d]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-md text-base font-semibold text-[#0a1c3d] hover:text-[#c84824] hover:bg-stone-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-stone-200 space-y-2">
            <Link
              href={`/${locale}/quote`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center block px-4 py-3 rounded-lg text-base font-bold bg-[#c84824] text-white hover:bg-[#b03c1b] transition-colors shadow"
            >
              {dict.nav.requestQuote}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center block px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 text-[#0a1c3d] hover:bg-slate-50 transition-colors"
            >
              {dict.nav.adminLogin}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

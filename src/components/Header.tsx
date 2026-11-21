'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  locale: Locale;
  phone?: string;
}

export function Header({ locale, phone = '+968 9202 3673' }: HeaderProps) {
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
    <header className="sticky top-0 z-50 bg-[#0d3826] border-b border-emerald-900/60 shadow-lg text-white">
      {/* Top Bar for B2B Trust & Direct Supply Hotline */}
      <div className="bg-[#082217] text-stone-300 text-xs py-1.5 px-4 sm:px-8 border-b border-emerald-950 flex justify-between items-center">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>{locale === 'ar' ? 'توريد تجاري بالجملة وسلسلة تبريد معتمدة — مسقط، سلطنة عمان' : 'B2B Wholesale Food Imports & Certified Cold Chain — Muscat, Oman'}</span>
        </div>
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="flex items-center space-x-1 rtl:space-x-reverse hover:text-amber-400 transition-colors"
          >
            <PhoneCall className="w-3 h-3 text-amber-400" />
            <span dir="ltr">{phone}</span>
          </a>
          <Link
            href="/admin"
            className="text-stone-400 hover:text-stone-200 transition-colors hidden sm:inline"
          >
            {dict.nav.adminLogin}
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand Wordmark */}
          <Link href={`/${locale}`} className="flex items-center space-x-3 rtl:space-x-reverse group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-serif text-stone-950 font-black text-xl shadow-md border border-amber-300">
              B
            </div>
            <div>
              <span className="block font-serif font-black tracking-wider text-xl sm:text-2xl text-white group-hover:text-amber-300 transition-colors uppercase">
                Binca
              </span>
              <span className="block text-[10px] tracking-widest text-emerald-300 uppercase font-medium">
                International • Oman
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 rtl:space-x-reverse text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-stone-200 hover:text-amber-400 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-400 hover:after:w-full after:transition-all"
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
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-md text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-md hover:shadow-amber-500/20 transition-all active:scale-[0.98]"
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
              className="p-2 rounded-md text-stone-300 hover:text-white hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a291c] border-b border-emerald-900 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-md text-base font-medium text-stone-200 hover:text-amber-400 hover:bg-emerald-900/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-emerald-900/80">
            <Link
              href={`/${locale}/quote`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center block px-4 py-3 rounded-md text-base font-semibold bg-amber-500 text-stone-950 hover:bg-amber-400 transition-colors shadow"
            >
              {dict.nav.requestQuote}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

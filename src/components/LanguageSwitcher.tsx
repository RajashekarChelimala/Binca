'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Locale } from '@/lib/i18n';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;

    // Replace the current locale prefix in pathname
    const segments = pathname.split('/');
    if (segments.length > 1 && (segments[1] === 'en' || segments[1] === 'ar')) {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }

    const newPath = segments.join('/') || `/${newLocale}`;
    router.push(newPath);
  };

  return (
    <div className="flex items-center space-x-1 rtl:space-x-reverse bg-stone-100 border border-stone-200 rounded-full p-1 text-xs font-semibold text-stone-700">
      <Globe className="w-3.5 h-3.5 ml-1.5 mr-1 rtl:ml-1 rtl:mr-1.5 text-[#0e683d]" />
      <button
        type="button"
        onClick={() => switchLocale('en')}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          currentLocale === 'en'
            ? 'bg-[#0a1c3d] text-white font-bold shadow-xs'
            : 'text-stone-600 hover:text-[#0a1c3d]'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchLocale('ar')}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          currentLocale === 'ar'
            ? 'bg-[#0a1c3d] text-white font-bold shadow-xs'
            : 'text-stone-600 hover:text-[#0a1c3d]'
        }`}
        aria-label="التبديل إلى العربية"
      >
        العربية
      </button>
    </div>
  );
}

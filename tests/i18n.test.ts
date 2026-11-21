import { describe, it, expect } from 'vitest';
import { isRTL, getDir, getDictionary, LOCALES } from '../src/lib/i18n';

describe('Bilingual Internationalization (i18n)', () => {
  it('correctly detects RTL for Arabic and LTR for English', () => {
    expect(isRTL('ar')).toBe(true);
    expect(isRTL('en')).toBe(false);

    expect(getDir('ar')).toBe('rtl');
    expect(getDir('en')).toBe('ltr');
  });

  it('provides complete translation dictionaries for both English and Arabic', () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      expect(dict.nav.home).toBeDefined();
      expect(dict.nav.products).toBeDefined();
      expect(dict.nav.coldStorage).toBeDefined();
      expect(dict.nav.industries).toBeDefined();
      expect(dict.nav.about).toBeDefined();
      expect(dict.nav.contact).toBeDefined();
      expect(dict.nav.requestQuote).toBeDefined();

      expect(dict.quoteForm.title).toBeDefined();
      expect(dict.quoteForm.fullName).toBeDefined();
      expect(dict.quoteForm.companyName).toBeDefined();

      expect(dict.common.bincaInternational).toBeDefined();
      expect(dict.footer.aboutText).toBeDefined();
    }
  });

  it('Arabic translations are in genuine Arabic characters', () => {
    const arDict = getDictionary('ar');
    expect(arDict.nav.home).toBe('الرئيسية');
    expect(arDict.nav.products).toBe('المنتجات');
    expect(arDict.common.bincaInternational).toBe('بينكا إنترناشيونال');
  });
});

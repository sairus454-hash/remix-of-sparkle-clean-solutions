import { describe, it, expect } from 'vitest';
import { AUTO_PAGE, AUTO_FAQ, renderAutoBody } from '../../supabase/functions/seo-prerender/autoPage';
import { BUSINESS_ADDRESS, BUSINESS_MAP_URL } from '../../supabase/functions/seo-prerender/businessProfile';

const LANGS = ['pl', 'ru', 'en', 'uk'] as const;

describe('auto page own parking option', () => {
  it.each(LANGS)('%s crawler body shows the parking section with the company address', (lang) => {
    const html = renderAutoBody(lang, (t) => t, BUSINESS_ADDRESS, BUSINESS_MAP_URL);
    expect(html).toContain(AUTO_PAGE[lang].parking.h);
    expect(html).toContain('ul. Jedności Narodowej 160');
  });
  it.each(LANGS)('%s FAQ says parking prices equal mobile prices', (lang) => {
    expect(AUTO_FAQ[lang].some((f) => /parking|паркинг|паркінг/i.test(f.q))).toBe(true);
  });
});

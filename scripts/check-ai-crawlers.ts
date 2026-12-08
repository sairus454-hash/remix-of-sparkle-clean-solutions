import assert from 'node:assert/strict';
import middleware from '../middleware';
import { getPageSnapshot } from '../supabase/functions/seo-prerender/crawlerNav';
import { BUSINESS_AREA_SERVED, BUSINESS_LOCATION, BUSINESS_PHONE } from '../supabase/functions/seo-prerender/businessProfile';

// Exercises the current middleware against the real deployed renderer, without publishing the website.
// This cannot verify the providers' internal caches or their next crawl time.
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
for (const lang of ['pl', 'ru', 'en', 'uk'] as const) {
  for (const path of ['/pranie-kanap', '/pranie-materacy', '/floor-cleaning']) {
    const localized = lang === 'pl' ? path : `/${lang}${path}`;
    for (const agent of ['OAI-SearchBot/1.3', 'ChatGPT-User/1.0', 'PerplexityBot/1.0', 'Perplexity-User/1.0']) {
      const response = await middleware(new Request(`https://masterclean1885.com${localized}`, { headers: { 'user-agent': agent } }));
      assert.equal(response?.status, 200, `${localized} ${agent}`);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      const html = await response.text();
      const main = html.match(/<main>([\s\S]*?)<\/main>/)?.[1];
      assert.ok(main, 'missing main page content');
      assert.equal(text(main), text(getPageSnapshot(path, lang)!), 'incomplete or stale page body');
      assert.equal((main.match(/<h1\b/g) ?? []).length, 1);
      // FAQ questions and answers are visible in the page body; not all pages emit FAQPage JSON-LD.
      assert.ok(main.includes('<h3>'), 'missing service details and FAQ sections');
      const business = JSON.parse(html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/)![1]);
      assert.equal(business.telephone, BUSINESS_PHONE);
      assert.equal(business.address.streetAddress, BUSINESS_LOCATION.streetAddress);
      assert.equal(business.address.postalCode, BUSINESS_LOCATION.postalCode);
      assert.deepEqual(business.areaServed, BUSINESS_AREA_SERVED);
      console.log(`OK ${localized} ${agent}: ${text(main).split(' ').length} words, full body and identity match`);
    }
  }
}

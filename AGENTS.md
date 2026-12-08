# Architecture rules
- Share auto-page metadata, localized service copy and FAQ through `seo-prerender/autoPage`; render its own crawler body instead of the generic homepage catalogue to keep /auto independent and aligned with visitors.
- Serve crawlers each sitemap page's own visible content from `seo-prerender/snapshots` (regenerate with `scripts/crawler-snapshot.py` after content changes) plus the shared `crawlerNav` links; never fall back to one shared catalogue body, because Google drops near-duplicate pages from the index.
- Generate crawler blog titles/descriptions from the frontend article source with `blogSeoMetaPlugin`; keep social-preview crawler recognition aligned in middleware and the edge renderer so shared links retain their own identity.
- Own Google Ads/Analytics loading and event reporting in the consent-aware tracking modules; do not load GTM alongside direct tags, so refusal blocks transmission and conversions have one reporting path.
- Isolate optional geolocation loading with an error boundary so a failed deferred import cannot blank the visible page.
- Keep city data, localized search identity and local content shared between React and the crawler renderer under `seo-prerender/city`; frontend data modules re-export these sources to prevent city/homepage divergence.
- Share localized homepage title/description between React and the crawler renderer through `seo-prerender/homeMeta`; keep the static Polish head fallback aligned to prevent divergent search metadata.
- Keep contact-page address, geo coordinates and map destination in `businessLocation` so visible contact details and structured data cannot diverge.
- All automatic order discounts must be calculated by `useDiscountCalculator`; presentation and chat must not independently calculate category-combination discounts, so totals remain consistent.
- Keep the existing sitemap plugin; never derive lastmod from build time or publication-date fallbacks, because it must reflect significant page-specific content changes.
- Build the auto-seat ozone-gift quick order through `createAutoSeatPromoOrder` so its stored total and seat price cannot diverge; automatic discounts remain exclusively in `useDiscountCalculator`.
- Route every site lead through the `send-telegram` edge function: it stores the row in `leads` first, then notifies (Telegram; Gmail email for sources listed in `EMAIL_SOURCES`), so no request is lost when one channel fails.
- Every `send-telegram` call spreads `getLeadContext()` (page, traffic source, campaign) so ad-driven leads and clients can be counted per page; the edge function allowlists these values.
- Share contact-page title/description between React and the crawler renderer through `seo-prerender/contactsMeta`, so the search snippet cannot diverge from what visitors see.
- Keep apartment/house cleaning and cleaning add-on prices in `supabase/functions/_shared/cleaningPrices`; website price lists, calculators, FAQ and the chat-bot read it so cleaning prices cannot diverge.
- Outside the Wrocław group, fabric furniture and mattress items take their pre-markup base from `REGIONAL_BASE_PRICES` via `useCity().itemBase`, so Wrocław-only price changes cannot leak into other cities' prices.

- Share crawler user-agent recognition through seo-prerender/crawlerAgents; AI requests must not silently receive the SPA shell or cached responses.
- Share business contacts and listed service cities through seo-prerender/businessProfile; generate public/llms.txt and per-city public/llms-full.txt with scripts/generate-llms.ts (rerun after city, contact or pricing-rule changes) to prevent identity drift.

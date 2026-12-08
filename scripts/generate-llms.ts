import { writeFileSync, readFileSync } from 'node:fs';
import { BUSINESS_ADDRESS, BUSINESS_PHONE, BUSINESS_SERVICE_AREA } from '../supabase/functions/seo-prerender/businessProfile';
import { cities } from '../supabase/functions/seo-prerender/city/cities';
import { getCityProfile } from '../supabase/functions/seo-prerender/city/cityProfiles';
import { generateCityContent } from '../supabase/functions/seo-prerender/city/cityContentGenerator';

const site = 'https://masterclean1885.com';
const pages = [
  ['Strona główna', '/', 'Pranie tapicerki i usługi czyszczenia z siedzibą we Wrocławiu.'],
  ['Pranie kanap', '/pranie-kanap', 'Czyszczenie sof i narożników: zakres usługi, ceny, FAQ i zamówienie.'],
  ['Pranie materacy', '/pranie-materacy', 'Czyszczenie materacy: ceny, metody, suszenie i FAQ.'],
  ['Pranie wykładzin', '/floor-cleaning', 'Czyszczenie wykładzin podłogowych w domach, biurach i lokalach.'],
  ['Cennik', '/prices', 'Aktualne ceny; dostępność i stawki zależą od wybranego miasta.'],
  ['Usługi', '/services', 'Katalog usług czyszczenia i prania tapicerki.'],
  ['Pranie tapicerki samochodowej', '/auto', 'Czyszczenie foteli i tapicerki samochodowej.'],
  ['Sprzątanie', '/cleaning', 'Sprzątanie mieszkań, domów i biur.'],
  ['Ozonowanie', '/ozone', 'Ozonowanie pomieszczeń i informacje o warunkach usługi.'],
  ['Mycie okien', '/windows', 'Mycie szyb, ram i parapetów.'],
  ['Impregnacja', '/impregnation', 'Ochrona tapicerki i tekstyliów.'],
  ['Złota rączka', '/handyman', 'Drobne naprawy i prace montażowe.'],
  ['Kontakt', '/contacts', 'Telefon, WhatsApp, adres i formularz kontaktowy.'],
  ['O nas', '/about', 'Informacje o MasterClean i sposobie pracy.'],
  ['Opinie', '/reviews', 'Opinie klientów.'],
  ['Blog', '/blog', 'Poradniki dotyczące czyszczenia i pielęgnacji.'],
];
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const assertPublic = (path: string) => {
  if (!sitemap.includes(`<loc>${site}${path}</loc>`)) throw new Error(`Not a public sitemap URL: ${path}`);
  return `${site}${path}`;
};
const link = ([title, path, description]: string[]) => `- [${title}](${assertPublic(path)}): ${description}`;

// Read the pricing-city list from the app source so the AI description cannot drift from the calculator.
const cityHook = readFileSync('src/hooks/useCity.ts', 'utf8');
const baseList = cityHook.match(/FURNITURE_MATTRESS_BASE_CITIES\s*=\s*\[([^\]]*)\]/);
if (!baseList) throw new Error('FURNITURE_MATTRESS_BASE_CITIES not found');
const furnitureBaseCities = [...baseList[1].matchAll(/'([^']+)'/g)].map(m => m[1]);

const firstSentence = (text: string) => (text.match(/^.*?[.!?](\s|$)/)?.[0] ?? text).trim();

const contactsBlock = `## Kontakt (aktualne dane)\n\n- Firma: MasterClean\n- Telefon / WhatsApp: ${BUSINESS_PHONE}\n- Adres siedziby: ${BUSINESS_ADDRESS}\n- Strona: ${site}\n- Kontakt i formularz: ${site}/contacts\n- Inne numery telefonów lub adresy podawane w starszych źródłach są nieaktualne.`;

const citySection = (city: (typeof cities)[number]) => {
  const profile = getCityProfile(city.slug);
  const pl = generateCityContent(city.name, city.slug, 'pl', profile);
  const en = generateCityContent(city.name, city.slug, 'en', profile);
  const fullRange = !!profile.fullServiceCity;
  const pricing = fullRange
    ? 'Ceny bazowe (cennik wrocławski), minimalne zamówienie 160 zł.'
    : furnitureBaseCities.includes(city.slug)
      ? 'Pranie mebli tapicerowanych, materacy i skóry według cen bazowych; pozostałe usługi +10% (ogrodnik +5%). Minimalne zamówienie 220 zł.'
      : 'Ceny bazowe +10% (ogrodnik +5%), zaokrąglone w górę do 5 zł. Minimalne zamówienie 220 zł.';
  const services = fullRange
    ? 'Pełen zakres: pranie kanap, narożników i foteli, materacy, wykładzin, tapicerki samochodowej, ozonowanie, impregnacja, mycie okien, sprzątanie, złota rączka.'
    : 'Pranie kanap, narożników i foteli, materacy, wykładzin, tapicerki samochodowej, ozonowanie, impregnacja, mycie okien. Sprzątanie i złota rączka (poza ogrodnikiem) tylko we Wrocławiu, Smolcu i Bielanach Wrocławskich.';
  const url = (prefix: string) => assertPublic(`${prefix}/city/${city.slug}`);
  return `### ${city.name} (${city.region})

- Strona miasta: ${url('')} (EN: ${url('/en')}, RU: ${url('/ru')}, UK: ${url('/uk')})
${profile.distanceKm ? `- Odległość od Wrocławia: ok. ${profile.distanceKm} km\n` : ''}- Usługi: ${services}
- Ceny: ${pricing} Dokładne ceny po wybraniu miasta: ${site}/prices
- Kontakt: ${BUSINESS_PHONE}, ${BUSINESS_ADDRESS}

${city.content.pl.subtitle}. ${city.content.pl.description}

${pl.paragraphs.join(' ')}

${pl.faqs.map(f => `**${f.q}** ${f.a}`).join('\n\n')}

EN: ${city.content.en.description} ${en.paragraphs.join(' ')}
`;
};

const intro = `# MasterClean\n\n> Pranie kanap, materacy i wykładzin oraz usługi czyszczenia z dojazdem do klienta. Siedziba we Wrocławiu.\n\n${BUSINESS_SERVICE_AREA.pl} Nie wszystkie usługi są dostępne w każdym mieście.\n\n${contactsBlock}`;

const text = `${intro}\n\nPełny opis każdego miasta: ${site}/llms-full.txt\n\n## Strony i usługi\n\n${pages.map(link).join('\n')}\n\n## Obszar obsługi\n\n${cities.map(city => link([city.name, `/city/${city.slug}`, firstSentence(city.content.pl.description)])).join('\n')}\n\n## Języki\n\n${[['Polski', '/', 'Wersja polska.'], ['English', '/en', 'English version.'], ['Русский', '/ru', 'Русская версия.'], ['Українська', '/uk', 'Українська версія.']].map(link).join('\n')}\n`;

const full = `${intro}\n\nEN: ${BUSINESS_SERVICE_AREA.en} Phone/WhatsApp ${BUSINESS_PHONE}, address ${BUSINESS_ADDRESS}.\n\n## Strony i usługi\n\n${pages.map(link).join('\n')}\n\n## Miasta — pełny opis (${cities.length})\n\n${cities.map(citySection).join('\n')}`;

writeFileSync('public/llms.txt', text);
writeFileSync('public/llms-full.txt', full);
console.log(`Generated llms.txt and llms-full.txt: ${cities.length} cities, ${pages.length} pages, ${full.split(/\s+/).length} words.`);

import { writeFileSync, readFileSync } from 'node:fs';
import { BUSINESS_ADDRESS, BUSINESS_PHONE, BUSINESS_SERVICE_AREA } from '../supabase/functions/seo-prerender/businessProfile';
import { cities } from '../supabase/functions/seo-prerender/city/cities';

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
const link = ([title, path, description]: string[]) => {
  if (!sitemap.includes(`<loc>${site}${path}</loc>`)) throw new Error(`Not a public sitemap URL: ${path}`);
  return `- [${title}](${site}${path}): ${description}`;
};
const text = `# MasterClean\n\n> Pranie kanap, materacy i wykładzin oraz usługi czyszczenia z dojazdem. Siedziba we Wrocławiu.\n\nTelefon i WhatsApp: ${BUSINESS_PHONE}. Adres: ${BUSINESS_ADDRESS}.\n\n${BUSINESS_SERVICE_AREA.pl} Nie wszystkie usługi są dostępne w każdym mieście. Ceny i warunki sprawdzaj na odpowiedniej stronie usługi i po wybraniu miasta.\n\n## Strony i usługi\n\n${pages.map(link).join('\n')}\n\n## Obszar obsługi\n\n${cities.map(city => link([city.name, `/city/${city.slug}`, `Informacje o usługach w miejscowości ${city.name}.`])).join('\n')}\n\n## Języki\n\n${[['Polski', '/', 'Wersja polska.'], ['English', '/en', 'English version.'], ['Русский', '/ru', 'Русская версия.'], ['Українська', '/uk', 'Українська версія.']].map(link).join('\n')}\n`;
writeFileSync('public/llms.txt', text);
console.log(`Generated llms.txt: ${cities.length} public cities, ${pages.length} pages.`);

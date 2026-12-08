import { cities } from './city/cities.ts';

export const BUSINESS_PHONE = '+48 575 211 401';
export const BUSINESS_PHONE_E164 = '+48575211401';
export const BUSINESS_LOCATION = {
  streetAddress: 'ul. Jedności Narodowej 160',
  postalCode: '50-302',
  city: 'Wrocław',
  latitude: 51.1263654,
  longitude: 17.0469796,
};
export const BUSINESS_ADDRESS = `${BUSINESS_LOCATION.streetAddress}, ${BUSINESS_LOCATION.postalCode} ${BUSINESS_LOCATION.city}`;
export const BUSINESS_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_ADDRESS)}`;
export const BUSINESS_AREA_SERVED = cities.map(({ name }) => ({ '@type': 'City' as const, name }));
export const BUSINESS_SERVICE_AREA: Record<'pl' | 'ru' | 'en' | 'uk', string> = {
  pl: `Siedziba we Wrocławiu. Obsługujemy ${cities.length} miejscowości wymienionych na stronie, w tym Wrocław i Smolec. Wybierz miasto, aby sprawdzić dostępność usług i ceny.`,
  ru: `Компания находится во Вроцлаве. Обслуживаем ${cities.length} город из списка на сайте, включая Вроцлав и Смолец. Выберите город, чтобы проверить доступность услуг и цены.`,
  en: `Based in Wrocław. We serve ${cities.length} locations listed on the website, including Wrocław and Smolec. Select your city to check service availability and prices.`,
  uk: `Компанія розташована у Вроцлаві. Обслуговуємо ${cities.length} місто зі списку на сайті, зокрема Вроцлав і Смолец. Виберіть місто, щоб перевірити доступність послуг і ціни.`,
} as const;

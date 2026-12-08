import { BUSINESS_PHONE } from './businessProfile.ts';
import { cities } from './city/cities.ts';
// Shared by the contact page and its crawler renderer so the search snippet
// Google shows matches what visitors see. Keep in sync with the visible
// contact details (phone, WhatsApp, e-mail, form, address, service area).
export const CONTACTS_META = {
  pl: {
    title: 'Kontakt MasterClean Wrocław – telefon, WhatsApp 24/7',
    description: `Tel. i WhatsApp ${BUSINESS_PHONE}, e-mail lub formularz. ul. Jedności Narodowej 160, Wrocław. Pranie tapicerki na Dolnym Śląsku i w ${cities.length} miastach.`,
  },
  ru: {
    title: 'Контакты MasterClean Вроцлав – телефон, WhatsApp 24/7',
    description: `Телефон и WhatsApp ${BUSINESS_PHONE}, e-mail или заявка. ul. Jedności Narodowej 160, Вроцлав. Химчистка мебели в Нижней Силезии и ${cities.length} городах.`,
  },
  en: {
    title: 'Contact MasterClean Wrocław – Phone & WhatsApp 24/7',
    description: `Phone & WhatsApp ${BUSINESS_PHONE}, email or booking form. ul. Jedności Narodowej 160, Wrocław. Upholstery cleaning in Lower Silesia and ${cities.length} cities.`,
  },
  uk: {
    title: 'Контакти MasterClean Вроцлав – телефон, WhatsApp 24/7',
    description: `Телефон і WhatsApp ${BUSINESS_PHONE}, e-mail або заявка. ul. Jedności Narodowej 160, Вроцлав. Хімчистка меблів у Нижній Сілезії та ${cities.length} містах.`,
  },
} as const;

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import fr from './locales/fr.json';
import en from './locales/en.json';
import wo from './locales/wo.json';

const resources = { fr: { translation: fr }, en: { translation: en }, wo: { translation: wo } };

const saved = typeof window !== 'undefined' ? localStorage.getItem('mcn-language') : null;
const browser = typeof navigator !== 'undefined' ? navigator.language.split('-')[0] : undefined;
const fallback = 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: saved || (browser && ['fr', 'en', 'wo'].includes(browser) ? browser : 'fr'),
    fallbackLng: fallback,
    interpolation: { escapeValue: false },
    returnEmptyString: false,
  });

export default i18n;

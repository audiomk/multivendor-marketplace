import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  // 1. Define the imports as a static dictionary
  const messages = {
    en: () => import('../../messages/en-US.json'),
    es: () => import('../../messages/es.json'),
    fr: () => import('../../messages/fr.json'),
    ar: () => import('../../messages/ar.json'),
  };

  // 2. Select the correct import function
  const loadMessages = messages[locale as keyof typeof messages];

  // 3. Await the import
  const module = await loadMessages();

  return {
    locale,
    messages: module.default
  };
});
import { getRequestConfig } from 'next-intl/server';
import { routing } from './i18n/routing';

export default getRequestConfig(async ({ requestLocale }) => {
  // Await the requestLocale
  const locale = await requestLocale;

  // Ensure we have a valid locale string. 
  // If undefined, fallback to the default defined in your routing config.
  const validatedLocale = (locale && routing.locales.includes(locale as any)) 
    ? locale 
    : routing.defaultLocale;

  return {
    locale: validatedLocale, // Now strictly a string
    messages: (await import(`./messages/${validatedLocale}.json`)).default
  };
});
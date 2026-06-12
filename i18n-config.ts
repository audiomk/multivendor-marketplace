// @/i18n-config.ts

export const i18n = {
  defaultLocale: 'en',
  // Define locales as objects so you can access properties like .code
  locales: [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'ar', name: 'Arabic' },
  ] as const,
} as const;

// This extracts the union type ('en' | 'es' | 'fr' | 'ar')
export type Locale = (typeof i18n)['locales'][number]['code'];

export function getDirection(locale: Locale) {
  // Now this function works perfectly with the locale codes
  return locale === 'ar' ? 'rtl' : 'ltr';
}
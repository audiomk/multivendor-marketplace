'use server';

import { cookies } from 'next/headers';
import { i18n } from '@/i18n-config';

// Define the name of the cookie we'll use to store the user's preference
const COOKIE_NAME = 'NEXT_LOCALE';

export async function getUserLocale() {
  const cookieStore = await cookies();
  const locale = cookieStore.get(COOKIE_NAME)?.value;
  
  // Return the cookie value if it exists and is valid, otherwise default
  return locale && i18n.locales.some(l => l.code === locale) 
    ? locale 
    : i18n.defaultLocale;
}

export async function setUserLocale(locale: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, locale);
}
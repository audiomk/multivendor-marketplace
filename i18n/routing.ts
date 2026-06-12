import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';
import { i18n } from '@/i18n-config';

export const routing = defineRouting({
  // Map the objects to extract the 'code' strings
  locales: i18n.locales.map((l) => l.code), 
  defaultLocale: i18n.defaultLocale,
  localePrefix: 'as-needed',
});

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import ClientProviders from '@/components/shared/client-providers';
import { getDirection, type Locale } from '@/i18n-config';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { getSetting } from '@/lib/actions/setting.actions';
import { cookies } from 'next/headers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export async function generateMetadata() {
  const setting = await getSetting();
  return {
    title: {
      template: `%s | ${setting.site.name}`,
      default: `${setting.site.name}. ${setting.site.slogan}`,
    },
    description: setting.site.description,
    metadataBase: new URL(setting.site.url),
  };
}

export default async function AppLayout({
  params,
  children,
}: {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}) {
  // 1. Unwrap the params promise
  const { locale } = await params;

  // 2. Validate locale
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // 3. Fetch data concurrently
  const [setting, messages] = await Promise.all([
    getSetting(),
    getMessages(),
  ]);

  const currencyCookie = (await cookies()).get('currency');
  const currency = currencyCookie ? currencyCookie.value : 'USD';

  return (
    <html
      lang={locale}
      dir={getDirection(locale as Locale)}
      suppressHydrationWarning
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ClientProviders setting={{ ...setting, currency }}>
            {children}
          </ClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
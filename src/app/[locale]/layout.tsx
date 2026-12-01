import { Analytics } from '@vercel/analytics/next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Anybody, Jost } from 'next/font/google';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { Header } from '@/components/layouts/header';
import { routing } from '@/i18n/routing';
import '../globals.css';

const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

const jost = Jost({ variable: '--font-jost', subsets: ['latin', 'latin-ext'] });
const anybody = Anybody({
  variable: '--font-anybody',
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
});

const htmlClasses = `${jost.variable} ${anybody.variable} dark antialiased`;

export const generateStaticParams = () => {
  return routing.locales.map((locale) => ({ locale }));
};

export const generateMetadata = async () => {
  const t = await getTranslations('Metadata');
  return { title: t('title'), description: t('description') };
};

export default async function RootLayout({
  children,
}: LayoutProps<'/[locale]'>) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html lang={locale} className={htmlClasses} suppressHydrationWarning>
      <body className="bg-bg font-sans text-fg">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <NextIntlClientProvider>
          <div className="isolate flex h-dvh flex-col overflow-hidden">
            <Header />
            <main className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
              {children}
            </main>
          </div>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}

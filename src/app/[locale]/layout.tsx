import { Analytics } from '@vercel/analytics/next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Anybody, Jost } from 'next/font/google';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { Header } from '@/components/layouts/header';
import { TabBar } from '@/components/layouts/tab-bar';
import { routing } from '@/i18n/routing';
import { siteUrl } from '@/site';
import '../globals.css';

const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;
const introScript = `try{if(localStorage.getItem("kinetic")==="still")document.documentElement.dataset.intro="off"}catch(e){}setTimeout(function(){var d=document.documentElement;if(!d.dataset.intro&&document.getElementById("hero-boot"))d.dataset.intro="off"},3000)`;

const jost = Jost({ variable: '--font-jost', subsets: ['latin'] });
const anybody = Anybody({
  variable: '--font-anybody',
  subsets: ['latin'],
  axes: ['wdth'],
});

const htmlClasses = `${jost.variable} ${anybody.variable} dark antialiased`;

export const generateStaticParams = () => {
  return routing.locales.map((locale) => ({ locale }));
};

export const generateMetadata = async () => {
  const t = await getTranslations('Metadata');
  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    twitter: { card: 'summary_large_image' },
  };
};

export default async function RootLayout({
  children,
}: LayoutProps<'/[locale]'>) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations('Nav');

  return (
    <html lang={locale} className={htmlClasses} suppressHydrationWarning>
      <body className="bg-bg font-sans text-fg">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <NextIntlClientProvider>
          <div className="isolate flex h-dvh flex-col overflow-hidden">
            <a
              href="#main"
              className="pointer-events-none absolute top-2 left-3 z-50 rounded-full bg-cta px-5 py-2.5 text-base font-semibold whitespace-nowrap text-bg opacity-0 focus:pointer-events-auto focus:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta sm:top-3 sm:left-5 lg:top-4 lg:left-7"
            >
              {t('skip')}
            </a>
            <Header />
            <main
              id="main"
              tabIndex={-1}
              className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto focus:outline-hidden"
            >
              {children}
            </main>
            <TabBar />
          </div>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}

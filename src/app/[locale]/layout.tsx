import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Anybody, Jost } from 'next/font/google';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { Header } from '@/components/layouts/header';
import { SkipLink } from '@/components/layouts/skip-link';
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

const htmlClasses = `${jost.variable} ${anybody.variable} dark scroll-pt-18 antialiased scrollbar-gutter-stable max-sm:scroll-pb-18`;

export const generateStaticParams = () => {
  return routing.locales.map((locale) => ({ locale }));
};

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations('Metadata');
  return {
    metadataBase: siteUrl,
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

  return (
    <html lang={locale} className={htmlClasses} suppressHydrationWarning>
      <body className="bg-bg text-fg">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <NextIntlClientProvider>
          <div className="isolate flex min-h-dvh flex-col pt-12 max-sm:pb-16.25 sm:pt-13.25 lg:pt-16">
            <SkipLink />
            <Header />
            <main
              id="main"
              tabIndex={-1}
              className="relative isolate flex flex-1 flex-col overflow-x-clip focus:outline-none"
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

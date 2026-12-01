import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export const siteUrl = 'https://damyco.vercel.app';
export const siteName = 'Dawid Makos';

type Page = {
  href: string;
  title?: string;
  description?: string;
  image?: string;
};

export const pageMetadata = async ({
  href,
  title,
  description,
  image = '/og.png',
}: Page): Promise<Metadata> => {
  const locale = await getLocale();
  const t = await getTranslations('Metadata');
  const fullTitle = title ? `${title} | ${siteName}` : t('title');
  const pageDescription = description ?? t('description');
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, getPathname({ href, locale: l })]),
  );

  return {
    title: fullTitle,
    description: pageDescription,
    alternates: {
      canonical: languages[locale],
      languages: {
        ...languages,
        'x-default': languages[routing.defaultLocale],
      },
    },
    openGraph: {
      type: 'website',
      siteName,
      url: languages[locale],
      title: fullTitle,
      description: pageDescription,
      images: image,
    },
  };
};

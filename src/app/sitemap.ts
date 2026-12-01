import type { MetadataRoute } from 'next';
import { projects } from '@/features/projects/projects';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { siteUrl } from '@/site';

const pages = [
  '/',
  '/projects',
  '/about',
  '/contact',
  ...projects.map(({ id }) => `/projects/${id}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((href) => {
    const languages = Object.fromEntries(
      routing.locales.map((l) => {
        return [l, siteUrl + getPathname({ href, locale: l })];
      }),
    );
    return routing.locales.map((locale) => {
      return { url: languages[locale], alternates: { languages } };
    });
  });
}

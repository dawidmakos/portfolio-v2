import { useTranslations } from 'next-intl';
import { PageTransition } from '@/components/layouts/page-transition';
import { currently, education, photo, socials } from '@/features/about/about';
import { Hero } from '@/features/home/components/hero';
import { pageMetadata, siteName, siteUrl } from '@/site';

export const generateMetadata = () => pageMetadata({ href: '/' });

export default function HomePage() {
  const t = useTranslations('About');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: siteName,
        alternateName: 'damyco',
        url: siteUrl,
      },
      {
        '@type': 'Person',
        name: siteName,
        jobTitle: t('role'),
        url: siteUrl,
        image: siteUrl + photo,
        sameAs: Object.values(socials).map(({ href }) => href),
        worksFor: { '@type': 'Organization', name: currently.company },
        alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      },
    ],
  };
  const jsonLdHtml = {
    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  };

  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml} />
      <Hero />
    </PageTransition>
  );
}

import { getTranslations } from 'next-intl/server';
import { PageTransition } from '@/components/layouts/page-transition';
import { About } from '@/features/about/components/about';
import { pageMetadata } from '@/site';

export const generateMetadata = async () => {
  const t = await getTranslations();
  return pageMetadata({
    href: '/about',
    title: t('Nav.about'),
    description: t('About.intro1'),
  });
};

export default function AboutPage() {
  return (
    <PageTransition>
      <About />
    </PageTransition>
  );
}

import { useTranslations } from 'next-intl';
import { PageTransition } from '@/components/layouts/page-transition';
import { ProjectDeck } from '@/features/projects/components/project-deck';

export default function ProjectsPage() {
  const t = useTranslations('Projects');

  return (
    <PageTransition>
      <section className="mx-auto w-full max-w-384 px-5 pt-10 pb-16 sm:px-8 sm:pt-14 lg:px-[3vw]">
        <header className="motion-safe:animate-rise">
          <h1 className="font-display text-[clamp(44px,4.4vw,64px)] leading-[0.95] font-extrabold tracking-tight">
            {t('title')}
          </h1>
          <p className="mt-3.5 text-lg text-muted">{t('intro')}</p>
        </header>
        <div className="mt-10 motion-safe:animate-rise motion-safe:[animation-delay:100ms]">
          <ProjectDeck titleAs="h2" />
        </div>
      </section>
    </PageTransition>
  );
}

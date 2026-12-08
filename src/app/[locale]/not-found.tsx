import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { PageTransition } from '@/components/layouts/page-transition';
import { BrowserWindow } from '@/components/ui/browser-window';
import {
  LinkButton,
  linkClasses,
  linkLabelClasses,
} from '@/components/ui/link-button';
import { RequestedPath } from '@/components/ui/requested-path';
import { Link } from '@/i18n/navigation';

export const generateMetadata = async () => {
  const t = await getTranslations('NotFound');
  return { title: t('metaTitle') };
};

export default function NotFound() {
  const t = useTranslations();

  return (
    <PageTransition>
      <section className="grid flex-1 place-items-center px-5 py-10 sm:px-8">
        <BrowserWindow
          url={<RequestedPath />}
          className="w-full max-w-160 motion-safe:animate-rise"
        >
          <div className="px-7 py-10 sm:px-12 sm:py-14">
            <h1 className="font-display text-[clamp(44px,4.4vw,64px)] leading-[0.95] font-extrabold tracking-tight text-balance">
              {t('NotFound.title')}
            </h1>
            <p className="mt-4 text-lg text-pretty text-muted">
              {t('NotFound.text')}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <LinkButton href="/">{t('NotFound.cta')}</LinkButton>
              <Link
                href="/projects"
                transitionTypes={['nav-forward']}
                className={`${linkClasses} text-lg`}
              >
                <span className={linkLabelClasses}>{t('Nav.projects')}</span>
              </Link>
            </div>
          </div>
        </BrowserWindow>
      </section>
    </PageTransition>
  );
}

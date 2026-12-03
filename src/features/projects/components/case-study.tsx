import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ViewTransition } from 'react';
import { BrowserWindow } from '@/components/ui/browser-window';
import { ExternalLink } from '@/components/ui/external-link';
import { linkClasses, linkLabelClasses } from '@/components/ui/link-button';
import { Tags } from '@/components/ui/tags';
import { Link } from '@/i18n/navigation';
import {
  displayUrl,
  type Project,
  screenshots,
  screenshotSizes,
} from '../projects';

const SECTIONS = [
  ['overviewTitle', 'description'],
  ['challengeTitle', 'challenge'],
  ['solutionTitle', 'solution'],
] as const;

const frameClasses =
  'w-full max-w-200 justify-self-center lg:max-w-[clamp(30rem,calc((100svh-23rem)*16/11),50rem)]';

export const CaseStudy = ({ project }: { project: Project }) => {
  const t = useTranslations('Projects');
  const { id, year, tags, url, app } = project;
  const demoLink = url && (
    <ExternalLink href={url} button className="mt-9">
      {t('demo')}
    </ExternalLink>
  );
  const address = url && (
    <ExternalLink href={url}>{displayUrl(url)}</ExternalLink>
  );
  const alt = t('screenshotAlt', { title: t(`items.${id}.title`) });
  const shot = (fit: string) => {
    return screenshots(project).map(({ src, theme, loading }) => {
      return (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          sizes={screenshotSizes}
          loading={loading}
          fetchPriority="high"
          className={`${fit} ${theme}`}
        />
      );
    });
  };
  const frame = app ? (
    <div className={`relative aspect-16/11 ${frameClasses}`}>
      {shot('object-contain')}
    </div>
  ) : (
    <BrowserWindow
      url={address}
      title={t(`items.${id}.title`)}
      className={frameClasses}
    >
      <div className="relative aspect-16/11 bg-fg/6">
        {shot('object-cover object-top')}
      </div>
    </BrowserWindow>
  );

  return (
    <article className="mx-auto w-full max-w-384 px-5 py-6 sm:px-8 sm:py-10 lg:px-[3vw]">
      <Link
        href="/projects"
        transitionTypes={['nav-back']}
        className={`${linkClasses} text-sm text-muted transition-colors hover:text-fg`}
      >
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="relative right-0 size-3.5 shrink-0 transition-[right] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/link:right-1 group-focus-visible/link:right-1 motion-reduce:transition-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 3 5 8l5 5" />
        </svg>
        <span className={linkLabelClasses}>{t('back')}</span>
      </Link>
      <header className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[4vw]">
        <div className="motion-safe:animate-rise">
          <h1 className="font-display text-[clamp(44px,4.6vw,72px)] leading-[0.95] font-extrabold tracking-tight">
            {t(`items.${id}.title`)}
          </h1>
          <p className="mt-3 text-xl text-muted">{t(`items.${id}.subtitle`)}</p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
            <div>
              <dt className="text-[13px] text-muted">{t('role')}</dt>
              <dd className="mt-1 font-medium">{t(`items.${id}.role`)}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">{t('year')}</dt>
              <dd className="mt-1 font-medium">{year}</dd>
            </div>
            <div className="basis-full">
              <dt className="text-[13px] text-muted">{t('builtWith')}</dt>
              <dd className="mt-2">
                <Tags tags={tags} />
              </dd>
            </div>
          </dl>
          {demoLink}
        </div>
        <ViewTransition
          name={`project-${id}`}
          share={{
            'nav-forward': 'morph',
            'nav-back': 'morph',
            default: 'none',
          }}
          default="none"
        >
          {frame}
        </ViewTransition>
      </header>
      <div className="mt-16 border-t border-fg/15 motion-safe:animate-rise motion-safe:[animation-delay:100ms]">
        {SECTIONS.map(([heading, body]) => {
          return (
            <section
              key={body}
              className="grid gap-3 border-b border-fg/15 py-10 last:border-b-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-[5vw]"
            >
              <h2 className="font-display text-3xl leading-[0.95] font-extrabold tracking-tight sm:text-4xl">
                {t(heading)}
              </h2>
              <p className="max-w-prose text-lg leading-relaxed text-fg/80">
                {t(`items.${id}.${body}`)}
              </p>
            </section>
          );
        })}
      </div>
    </article>
  );
};

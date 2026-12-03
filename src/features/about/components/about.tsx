import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ExternalLink } from '@/components/ui/external-link';
import { LinkButton } from '@/components/ui/link-button';
import { StrokeIcon } from '@/components/ui/stroke-icon';
import { clearance, currently, education, photo, socials } from '../about';
import { currentMonth } from '../current-month';
import { CareerTimeline } from './career-timeline';
import { Hobbies } from './hobbies';
import { Toolkit } from './toolkit';

const { href, label, icon } = socials.github;

const h2Classes =
  'font-display text-[clamp(34px,3.2vw,44px)] leading-none font-extrabold tracking-tight';

const Timeline = async () => {
  const now = await currentMonth();
  return <CareerTimeline now={now} />;
};

export const About = () => {
  const t = useTranslations('About');
  const name = t('name');
  const { company } = currently;
  const { degree, school } = education;

  const actions = (
    <>
      <LinkButton href="/contact">{t('cta')}</LinkButton>
      <ExternalLink href={href} icon={<StrokeIcon strokes={icon} />}>
        {label}
      </ExternalLink>
    </>
  );

  return (
    <div className="mx-auto w-full max-w-384 px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:px-[3vw]">
      <div className="grid gap-10 motion-safe:animate-rise lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw]">
        <div>
          <h1 className="font-display text-[clamp(44px,4.4vw,64px)] leading-[0.95] font-extrabold tracking-tight">
            {t('title')}
          </h1>
          <div className="mt-9 flex items-center gap-5">
            <Image
              src={photo}
              alt=""
              width={96}
              height={96}
              preload
              className="size-24 rounded-full bg-accent object-cover"
            />
            <div>
              <p className="text-[26px] leading-tight font-semibold">{name}</p>
              <p className="text-lg text-muted">{t('role')}</p>
            </div>
          </div>
          <dl className="mt-8 grid gap-4">
            <div>
              <dt className="text-[13px] text-muted">{t('currently')}</dt>
              <dd className="mt-0.5 text-lg font-medium">
                {company} · {t('location')}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">{t('education')}</dt>
              <dd className="mt-0.5 text-lg font-medium text-pretty">
                {degree}
              </dd>
              <dd className="text-lg text-muted">{school}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">{t('clearance')}</dt>
              <dd className="mt-0.5 text-lg font-medium">{clearance}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {actions}
          </div>
        </div>
        <div className="lg:pt-3">
          <p className="max-w-[48ch] text-[clamp(19px,1.6vw,23px)] leading-normal">
            {t('intro1')}
          </p>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-fg/80">
            <p>{t('intro2')}</p>
            <p>{t('intro3')}</p>
            <p>{t('intro4')}</p>
          </div>
        </div>
      </div>

      <section className="mt-24 sm:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 className={h2Classes}>{t('experienceTitle')}</h2>
          <p className="flex gap-5 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="size-3.5 rounded bg-fg/5 ring-1 ring-fg/30 ring-inset"
              />
              {t('productAndWeb')}
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="size-3.5 rounded bg-accent/15 ring-1 ring-heading ring-inset dark:bg-accent/10 dark:ring-heading/50"
              />
              {t('engineering')}
            </span>
          </p>
        </div>
        <Timeline />
      </section>

      <section className="mt-24 sm:mt-28">
        <Toolkit heading={<h2 className={h2Classes}>{t('toolkitTitle')}</h2>} />
      </section>

      <section className="mt-24 grid gap-5 sm:mt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw]">
        <h2 className={h2Classes}>{t('sideTitle')}</h2>
        <div>
          <Hobbies />
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            {actions}
          </div>
        </div>
      </section>
    </div>
  );
};

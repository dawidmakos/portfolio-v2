import { useTranslations } from 'next-intl';
import { LinkButton } from '@/components/ui/link-button';
import { EnhanceTitle, PauseTitle } from './enhance-title';
import { PixelReveal } from './pixel-reveal';

const enter =
  'transition-[opacity,translate] duration-800 ease-[cubic-bezier(.22,1,.36,1)] in-data-[intro=off]:transition-none [opacity:var(--hero-o,1)] [translate:0_var(--hero-y,0)]';

export const Hero = () => {
  const t = useTranslations('Home');
  const tagline = t.rich('tagline', {
    lead: (chunks) => {
      return (
        <span className={`inline-block whitespace-nowrap ${enter} delay-150`}>
          {chunks}
        </span>
      );
    },
    px: (chunks) => <PixelReveal>{chunks}</PixelReveal>,
  });

  return (
    <section className="mx-auto grid min-h-full w-full max-w-384 grid-cols-1 content-center px-5 pt-6 pb-8 text-center sm:px-8 lg:px-[3vw]">
      <EnhanceTitle text={t('title')} />
      <div className="mt-[clamp(0px,(100svh-400px)*0.32,5rem)] flex flex-wrap items-center justify-center gap-x-8 gap-y-5 [--hero-wait:9999s] peer-data-booted:[--hero-o:1] peer-data-booted:[--hero-wait:2050ms] peer-data-booted:[--hero-y:0px] motion-safe:[@media(scripting:enabled)]:not-in-data-[intro=off]:[--hero-o:0] motion-safe:[@media(scripting:enabled)]:not-in-data-[intro=off]:[--hero-y:16px]">
        <p className="max-w-[22ch] text-[clamp(22px,2vw,32px)] leading-tight font-medium text-balance sm:max-w-none">
          {tagline}
        </p>
        <div
          className={`${enter} delay-(--hero-wait) has-focus-visible:transition-none has-focus-visible:[--hero-o:1] has-focus-visible:[--hero-y:0px]`}
        >
          <LinkButton href="/projects">{t('cta')}</LinkButton>
        </div>
      </div>
      <PauseTitle label={t('pause')} />
    </section>
  );
};

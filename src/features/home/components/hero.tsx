import { useTranslations } from 'next-intl';
import { LinkButton } from '@/components/ui/link-button';
import { EnhanceTitle, PauseTitle } from './enhance-title';

export const Hero = () => {
  const t = useTranslations('Home');

  return (
    <section className="mx-auto grid w-full max-w-384 flex-1 grid-cols-1 content-evenly px-5 pt-6 pb-8 text-center sm:px-8 lg:px-[3vw]">
      <EnhanceTitle text={t('title')} />
      <div className="peer-data-booted:[--hero-o:1] peer-data-booted:[--hero-y:0px] motion-safe:[@media(scripting:enabled)]:not-in-data-[intro=off]:[--hero-o:0] motion-safe:[@media(scripting:enabled)]:not-in-data-[intro=off]:[--hero-y:16px]">
        <div className="[translate:0_var(--hero-y,0)] opacity-(--hero-o,1) transition-[opacity,translate] delay-150 duration-800 ease-[cubic-bezier(.22,1,.36,1)] in-data-[intro=off]:transition-none has-focus-visible:transition-none has-focus-visible:[--hero-o:1] has-focus-visible:[--hero-y:0px]">
          <LinkButton href="/projects">{t('cta')}</LinkButton>
        </div>
      </div>
      <PauseTitle label={t('pause')} />
    </section>
  );
};

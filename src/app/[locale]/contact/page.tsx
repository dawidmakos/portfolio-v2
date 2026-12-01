import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { PageTransition } from '@/components/layouts/page-transition';
import { ExternalLink } from '@/components/ui/external-link';
import { linkClasses, linkLabelClasses } from '@/components/ui/link-button';
import { StrokeIcon } from '@/components/ui/stroke-icon';
import { socials } from '@/features/about/about';
import { ContactForm } from '@/features/contact/components/contact-form';
import { pageMetadata } from '@/site';

export const generateMetadata = async () => {
  const t = await getTranslations('Contact');
  return pageMetadata({
    href: '/contact',
    title: t('title'),
    description: t('intro'),
  });
};

const email = 'makosdawid@gmail.com';
const mailto = `mailto:${email}`;
const mailIcon = [
  'M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10',
  'M3 7l9 6l9 -6',
];

const { github, linkedin, instagram } = socials;
const links = [github, linkedin, instagram];

export default function ContactPage() {
  const t = useTranslations('Contact');

  return (
    <PageTransition>
      <section className="mx-auto grid min-h-full w-full max-w-384 content-center items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw] lg:px-[3vw]">
        <div className="motion-safe:animate-rise">
          <h1 className="font-display text-[clamp(44px,4.4vw,64px)] leading-[0.95] font-extrabold tracking-tight">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-[24ch] text-[clamp(21px,1.9vw,26px)] leading-snug">
            {t('intro')}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={mailto} className={linkClasses}>
              <StrokeIcon strokes={mailIcon} />
              <span className={linkLabelClasses}>{email}</span>
            </a>
            <div className="flex flex-wrap items-center gap-4 sm:gap-x-6">
              {links.map(({ href, label, icon }) => {
                return (
                  <ExternalLink
                    key={href}
                    href={href}
                    icon={<StrokeIcon strokes={icon} />}
                  >
                    {label}
                  </ExternalLink>
                );
              })}
            </div>
          </div>
        </div>
        <div className="motion-safe:animate-rise motion-safe:[animation-delay:100ms]">
          <ContactForm />
        </div>
      </section>
    </PageTransition>
  );
}

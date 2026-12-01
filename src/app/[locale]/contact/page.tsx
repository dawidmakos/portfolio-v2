import { useTranslations } from 'next-intl';
import { PageTransition } from '@/components/layouts/page-transition';
import { ContactForm } from '@/features/contact/components/contact-form';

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
        </div>
        <div className="motion-safe:animate-rise motion-safe:[animation-delay:100ms]">
          <ContactForm />
        </div>
      </section>
    </PageTransition>
  );
}

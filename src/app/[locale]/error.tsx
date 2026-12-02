'use client';

import { useTranslations } from 'next-intl';
import { BrowserWindow } from '@/components/ui/browser-window';
import {
  buttonClasses,
  linkClasses,
  linkLabelClasses,
} from '@/components/ui/link-button';
import { RequestedPath } from '@/components/ui/requested-path';
import { Link } from '@/i18n/navigation';

export default function ErrorPage({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useTranslations();

  return (
    <section className="grid min-h-full place-items-center px-5 py-10 sm:px-8">
      <BrowserWindow url={<RequestedPath />} className="w-full max-w-160">
        <div className="px-7 py-10 sm:px-12 sm:py-14">
          <h1 className="font-display text-[clamp(44px,4.4vw,64px)] leading-[0.95] font-extrabold tracking-tight text-balance">
            {t('Error.title')}
          </h1>
          <p className="mt-4 text-lg text-pretty text-muted">
            {t('Error.text')}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <button type="button" onClick={retry} className={buttonClasses}>
              {t('Error.retry')}
            </button>
            <Link href="/" className={`${linkClasses} text-lg`}>
              <span className={linkLabelClasses}>{t('NotFound.cta')}</span>
            </Link>
          </div>
        </div>
      </BrowserWindow>
    </section>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import type { MouseEvent } from 'react';

export const SkipLink = () => {
  const t = useTranslations('Nav');
  const onClick = (e: MouseEvent) => {
    e.preventDefault();
    document.getElementById('main')?.focus();
  };

  return (
    <a
      href="#main"
      onClick={onClick}
      className="pointer-events-none absolute top-2 left-3 z-50 rounded-full bg-cta px-5 py-2.5 text-base font-semibold whitespace-nowrap text-bg opacity-0 focus:pointer-events-auto focus:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta sm:top-3 sm:left-5 lg:top-4 lg:left-7"
    >
      {t('skip')}
    </a>
  );
};

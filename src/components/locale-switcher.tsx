'use client';

import { Menu } from '@base-ui/react/menu';
import { type Locale, useLocale, useTranslations } from 'next-intl';
import { useId } from 'react';
import { getPathname, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

const NAMES: Record<Locale, string> = { en: 'English', pl: 'Polski' };

const Flag = ({ locale }: { locale: Locale }) => {
  const clipId = useId();

  if (locale === 'pl') {
    return (
      <svg
        viewBox="0 0 16 10"
        className="h-3 w-[1.2rem] rounded-xs ring-1 ring-fg/15"
        aria-hidden
      >
        <rect width="16" height="5" fill="#fff" />
        <rect y="5" width="16" height="5" fill="#dc143c" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 30" className="h-3 w-[1.2rem] rounded-xs" aria-hidden>
      <clipPath id={clipId}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path
        d="M0 0l60 30m0-30L0 30"
        clipPath={`url(#${clipId})`}
        stroke="#c8102e"
        strokeWidth="4"
      />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
};

export const LocaleSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('Header');

  const code = locale.toUpperCase();
  const localeHref = (l: Locale) => getPathname({ href: pathname, locale: l });
  const ariaCurrent = (l: Locale) => (l === locale ? 'true' : undefined);

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={t('language', { code, current: NAMES[locale] })}
        className="relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors before:absolute before:inset-x-0 before:-inset-y-1.5 hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-cta data-popup-open:bg-fg/10 lg:px-3 lg:py-2 lg:text-base"
      >
        {code}
        <Flag locale={locale} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="end">
          <Menu.Popup className="min-w-36 origin-(--transform-origin) rounded-xl border border-fg/10 bg-bg p-1 text-fg shadow-xl transition-[transform,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            {routing.locales.map((l) => {
              return (
                <Menu.LinkItem
                  key={l}
                  href={localeHref(l)}
                  hrefLang={l}
                  lang={l}
                  aria-current={ariaCurrent(l)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cta aria-[current]:font-semibold data-highlighted:bg-fg/10"
                >
                  <Flag locale={l} />
                  {NAMES[l]}
                </Menu.LinkItem>
              );
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
};

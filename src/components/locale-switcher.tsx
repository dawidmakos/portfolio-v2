'use client';

import { Menu } from '@base-ui/react/menu';
import { type Locale, useLocale, useTranslations } from 'next-intl';
import { getPathname, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

const NAMES: Record<Locale, string> = { en: 'English', pl: 'Polski' };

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
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="center">
          <Menu.Popup className="min-w-36 origin-(--transform-origin) rounded-xl border border-fg/10 bg-bg p-1 text-fg shadow-xl transition-[transform,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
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

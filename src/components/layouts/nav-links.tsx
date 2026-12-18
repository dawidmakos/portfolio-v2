'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

export const NAV_ITEMS = [
  { href: '/', label: 'home' },
  { href: '/projects', label: 'projects' },
  { href: '/about', label: 'about' },
  { href: '/contact', label: 'contact' },
] as const;

export const useNav = () => {
  const pathname = usePathname();
  const current = NAV_ITEMS.findIndex(({ href }) => {
    return (
      href === pathname || (href !== '/' && pathname.startsWith(`${href}/`))
    );
  });

  const transitionTypes = (href: string) => {
    return href === pathname ? undefined : ['nav'];
  };
  const ariaCurrent = (href: string, i: number) => {
    if (href === pathname) return 'page';
    return i === current ? 'true' : undefined;
  };

  return { pathname, current, transitionTypes, ariaCurrent };
};

export const NavLinks = () => {
  const t = useTranslations('Nav');
  const { current, transitionTypes, ariaCurrent } = useNav();

  const underlineClasses = (i: number) => {
    return i === current
      ? 'left-0 w-full'
      : 'right-0 w-0 group-hover:right-auto group-hover:left-0 group-hover:w-full';
  };

  return (
    <ul className="flex items-center gap-6 lg:gap-8">
      {NAV_ITEMS.map(({ href, label }, i) => {
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={ariaCurrent(href, i)}
              transitionTypes={transitionTypes(href)}
              className="group relative block py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta sm:text-[15px] lg:text-lg forced-colors:aria-[current]:underline"
            >
              {t(label)}
              <span
                aria-hidden
                className={`absolute bottom-0 h-0.5 bg-current transition-[width] duration-500 ease-out-expo motion-reduce:transition-none ${underlineClasses(i)}`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

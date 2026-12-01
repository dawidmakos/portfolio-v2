import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from '../locale-switcher';
import { ThemeToggle } from '../theme-toggle';
import { Logo } from './logo';
import { NavLinks } from './nav-links';

export const Header = () => {
  const t = useTranslations();

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className="relative grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-y-1 px-4 pt-2 pb-1 sm:grid-cols-[1fr_auto_1fr] sm:gap-y-2 sm:px-6 sm:pt-3 sm:pb-2 lg:px-8 lg:pt-4"
    >
      <div className="col-start-1 row-start-1 justify-self-start">
        <Logo />
      </div>
      <nav
        aria-label={t('Nav.label')}
        className="col-span-2 row-start-2 justify-self-center sm:col-span-1 sm:col-start-2 sm:row-start-1"
      >
        <NavLinks />
      </nav>
      <div className="col-start-2 row-start-1 flex items-center gap-3 justify-self-end sm:col-start-3 lg:gap-4">
        <LocaleSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
};

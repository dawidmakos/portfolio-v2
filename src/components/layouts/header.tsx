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
      className="fixed inset-x-0 top-0 z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center bg-bg px-4 py-2 sm:grid-cols-[1fr_auto_1fr] sm:px-6 sm:pt-3 sm:pb-2 lg:px-8 lg:pt-4"
    >
      <div className="justify-self-start">
        <Logo />
      </div>
      <nav
        aria-label={t('Nav.label')}
        className="hidden justify-self-center sm:block"
      >
        <NavLinks />
      </nav>
      <div className="flex items-center gap-3 justify-self-end lg:gap-4">
        <LocaleSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
};

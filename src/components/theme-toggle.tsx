'use client';

import { Switch } from '@base-ui/react/switch';
import { useTranslations } from 'next-intl';
import { useRef, useSyncExternalStore } from 'react';

const root = () => document.documentElement;
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
};
const isDark = () => root().classList.contains('dark');

const setTheme = (dark: boolean) => {
  root().classList.toggle('dark', dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {}
};

const switchTheme = (dark: boolean, from: HTMLElement | null) => {
  if (
    !document.startViewTransition ||
    !from ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return setTheme(dark);
  const { left, top, width, height } = from.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  root().classList.add('theme-vt');
  const transition = document.startViewTransition(() => setTheme(dark));
  transition.ready.then(() => {
    root().animate(
      {
        clipPath: [
          `circle(0 at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 650,
        easing: 'cubic-bezier(.65,0,.35,1)',
        pseudoElement: '::view-transition-new(root)',
      },
    );
  });
  transition.finished.finally(() => root().classList.remove('theme-vt'));
};

export const ThemeToggle = () => {
  const t = useTranslations('Header');
  const toggle = useRef<HTMLButtonElement>(null);
  const dark = useSyncExternalStore(subscribe, isDark, () => true);
  const onCheckedChange = (next: boolean) => switchTheme(next, toggle.current);

  return (
    <Switch.Root
      ref={toggle}
      checked={dark}
      onCheckedChange={onCheckedChange}
      aria-label={t('darkMode')}
      className="group relative flex h-8 w-14 shrink-0 items-center rounded-full border-2 border-heading p-0.5 transition-colors duration-300 before:absolute before:inset-x-0 before:-inset-y-2 hover:bg-accent/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta lg:h-9 lg:w-16"
    >
      <Switch.Thumb className="grid size-6 place-items-center rounded-full bg-heading text-bg transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none lg:size-7 dark:translate-x-6 dark:group-hover:translate-x-5 lg:dark:translate-x-7 lg:dark:group-hover:translate-x-6">
        <svg
          viewBox="0 0 24 24"
          className="size-4 lg:size-5 dark:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="hidden size-4 lg:size-5 dark:block"
          fill="currentColor"
          aria-hidden
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      </Switch.Thumb>
    </Switch.Root>
  );
};

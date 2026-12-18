import { Link } from '@/i18n/navigation';

export const nudgeClasses =
  'transition-transform duration-500 ease-out-expo motion-reduce:transition-none';

export const buttonClasses =
  'group/link inline-flex h-14 items-center justify-center gap-3 rounded-full bg-cta px-7 text-lg font-semibold text-bg transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta forced-colors:border';

export const linkClasses =
  'group/link inline-flex items-center gap-1.5 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta';

export const linkLabelClasses =
  'relative before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-current/35 after:absolute after:right-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-cta after:transition-[width] after:duration-500 after:ease-out-expo group-hover/link:after:right-auto group-hover/link:after:left-0 group-hover/link:after:w-full group-focus-visible/link:after:right-auto group-focus-visible/link:after:left-0 group-focus-visible/link:after:w-full motion-reduce:after:transition-none forced-colors:underline';

export const titleClasses =
  'font-display text-[clamp(44px,4.4vw,64px)] leading-[0.95] font-extrabold tracking-tight';

export const Arrow = () => {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`size-5 shrink-0 ${nudgeClasses} group-hover/link:translate-x-1.5 group-focus-visible/link:translate-x-1.5`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
};

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  prefetch?: boolean;
};

export const LinkButton = ({ href, children, prefetch }: LinkButtonProps) => {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      transitionTypes={['nav']}
      className={buttonClasses}
    >
      {children}
      <Arrow />
    </Link>
  );
};

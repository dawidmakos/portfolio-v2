import { useTranslations } from 'next-intl';
import {
  buttonClasses,
  linkClasses,
  linkLabelClasses,
  nudgeClasses,
} from './link-button';

type ExternalLinkProps = {
  href: string;
  button?: boolean;
  className?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
};

export const ExternalLink = ({
  href,
  button,
  className = '',
  icon,
  children,
}: ExternalLinkProps) => {
  const t = useTranslations('Common');
  const variantClasses = button ? buttonClasses : linkClasses;
  const labelClasses = button ? undefined : linkLabelClasses;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${variantClasses} ${className}`}
    >
      {icon}
      <span className={labelClasses}>{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-[0.875em] shrink-0 overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 9v3.5a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 2 12.5v-8A1.5 1.5 0 0 1 3.5 3H7" />
        <path
          d="M10 2h4v4M14 2 7 9"
          className={`${nudgeClasses} group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5`}
        />
      </svg>
      <span className="sr-only"> ({t('newTab')})</span>
    </a>
  );
};

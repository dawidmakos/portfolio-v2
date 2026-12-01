'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

const PIXELS = [
  [0, 4],
  [0, 5],
  [1, 4],
  [1, 5],
  [2, 4],
  [2, 5],
  [3, 4],
  [3, 5],
  [4, 4],
  [4, 5],
  [5, 4],
  [5, 5],
  [6, 4],
  [6, 5],
  [6, 3],
  [6, 2],
  [6, 1],
  [5, 1],
  [5, 0],
  [4, 1],
  [4, 0],
  [3, 1],
  [3, 0],
  [2, 1],
  [2, 2],
  [2, 3],
];
const STEP = 24;
const PLAY_MS = PIXELS.length * STEP + 550;
const RECTS = PIXELS.map(([row, col], i) => {
  return {
    x: col * 4 + 0.25,
    y: row * 4 + 0.25,
    style: { animationDelay: `${i * STEP}ms` },
  };
});

export const play = (el: HTMLElement | null) => {
  if (!el || el.dataset.play !== undefined) return;
  el.dataset.play = '';
  setTimeout(() => delete el.dataset.play, PLAY_MS);
};

export const playTarget = ({
  currentTarget,
}: {
  currentTarget: HTMLElement;
}) => {
  play(currentTarget);
};

export const PixelMark = ({ className }: { className: string }) => {
  return (
    <svg
      viewBox="0 0 24 28"
      aria-hidden
      className={`w-auto shrink-0 overflow-visible fill-logo ${className}`}
    >
      {RECTS.map(({ x, y, style }, i) => {
        return (
          <rect
            key={i}
            className="logo-pixel origin-center transform-fill"
            style={style}
            x={x}
            y={y}
            width={3.5}
            height={3.5}
            rx={0.6}
          />
        );
      })}
    </svg>
  );
};

export const Logo = () => {
  const t = useTranslations('Header');
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const id = setInterval(() => play(ref.current), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <Link
      ref={ref}
      href="/"
      aria-label={t('homeLink')}
      transitionTypes={['nav-back']}
      onPointerEnter={playTarget}
      onFocus={playTarget}
      className="flex items-center gap-[0.32em] rounded-md text-2xl leading-none font-semibold tracking-[-0.015em] text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta sm:text-[1.75rem]"
    >
      <PixelMark className="h-[1.15em]" />
      damyco
    </Link>
  );
};

'use client';

import { useTranslations } from 'next-intl';
import {
  type CSSProperties,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  useRef,
  useState,
} from 'react';
import { mailIcon } from '@/components/ui/stroke-icon';
import { Link, useRouter } from '@/i18n/navigation';
import { NAV_ITEMS, useNav } from './nav-links';
import { dragTarget } from './tab-drag';

type Label = (typeof NAV_ITEMS)[number]['label'];
type Part = { d: string[]; keyframes?: Keyframe[] };

const DRAW_MS = 700;
const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';
const BACK_OUT = 'cubic-bezier(.34,1.56,.64,1)';

const draw = (
  [dashFrom, dashTo]: [string, string],
  [offsetFrom, offsetTo]: [number, number],
  from: number,
  to: number,
): Keyframe[] => {
  const start = { strokeDasharray: dashFrom, strokeDashoffset: offsetFrom };
  const end = { strokeDasharray: dashTo, strokeDashoffset: offsetTo };
  return [
    { offset: 0, ...start },
    { offset: from, ...start, easing: EASE_OUT },
    { offset: to, ...end },
    { offset: 1, ...end },
  ];
};
const trace = (from: number, to: number) => {
  return draw(['1 1', '1 1'], [1, 0], from, to);
};
const outward = (from: number, to: number) => {
  return draw(['0 1', '1 1'], [-0.5, 0], from, to);
};
const inward = (from: number, to: number) => {
  return draw(['0 1', '0.5 0'], [0, 0], from, to);
};
const pop = (from: number): Keyframe[] => {
  return [
    { offset: 0, scale: 0 },
    { offset: from, scale: 0, easing: BACK_OUT },
    { offset: Math.min(from + 0.35, 1), scale: 1 },
    { offset: 1, scale: 1 },
  ];
};

const [envelope, flap] = mailIcon;

const ICONS: Record<Label, Part[]> = {
  home: [
    { d: ['M5 12l-2 0l9 -9l9 9l-2 0'], keyframes: outward(0, 0.6) },
    { d: ['M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7'] },
    {
      d: ['M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6'],
      keyframes: inward(0.3, 1),
    },
  ],
  projects: [
    {
      d: [
        'M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z',
      ],
      keyframes: trace(0, 0.65),
    },
    { d: ['M6 8h.01'], keyframes: pop(0.45) },
    { d: ['M9 8h.01'], keyframes: pop(0.58) },
  ],
  about: [
    { d: ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0'], keyframes: trace(0, 0.6) },
    {
      d: ['M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2'],
      keyframes: outward(0.3, 1),
    },
  ],
  contact: [
    { d: [envelope], keyframes: trace(0, 0.55) },
    { d: [flap], keyframes: inward(0.35, 1) },
  ],
};

const PILL_HALF = 28;
const SLOP = 6;
const TICK_MS = 8;

const centre = (i: number) => i * 25 + 12.5;
const pillStyle = (i: number) => {
  return { translate: `calc(${centre(i)}cqw - ${PILL_HALF}px)` };
};
const stripStyle = (i: number) => {
  return { translate: `calc(${PILL_HALF}px - ${centre(i)}cqw)` };
};
const partStyle = {
  transformBox: 'fill-box',
  transformOrigin: 'center',
} as CSSProperties;
const reducedMotion = () => {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const TabIcon = ({ label }: { label: Label }) => {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5.5 overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[label].map(({ d }) => {
        return (
          <g key={d[0]} style={partStyle}>
            {d.map((path) => (
              <path key={path} d={path} pathLength={1} />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

const iconBoxClasses = 'grid h-8 w-14 place-items-center';
const glideClasses =
  'will-change-transform transition-[translate,scale,box-shadow] duration-500 ease-(--ease-spring) in-data-drag:duration-100 in-data-drag:ease-out motion-reduce:transition-none';

export const TabBar = () => {
  const t = useTranslations('Nav');
  const router = useRouter();
  const { pathname, current, transitionTypes } = useNav();
  const bar = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const pointer = useRef<number | null>(null);
  const [picked, setPicked] = useState<number>();
  const [pressed, setPressed] = useState<number>();
  const [route, setRoute] = useState(pathname);
  if (pathname !== route) {
    setRoute(pathname);
    setPicked(undefined);
  }

  const shown = picked ?? current;
  const at = Math.max(shown, 0);

  const play = (i: number) => {
    if (reducedMotion()) return;
    const parts = ICONS[NAV_ITEMS[i].label];
    bar
      .current!.querySelectorAll(`[data-tab="${i}"] svg`)
      .forEach(({ children }) => {
        [...children].forEach((g, k) => {
          const { keyframes } = parts[k];
          if (keyframes) g.animate(keyframes, DRAW_MS);
        });
      });
  };

  const glideTo = (pillX: string, stripX: string) => {
    pill.current!.style.translate = pillX;
    strip.current!.style.translate = stripX;
  };

  const onPointerDown = ({
    button,
    pointerId,
    clientX: x0,
  }: ReactPointerEvent) => {
    if (button !== 0 || pointer.current !== null) return;
    const { left, width } = bar.current!.getBoundingClientRect();
    pointer.current = pointerId;
    dragged.current = false;
    let { over } = dragTarget(x0 - left, width);
    setPressed(over);

    const move = ({ pointerId: id, clientX }: PointerEvent) => {
      if (id !== pointerId) return;
      if (!dragged.current && Math.abs(clientX - x0) < SLOP) return;
      if (!dragged.current) {
        dragged.current = true;
        bar.current!.dataset.drag = '';
        setPressed(undefined);
      }
      const { centre, over: next } = dragTarget(clientX - left, width);
      glideTo(`${centre - PILL_HALF}px`, `${PILL_HALF - centre}px`);
      if (next === over) return;
      navigator.vibrate?.(TICK_MS);
      over = next;
      setPicked(next);
    };

    const end = ({ pointerId: id, type }: PointerEvent) => {
      if (id !== pointerId) return;
      pointer.current = null;
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', end);
      removeEventListener('pointercancel', end);
      setPressed(undefined);
      if (!dragged.current) return;
      delete bar.current!.dataset.drag;
      const to = type === 'pointercancel' ? Math.max(current, 0) : over;
      glideTo(pillStyle(to).translate, stripStyle(to).translate);
      if (type === 'pointercancel') return setPicked(undefined);
      setPicked(over);
      play(over);
      const { href } = NAV_ITEMS[over];
      if (href !== pathname)
        router.push(href, { transitionTypes: transitionTypes(href, over) });
    };

    addEventListener('pointermove', move);
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
  };

  const fromDrag = ({ detail }: MouseEvent) => dragged.current && detail > 0;
  const onClickCapture = (e: MouseEvent) => {
    if (fromDrag(e)) e.preventDefault();
  };
  const onTabClick = (i: number, href: string) => {
    return (e: MouseEvent) => {
      if (fromDrag(e)) return;
      setPicked(i);
      play(i);
      if (href !== pathname) return;
      e.preventDefault();
      document.querySelector('main')?.scrollTo({
        top: 0,
        behavior: reducedMotion() ? 'auto' : 'smooth',
      });
    };
  };

  const ariaCurrent = (href: string) => {
    return href === pathname ? 'page' : undefined;
  };
  const tabClasses = (i: number) => {
    return i === shown ? 'text-fg' : 'text-muted hover:text-fg';
  };
  const squishClasses = (i: number) => {
    return i === pressed
      ? 'scale-90 duration-100 ease-out'
      : 'duration-500 ease-(--ease-spring)';
  };
  const pillClasses = shown < 0 ? 'opacity-0' : '';

  return (
    <nav
      aria-label={t('label')}
      style={{ viewTransitionName: 'site-nav' }}
      className="shrink-0 border-t border-fg/10 bg-bg sm:hidden"
    >
      <div
        ref={bar}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        className="@container relative touch-none select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
      >
        <ul className="grid grid-cols-4">
          {NAV_ITEMS.map(({ href, label }, i) => {
            return (
              <li key={href}>
                <Link
                  href={href}
                  draggable={false}
                  aria-current={ariaCurrent(href)}
                  transitionTypes={transitionTypes(href, i)}
                  onClick={onTabClick(i, href)}
                  className={`flex h-16 flex-col items-center pt-2 text-xs font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cta forced-colors:aria-[current=page]:underline ${tabClasses(i)}`}
                >
                  <span
                    data-tab={i}
                    className={`flex origin-top flex-col items-center transition-transform motion-reduce:transition-none ${squishClasses(i)}`}
                  >
                    <span className={iconBoxClasses}>
                      <TabIcon label={label} />
                    </span>
                    <span className="mt-0.5">{t(label)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <span
          ref={pill}
          aria-hidden
          style={pillStyle(at)}
          className={`pointer-events-none absolute top-2 left-0 h-8 w-14 overflow-hidden rounded-full bg-accent in-data-drag:scale-110 in-data-drag:shadow-[0_18px_30px_-12px_rgb(2_6_23/0.3)] dark:in-data-drag:shadow-[0_18px_30px_-12px_rgb(0_0_0/0.6)] ${glideClasses} ${pillClasses}`}
        >
          <div
            ref={strip}
            style={stripStyle(at)}
            className={`absolute top-0 left-0 grid w-[100cqw] grid-cols-4 text-fg dark:text-bg ${glideClasses}`}
          >
            {NAV_ITEMS.map(({ href, label }, i) => {
              return (
                <div key={href} className="flex justify-center">
                  <span
                    data-tab={i}
                    className={`origin-top transition-transform motion-reduce:transition-none ${iconBoxClasses} ${squishClasses(i)}`}
                  >
                    <TabIcon label={label} />
                  </span>
                </div>
              );
            })}
          </div>
        </span>
      </div>
    </nav>
  );
};

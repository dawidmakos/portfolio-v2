'use client';

import { useTranslations } from 'next-intl';
import {
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

const icons = {
  lift: [
    'M2 12h1',
    'M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2',
    'M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1',
    'M9 12h6',
    'M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1',
    'M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2',
    'M22 12h-1',
  ],
  cook: [
    'M12 3c1.918 0 3.52 1.35 3.91 3.151a4 4 0 0 1 2.09 7.723l0 7.126h-12v-7.126a4 4 0 1 1 2.092 -7.723a4 4 0 0 1 3.908 -3.151',
    'M6.161 17.009l11.839 -.009',
  ],
  travel: [
    'M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3l4 7',
  ],
  cats: [
    'M20 3v10a8 8 0 1 1 -16 0v-10l3.432 3.432a7.963 7.963 0 0 1 4.568 -1.432c1.769 0 3.403 .574 4.728 1.546l3.272 -3.546',
    'M2 16h5l-4 4',
    'M22 16h-5l4 4',
    'M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    'M9 11v.01',
    'M15 11v.01',
  ],
  games: [
    'M12 5h3.5a5 5 0 0 1 0 10h-5.5l-4.015 4.227a2.3 2.3 0 0 1 -3.923 -2.035l1.634 -8.173a5 5 0 0 1 4.904 -4.019h3.4',
    'M14 15l4.07 4.284a2.3 2.3 0 0 0 3.925 -2.023l-1.6 -8.232',
    'M8 9v2',
    'M7 10h2',
    'M14 10h2',
  ],
  fungi: [
    'M20 11.1c0 -4.474 -3.582 -8.1 -8 -8.1s-8 3.626 -8 8.1a.9 .9 0 0 0 .9 .9h14.2a.9 .9 0 0 0 .9 -.9',
    'M10 12v7a2 2 0 1 0 4 0v-7',
  ],
};

type Hobby = keyof typeof icons;

const triggerOf = (target: EventTarget) => {
  return (target as Element).closest<HTMLElement>('[data-hobby]');
};

const Icon = ({ hobby, className }: { hobby: Hobby; className: string }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      {icons[hobby].map((d) => {
        return <path key={d} d={d} />;
      })}
    </svg>
  );
};

export const Hobbies = () => {
  const t = useTranslations('About');
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLElement | null>(null);
  const pointer = useRef<string | null>(null);
  const byKeyboard = useRef(false);
  const timer = useRef(0);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState<Hobby>('lift');

  const show = (hobby: Hobby, el: HTMLElement, delay = 0, keyboard = false) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      anchor.current = el;
      byKeyboard.current = keyboard;
      setShown(hobby);
      setOpen(true);
    }, delay);
  };
  const hide = (delay = 160) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), delay);
  };

  useLayoutEffect(() => {
    const box = wrap.current;
    const el = card.current;
    if (!open || !box || !el || !anchor.current) return;
    const { offsetWidth, offsetHeight } = el;
    const {
      left: boxLeft,
      top: boxTop,
      width: boxWidth,
    } = box.getBoundingClientRect();
    const { left, top, bottom, width } = anchor.current.getBoundingClientRect();
    const below = top - offsetHeight - 14 < 8;
    el.style.left = `${Math.max(0, Math.min(left - boxLeft + width / 2 - offsetWidth / 2, boxWidth - offsetWidth))}px`;
    el.style.top = `${below ? bottom - boxTop + 14 : top - boxTop - offsetHeight - 14}px`;
    el.style.transformOrigin = below ? '50% 0' : '50% 100%';
    el.toggleAttribute('data-below', below);
  }, [open, shown]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onTap = ({ target, pointerType }: globalThis.PointerEvent) => {
      if (pointerType !== 'mouse' && !triggerOf(target!)) setOpen(false);
    };
    addEventListener('keydown', onKey);
    addEventListener('pointerup', onTap);
    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('pointerup', onTap);
    };
  }, [open]);

  useLayoutEffect(() => {
    const pending = timer;
    return () => {
      clearTimeout(pending.current);
      setOpen(false);
    };
  }, []);

  const isOpen = (hobby: Hobby) => open && shown === hobby;
  const keyboardOpen = () => open && byKeyboard.current;

  const trigger = (hobby: Hobby) => {
    const HobbyTrigger = (chunks: ReactNode) => {
      return (
        <button
          type="button"
          data-hobby={hobby}
          aria-expanded={isOpen(hobby)}
          aria-controls={id}
          className="group rounded-sm whitespace-nowrap text-fg underline decoration-fg/35 decoration-dashed decoration-[1.5px] underline-offset-[7px] transition-[text-decoration-color] hover:decoration-accent hover:decoration-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta aria-expanded:decoration-accent aria-expanded:decoration-solid"
        >
          <Icon
            hobby={hobby}
            className="mr-[0.22em] inline size-[0.8em] stroke-[1.75] align-[-0.06em] text-muted transition-colors group-hover:text-accent group-aria-expanded:text-accent"
          />
          {chunks}
        </button>
      );
    };
    return HobbyTrigger;
  };

  const intro = t.rich('sideIntro', {
    lift: trigger('lift'),
    cook: trigger('cook'),
    travel: trigger('travel'),
    cats: trigger('cats'),
    games: trigger('games'),
    fungi: trigger('fungi'),
    nb: (chunks) => <span className="whitespace-nowrap">{chunks}</span>,
  });

  const onPointerDown = ({ target, pointerType }: PointerEvent) => {
    if (triggerOf(target)) pointer.current = pointerType;
  };
  const onPointerOver = ({ target, pointerType }: PointerEvent) => {
    const el = triggerOf(target);
    if (el && pointerType === 'mouse' && !keyboardOpen())
      show(el.dataset.hobby as Hobby, el, 60);
  };
  const onPointerOut = ({
    target,
    pointerType,
    relatedTarget,
  }: PointerEvent) => {
    const el = triggerOf(target);
    if (
      el &&
      pointerType === 'mouse' &&
      !keyboardOpen() &&
      !el.contains(relatedTarget as Node | null)
    )
      hide();
  };
  const onFocus = ({ target }: FocusEvent) => {
    const el = triggerOf(target);
    if (!el?.matches(':focus-visible')) return;
    pointer.current = null;
    show(el.dataset.hobby as Hobby, el, 0, true);
  };
  const onBlur = ({ target }: FocusEvent) => {
    const hovered = card.current?.matches(':hover');
    if (triggerOf(target) && (keyboardOpen() || !hovered)) hide();
  };
  const onClick = ({ target }: MouseEvent) => {
    const el = triggerOf(target);
    if (!el) return;
    const hobby = el.dataset.hobby as Hobby;
    const type = pointer.current;
    pointer.current = null;
    if (type !== 'mouse' && isOpen(hobby)) hide(0);
    else show(hobby, el, 0, !type);
  };
  const keepOpen = () => clearTimeout(timer.current);
  const onCardLeave = ({ pointerType }: PointerEvent) => {
    if (pointerType === 'mouse' && !keyboardOpen()) hide();
  };
  const cardClasses = open
    ? 'visible pointer-coarse:pointer-events-none'
    : 'pointer-events-none invisible translate-y-1.5 scale-95 opacity-0';

  return (
    <div ref={wrap} className="relative">
      <p
        onPointerDown={onPointerDown}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        onFocus={onFocus}
        onBlur={onBlur}
        onClick={onClick}
        className="max-w-[34ch] text-[clamp(22px,2vw,30px)] leading-[1.6] text-fg/85"
      >
        {intro}
      </p>
      <div
        ref={card}
        id={id}
        onPointerEnter={keepOpen}
        onPointerLeave={onCardLeave}
        className={`absolute top-0 left-0 z-10 grid w-75 max-w-full grid-cols-[auto_1fr] gap-3.5 rounded-xl border border-fg/10 bg-window p-4.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] transition-[opacity,scale,translate,visibility] duration-300 ease-[cubic-bezier(.16,1,.3,1)] before:absolute before:inset-x-0 before:top-full before:h-3.5 data-below:before:top-auto data-below:before:bottom-full motion-reduce:transition-none ${cardClasses}`}
      >
        <span className="grid size-11 place-items-center rounded-full border border-fg/13">
          <Icon hobby={shown} className="size-5.5 stroke-accent stroke-[1.5]" />
        </span>
        <span>
          <span className="block text-lg font-semibold">
            {t(`hobbies.${shown}.title`)}
          </span>
          <span className="mt-1 block text-[15px] leading-normal text-muted">
            {t(`hobbies.${shown}.text`)}
          </span>
        </span>
      </div>
    </div>
  );
};

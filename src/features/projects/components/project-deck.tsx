'use client';

import { Tabs } from '@base-ui/react/tabs';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  type CSSProperties,
  type MouseEvent,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  ViewTransition,
} from 'react';
import { BrowserWindow } from '@/components/ui/browser-window';
import { ExternalLink } from '@/components/ui/external-link';
import { LinkButton } from '@/components/ui/link-button';
import { Link } from '@/i18n/navigation';
import {
  displayUrl,
  type Project,
  projects,
  screenshots,
  screenshotSizes,
} from '../projects';
import { createCounter } from './deck-counter';

type Pose = { x: number; y: number; r: number; s: number; d: number };
const KEYS = ['x', 'y', 'r', 's', 'd'] as const;
const MORPH = { 'nav-forward': 'morph', 'nav-back': 'morph', default: 'none' };
const BACK = 2;
const THROW = 140;

const slot = (n: number): Pose => {
  const k = Math.min(n, BACK);
  return k === 0
    ? { x: 0, y: 0, r: 0, s: 1, d: 0 }
    : { x: 34 * k, y: -30 * k, r: 4 * k, s: 1 - 0.06 * k, d: 0.42 };
};
const toTransform = ({ x, y, r, s }: Pose) => {
  return `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;
};

const createDeck = (
  deck: HTMLElement,
  els: HTMLElement[],
  start: number[],
  onOrder: (order: number[]) => void,
  counter: ReturnType<typeof createCounter>,
) => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = els.map((el, i) => {
    return {
      el,
      i,
      s: slot(start.indexOf(i)),
      v: { x: 0, y: 0, r: 0, s: 0, d: 0 },
      t: slot(start.indexOf(i)),
      held: false,
    };
  });
  type Card = (typeof cards)[number];
  let order = start.map((i) => cards[i]);
  let raf = 0;
  let last = 0;
  let pending = false;
  let dragged = false;
  let pulled: Card | null = null;
  let drag: {
    c: Card;
    x0: number;
    y0: number;
    startX: number;
    startY: number;
    samples: [number, number][];
  } | null = null;

  const paint = ({ el, s }: Card) => {
    el.style.transform = toTransform(s);
    el.style.opacity = String(
      Math.max(0, 1 - Math.max(0, Math.abs(s.x) - 220) / 300),
    );
    (el.lastElementChild as HTMLElement).style.opacity = String(s.d);
  };

  const frame = (now: number) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    let moving = false;
    for (const c of cards) {
      for (const k of KEYS) {
        if (c.held && (k === 'x' || k === 'y' || k === 'r')) continue;
        c.v[k] += (260 * (c.t[k] - c.s[k]) - 24 * c.v[k]) * dt;
        c.s[k] += c.v[k] * dt;
        const eps = k === 's' || k === 'd' ? 0.0005 : 0.05;
        if (Math.abs(c.t[k] - c.s[k]) > eps || Math.abs(c.v[k]) > eps) {
          moving = true;
        } else {
          c.s[k] = c.t[k];
          c.v[k] = 0;
        }
      }
      paint(c);
    }
    if (pulled) counter.pull(Math.max(-1, Math.min(1, -pulled.s.x / THROW)));
    raf = moving || drag ? requestAnimationFrame(frame) : 0;
    if (!raf) pulled = null;
  };

  const kick = () => {
    if (still) {
      for (const c of cards) {
        if (!c.held) c.s = { ...c.t };
        paint(c);
      }
    } else if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  const restack = () => {
    order.forEach((c, n) => {
      if (!c.held) c.t = slot(n);
    });
    onOrder(order.map(({ i }) => i));
    kick();
  };

  const next = (k = 1) => {
    if (pending) return;
    pulled = null;
    counter.go(order[k].i + 1);
    const c = order[0];
    c.t = { ...c.t, x: -760, y: 40, r: -16 };
    kick();
    pending = true;
    setTimeout(
      () => {
        pending = false;
        order = [...order.slice(k), ...order.slice(0, k)];
        restack();
      },
      still ? 0 : 200,
    );
  };

  const prev = () => {
    if (pending) return;
    const c = order[order.length - 1];
    pulled = null;
    counter.go(c.i + 1);
    if (!still) c.s = { ...c.s, x: -760, r: -16 };
    order = [c, ...order.slice(0, -1)];
    restack();
  };

  const goTo = (i: number) => {
    const k = order.findIndex((c) => c.i === i);
    if (k === order.length - 1) prev();
    else if (k > 0) next(k);
  };

  const down = ({
    button,
    target,
    clientX,
    clientY,
    timeStamp,
  }: PointerEvent) => {
    const c = order[0];
    dragged = false;
    if (button !== 0 || pending || !c.el.contains(target as Node)) return;
    c.held = true;
    pulled = c;
    drag = {
      c,
      x0: clientX - c.s.x,
      y0: clientY - c.s.y,
      startX: clientX,
      startY: clientY,
      samples: [[timeStamp, clientX]],
    };
    kick();
  };

  const move = ({ clientX, clientY, timeStamp }: PointerEvent) => {
    if (!drag) return;
    const { c, samples, x0, y0, startX, startY } = drag;
    c.s = {
      ...c.s,
      x: clientX - x0,
      y: (clientY - y0) * 0.35,
      r: (clientX - x0) * 0.035,
    };
    if (Math.hypot(clientX - startX, clientY - startY) > 4) dragged = true;
    samples.push([timeStamp, clientX]);
    if (samples.length > 5) samples.shift();
    if (still) paint(c);
  };

  const up = ({ timeStamp }: PointerEvent) => {
    if (!drag) return;
    const { c, samples } = drag;
    drag = null;
    c.held = false;
    const [t0, x0] = samples[0];
    const [t1, x1] = samples[samples.length - 1];
    const vx = timeStamp - t1 > 100 ? 0 : (x1 - x0) / Math.max(1, t1 - t0);
    const { x } = c.s;
    c.v = { ...c.v, x: vx * 1000, r: vx * 30 };
    const far = Math.abs(x) > THROW;
    const flicked = Math.abs(vx) > 0.6 && Math.abs(x) > 30;
    const dir = far ? x : vx;
    if (!far && !flicked) {
      c.t = slot(order.indexOf(c));
      kick();
    } else if (dir < 0) next();
    else prev();
  };

  deck.addEventListener('pointerdown', down);
  addEventListener('pointermove', move);
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  cards.forEach(paint);

  return {
    next,
    prev,
    goTo,
    wasDragged: () => dragged,
    destroy() {
      cancelAnimationFrame(raf);
      deck.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
    },
  };
};

export const ProjectDeck = ({
  titleAs: Title = 'h3',
}: {
  titleAs?: 'h2' | 'h3';
}) => {
  const t = useTranslations('Projects');
  const [order, setOrder] = useState(() => projects.map((_, i) => i));
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const cardRefs = useRef<HTMLAnchorElement[]>([]);
  const engine = useRef<ReturnType<typeof createDeck>>(null);
  const refocus = useRef<'deck' | 'panel' | null>(null);
  const currentOrder = useEffectEvent(() => order);

  useEffect(() => {
    const counter = createCounter(counterRef.current!, projects.length);
    engine.current = createDeck(
      deckRef.current!,
      cardRefs.current,
      currentOrder(),
      setOrder,
      counter,
    );
    const onKey = ({
      key,
      altKey,
      ctrlKey,
      metaKey,
      shiftKey,
    }: KeyboardEvent) => {
      if (key !== 'ArrowRight' && key !== 'ArrowLeft') return;
      if (altKey || ctrlKey || metaKey || shiftKey) return;
      const active = document.activeElement;
      const idle = active === document.body || active?.id === 'main';
      if (!idle && !sectionRef.current!.contains(active)) return;
      if (active?.closest('[role=tablist]')) return;
      if (deckRef.current!.contains(active)) refocus.current = 'deck';
      if (panelsRef.current!.contains(active)) refocus.current = 'panel';
      if (key === 'ArrowRight') engine.current?.next();
      else engine.current?.prev();
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      engine.current?.destroy();
      counter.destroy();
    };
  }, []);

  useEffect(() => {
    const [first] = order;
    if (refocus.current === 'deck') cardRefs.current[first]?.focus();
    if (refocus.current === 'panel')
      panelsRef.current?.children[first]?.querySelector('a')?.focus();
    refocus.current = null;
    const strip = stripRef.current!;
    const tab = strip.querySelector<HTMLElement>('[aria-selected=true]');
    if (!tab) return;
    strip.scrollTo({
      left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }, [order]);

  const current = order[0];
  const { id: currentId } = projects[current];

  const depth = (i: number) => order.indexOf(i);

  const count = (i: number) => {
    return t('count', { current: i + 1, total: projects.length });
  };
  const position = current + 1;
  const outOf = t('count', { current: '', total: projects.length });

  const facts = (i: number) => {
    const { id, year, tags } = projects[i];
    return [
      [t('role'), t(`items.${id}.role`)],
      [t('year'), year],
      [t('builtWith'), tags.join(', ')],
    ];
  };

  const panelClasses = (i: number) => {
    return i === current ? 'motion-safe:animate-swap' : 'invisible';
  };

  const shotBoxClasses = (app?: true) => {
    return app ? 'box-content pb-11' : 'bg-fg/6';
  };

  const shotClasses = (app?: true) => {
    return app ? 'object-contain p-8' : 'object-cover object-top';
  };

  const showPrev = () => engine.current?.prev();
  const showNext = () => engine.current?.next();
  const pick = (value: unknown) => {
    engine.current?.goTo(projects.findIndex(({ id }) => id === value));
  };

  const cardRef = (i: number) => {
    return (el: HTMLAnchorElement | null) => {
      if (el) cardRefs.current[i] = el;
    };
  };

  const demoLink = (url?: string) => {
    return url && <ExternalLink href={url}>{t('demo')}</ExternalLink>;
  };

  const cardLabel = (id: Project['id']) => {
    return `${t(`items.${id}.title`)}, ${t('cta')}`;
  };

  const cardStyle = (i: number): CSSProperties => {
    const hidden = depth(i) > BACK + 1;
    return {
      transform: toTransform(slot(i)),
      zIndex: projects.length - depth(i),
      visibility: hidden ? 'hidden' : undefined,
      willChange: hidden ? 'auto' : undefined,
    };
  };

  const cardShare = (i: number) => (i === current ? MORPH : 'none');
  const imagePriority = (i: number) => {
    return depth(i) <= BACK + 1 ? 'high' : 'low';
  };
  const shadeStyle = (i: number) => ({ opacity: slot(i).d });
  const onCardClick = (e: MouseEvent) => {
    if (e.detail && engine.current?.wasDragged()) e.preventDefault();
  };

  const shot = (i: number) => {
    const project = projects[i];
    const fit = shotClasses(project.app);
    const d = depth(i);
    return (
      (d <= BACK + 1 || d === order.length - 1) &&
      screenshots(project).map(({ src, theme, loading }) => {
        return (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes={screenshotSizes}
            loading={loading}
            fetchPriority={imagePriority(i)}
            draggable={false}
            className={`${fit} ${theme}`}
          />
        );
      })
    );
  };

  const arrow = (d: string) => {
    return (
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={d} />
      </svg>
    );
  };

  const stepButtons = (hide: string) => {
    const classes = `grid size-12 shrink-0 place-items-center rounded-full border border-fg/20 transition-colors hover:border-fg hover:bg-fg/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta ${hide}`;
    return (
      <>
        <button
          type="button"
          aria-label={t('previous')}
          onClick={showPrev}
          className={classes}
        >
          {arrow('M13.5 8h-11M7 3.5 2.5 8 7 12.5')}
        </button>
        <button
          type="button"
          aria-label={t('next')}
          onClick={showNext}
          className={classes}
        >
          {arrow('M2.5 8h11M9 3.5 13.5 8 9 12.5')}
        </button>
      </>
    );
  };

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={t('title')}
      className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[4vw]"
    >
      <Tabs.Root value={currentId} onValueChange={pick} className="contents">
        <div className="pr-16 lg:order-last">
          <div
            ref={deckRef}
            className="grid touch-pan-y items-center pt-12 select-none lg:pt-7.5"
          >
            {projects.map(({ id, url, app }, i) => {
              return (
                <Link
                  key={id}
                  ref={cardRef(i)}
                  href={`/projects/${id}`}
                  prefetch={i === current}
                  transitionTypes={['nav-forward']}
                  draggable={false}
                  inert={i !== current}
                  tabIndex={-1}
                  aria-label={cardLabel(id)}
                  onClick={onCardClick}
                  style={cardStyle(i)}
                  className="relative col-start-1 row-start-1 block w-full max-w-160 cursor-grab justify-self-center rounded-2xl will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cta active:cursor-grabbing short:max-w-120"
                >
                  <ViewTransition
                    name={`project-${id}`}
                    share={cardShare(i)}
                    default="none"
                  >
                    <BrowserWindow
                      url={displayUrl(url)}
                      title={t(`items.${id}.title`)}
                      bare={app}
                    >
                      <div
                        className={`relative aspect-16/11 ${shotBoxClasses(app)}`}
                      >
                        {shot(i)}
                      </div>
                    </BrowserWindow>
                  </ViewTransition>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-bg"
                    style={shadeStyle(i)}
                  />
                </Link>
              );
            })}
          </div>
          <div className="mx-auto mt-7 max-w-160 short:max-w-120">
            <div className="flex items-center gap-2.5">
              {stepButtons('lg:hidden')}
              <Tabs.List
                ref={stripRef}
                aria-label={t('title')}
                className="relative ml-3 flex flex-1 scroll-pr-16 scrollbar-none gap-6 overflow-x-auto mask-[linear-gradient(to_right,#000_calc(100%-4rem),transparent)] py-1 pr-16 lg:ml-0"
              >
                {projects.map(({ id, year }) => {
                  return (
                    <Tabs.Tab
                      key={id}
                      value={id}
                      className="rounded-sm pb-1.5 text-left text-[15px] whitespace-nowrap text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta aria-selected:text-fg forced-colors:aria-selected:underline"
                    >
                      <span className="block text-[13px] text-muted tabular-nums">
                        {year}
                      </span>
                      {t(`items.${id}.title`)}
                    </Tabs.Tab>
                  );
                })}
                <Tabs.Indicator className="absolute bottom-1 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-fg transition-[translate,width] duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none" />
              </Tabs.List>
            </div>
            <p className="mt-3 text-sm text-muted">{t('dragHint')}</p>
          </div>
        </div>

        <div>
          <p aria-live="polite" className="sr-only">
            {count(current)}, {t(`items.${currentId}.title`)}
          </p>
          <div className="mb-3 flex items-center gap-2.5">
            {stepButtons('max-lg:hidden')}
            <p
              ref={counterRef}
              aria-hidden
              className="text-[15px] text-muted tabular-nums lg:ml-3"
            >
              <span className="relative inline-block">
                <span>{position}</span>
                <span className="absolute inset-0" />
              </span>
              <span className="inline-block whitespace-pre">{outOf}</span>
            </p>
          </div>
          <div ref={panelsRef} className="grid items-start lg:items-end">
            {projects.map(({ id, url }, i) => {
              return (
                <Tabs.Panel
                  key={id}
                  value={id}
                  keepMounted
                  tabIndex={-1}
                  className={`col-start-1 row-start-1 block ${panelClasses(i)}`}
                >
                  <Title className="font-display text-[clamp(40px,4vw,56px)] leading-[0.95] font-extrabold tracking-tight text-balance">
                    {t(`items.${id}.title`)}
                  </Title>
                  <p className="mt-2.5 text-xl text-muted">
                    {t(`items.${id}.subtitle`)}
                  </p>
                  <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-fg/80 short:mt-4">
                    {t(`items.${id}.challenge`)}
                  </p>
                  <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4 short:mt-5">
                    {facts(i).map(([key, value]) => {
                      return (
                        <div key={key}>
                          <dt className="text-[13px] text-muted">{key}</dt>
                          <dd className="mt-1 font-medium">{value}</dd>
                        </div>
                      );
                    })}
                  </dl>
                  <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 short:mt-7">
                    <LinkButton
                      href={`/projects/${id}`}
                      prefetch={i === current}
                    >
                      {t('cta')}
                    </LinkButton>
                    {demoLink(url)}
                  </div>
                </Tabs.Panel>
              );
            })}
          </div>
        </div>
      </Tabs.Root>
    </section>
  );
};

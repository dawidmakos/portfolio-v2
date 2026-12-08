'use client';

import { useFormatter, useTranslations } from 'next-intl';
import {
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { experience, type Job } from '../about';

const monthIndex = (yearMonth: string) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return year * 12 + month - 1;
};

const reveal = (el: HTMLElement | null, tab: HTMLElement | null) => {
  if (!el || !tab) return;
  const { offsetLeft, offsetWidth } = tab;
  const { scrollLeft, clientWidth } = el;
  const view = clientWidth - parseFloat(getComputedStyle(el).paddingRight);
  el.scrollLeft = Math.min(
    offsetLeft,
    Math.max(scrollLeft, offsetLeft + offsetWidth - view),
  );
};

const kindClasses: Record<Job['kind'], string> = {
  engineering:
    'bg-accent/15 text-fg ring-heading focus-visible:outline-cta aria-selected:bg-accent aria-selected:text-slate-950 dark:bg-accent/10 dark:text-accent dark:ring-heading/50',
  product:
    'bg-fg/5 text-muted ring-fg/30 focus-visible:outline-fg/60 aria-selected:bg-fg/15 aria-selected:text-fg aria-selected:ring-fg/60',
};

const kindLabels = {
  engineering: 'engineering',
  product: 'productAndWeb',
} as const;

export const CareerTimeline = ({ now }: { now: string }) => {
  const t = useTranslations('About');
  const format = useFormatter();
  const uid = useId();
  const [selected, setSelected] = useState(experience.length - 1);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.scrollLeft = el.scrollWidth;
    reveal(el, el.querySelector<HTMLElement>('[aria-selected="true"]'));
  }, []);

  const nowIndex = monthIndex(now);
  const firstStart = monthIndex(experience[0].start);
  const from = Math.floor(firstStart / 12) * 12;
  const to = nowIndex + 2;
  const firstYear = Math.ceil(from / 12);
  const years = Array.from(
    { length: Math.floor(nowIndex / 12) - firstYear + 1 },
    (_, i) => firstYear + i,
  );

  const pct = (m: number) => ((m - from) / (to - from)) * 100;
  const tabId = (i: number) => `${uid}-tab-${i}`;
  const panelId = (i: number) => `${uid}-panel-${i}`;
  const companyId = (i: number) => `${uid}-company-${i}`;
  const roleId = (i: number) => `${uid}-role-${i}`;
  const panelLabel = (i: number) => `${companyId(i)} ${roleId(i)}`;
  const tabIndex = (i: number) => (i === selected ? 0 : -1);
  const panelClasses = (i: number) => {
    return i === selected ? 'motion-safe:animate-swap' : 'invisible';
  };

  const yearStyle = (year: number) => ({ left: `${pct(year * 12)}%` });
  const nowStyle = { left: `${pct(nowIndex)}%` };
  const beforeStyle = { width: `calc(${pct(firstStart)}% - 2px)` };
  const barStyle = (i: number) => {
    const { start, end } = experience[i];
    const next = experience[i + 1];
    const startIndex = monthIndex(start);
    const endIndex = end
      ? Math.min(monthIndex(end) + 1, next ? monthIndex(next.start) : Infinity)
      : nowIndex;
    return {
      left: `calc(${pct(startIndex)}% + 2px)`,
      width: `calc(${pct(endIndex) - pct(startIndex)}% - 4px)`,
    };
  };

  const date = (yearMonth?: string) => {
    return yearMonth ? (
      <time dateTime={yearMonth}>
        {format.dateTime(new Date(`${yearMonth}-01T00:00:00Z`), {
          month: 'short',
          year: 'numeric',
          timeZone: 'UTC',
        })}
      </time>
    ) : (
      t('present')
    );
  };

  const select = (i: number) => {
    setSelected(i);
    const tab = document.getElementById(tabId(i));
    tab?.focus();
    reveal(scroller.current, tab);
  };

  const hover = (i: number) => {
    return ({ pointerType, movementX, movementY }: PointerEvent) => {
      if (pointerType === 'mouse' && (movementX || movementY)) setSelected(i);
    };
  };

  const onKeyDown = (i: number) => {
    return (e: KeyboardEvent) => {
      const { key, altKey, ctrlKey, metaKey, shiftKey } = e;
      if (altKey || ctrlKey || metaKey || shiftKey) return;
      const last = experience.length - 1;
      const keys: Record<string, number> = {
        ArrowRight: Math.min(i + 1, last),
        ArrowLeft: Math.max(i - 1, 0),
        Home: 0,
        End: last,
      };
      const next = keys[key];
      if (next === undefined) return;
      e.preventDefault();
      select(next);
    };
  };

  return (
    <>
      <div
        ref={scroller}
        className="mt-9 scrollbar-thin [scrollbar-color:rgb(156_158_166/0.4)_transparent] overflow-x-auto pt-2.5 max-lg:mask-[linear-gradient(to_right,#000_calc(100%-4rem),transparent)] max-lg:pr-16"
      >
        <div
          role="tablist"
          aria-label={t('experienceTitle')}
          className="relative h-37.5 min-w-216 lg:min-w-0"
        >
          {years.map((year) => {
            return (
              <span
                key={year}
                aria-hidden
                className="absolute inset-y-0 border-l border-dashed border-fg/12 pl-2 text-[13px] text-muted tabular-nums"
                style={yearStyle(year)}
              >
                {year}
              </span>
            );
          })}
          <span
            aria-hidden
            className="absolute top-8.5 left-0 h-19 rounded-xl border border-dashed border-fg/14 mask-l-from-0%"
            style={beforeStyle}
          />
          {experience.map(({ id, company, kind }, i) => {
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={tabId(i)}
                aria-selected={i === selected}
                aria-controls={panelId(i)}
                tabIndex={tabIndex(i)}
                onPointerMove={hover(i)}
                onKeyDown={onKeyDown(i)}
                onClick={() => setSelected(i)}
                style={barStyle(i)}
                className={`absolute top-8.5 grid h-19 content-center gap-0.5 overflow-hidden rounded-xl px-2.5 text-left ring-1 outline-2 outline-offset-1 outline-transparent transition-[outline-color,background-color,color,box-shadow] duration-300 ring-inset forced-colors:aria-selected:underline ${kindClasses[kind]}`}
              >
                <span
                  id={companyId(i)}
                  className="line-clamp-2 text-[15px] leading-tight font-semibold"
                >
                  {company}
                </span>
                <span
                  id={roleId(i)}
                  className="line-clamp-2 text-[13px] leading-tight text-ellipsis opacity-75"
                >
                  {t(`experience.${id}.role`)}
                </span>
                <span className="sr-only">, {t(kindLabels[kind])}</span>
              </button>
            );
          })}
          <span
            aria-hidden
            className="absolute inset-y-6 w-0.5 bg-accent"
            style={nowStyle}
          >
            <span className="absolute -top-1 -left-1 size-2.5 rounded-full bg-accent" />
          </span>
        </div>
      </div>
      <div className="mt-2.5 grid border-t border-fg/15">
        {experience.map(({ id, company, start, end }, i) => {
          return (
            <div
              key={id}
              role="tabpanel"
              id={panelId(i)}
              aria-labelledby={panelLabel(i)}
              className={`col-start-1 row-start-1 grid content-start gap-5 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw] ${panelClasses(i)}`}
            >
              <div>
                <p className="text-lg text-muted tabular-nums">
                  {date(start)} – {date(end)}
                </p>
                <h3 className="mt-1.5 text-[28px] leading-tight font-semibold">
                  {t(`experience.${id}.role`)}
                </h3>
                <p className="mt-1 text-lg text-muted">{company}</p>
              </div>
              <p className="max-w-xl text-lg leading-relaxed text-fg/80">
                {t(`experience.${id}.summary`)}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
};

'use client';

import { useTranslations } from 'next-intl';
import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react';
import { PixelMark, playTarget } from '@/components/layouts/logo';
import { everyday, toolkit } from '../about';
import { createToolkitGraph } from '../toolkit-graph';
import { type ToolName, toolkitIcons } from '../toolkit-icons';

const pill =
  'select-none touch-pan-y touch-pinch-zoom rounded-full border bg-window whitespace-nowrap transition-[color,border-color,box-shadow,scale] duration-350 motion-reduce:transition-none ease-[cubic-bezier(.16,1,.3,1)] group-data-graph:absolute group-data-graph:top-0 group-data-graph:left-0 group-data-graph:cursor-grab group-data-graph:will-change-transform data-dim:border-fg/6 data-dim:text-fg/28 data-dim:[&>svg]:opacity-28 data-on:border-fg dark:data-on:border-accent data-drag:z-10 data-drag:scale-106 data-drag:cursor-grabbing data-drag:shadow-[0_18px_30px_-12px_rgb(2_6_23/0.3)] dark:data-drag:shadow-[0_18px_30px_-12px_rgb(0_0_0/0.6)]';

const tool =
  'flex h-8.5 items-center gap-2 pr-3 pl-2.25 text-[13px] font-medium data-on:text-fg data-on:[&>svg]:text-(--ic-l,var(--fg)) dark:data-on:[&>svg]:text-(--ic-d,var(--fg)) @min-[56.25rem]:h-9.5 @min-[56.25rem]:pr-3.75 @min-[56.25rem]:pl-2.75 @min-[56.25rem]:text-sm';

const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ToolIcon = ({ name }: { name: ToolName }) => {
  const icon = toolkitIcons[name];
  const className =
    'size-4.25 shrink-0 transition-[opacity,color] duration-350 motion-reduce:transition-none @min-[56.25rem]:size-4.75';
  if (!('path' in icon))
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={`${className} fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]`}
      >
        {icon.strokes.map((d) => {
          return <path key={d} d={d} />;
        })}
      </svg>
    );
  const { hex, path } = icon;
  const l = luminance(hex);
  const style = {
    '--ic-l': l < 0.7 ? hex : undefined,
    '--ic-d': l > 0.03 ? hex : undefined,
  } as CSSProperties;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`${className} fill-current`}
      style={style}
    >
      <path d={path} />
    </svg>
  );
};

export const Toolkit = ({ heading }: { heading: ReactNode }) => {
  const t = useTranslations('About');
  const stage = useRef<HTMLDivElement>(null);
  const edges = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = stage.current;
    const svg = edges.current;
    if (!el || !svg) return;
    let graph: ReturnType<typeof createToolkitGraph> | null = null;
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        graph = createToolkitGraph(el, svg);
      },
      { rootMargin: '300px' },
    );
    loader.observe(el);
    return () => {
      loader.disconnect();
      graph?.destroy();
    };
  }, []);

  return (
    <div className="@container">
      {heading}
      <div
        ref={stage}
        className="group peer relative mt-7 @min-[56.25rem]:min-h-[max(620px,min(820px,62vw,calc(100svh-200px)))] @min-[56.25rem]:[@media(scripting:enabled)]:[&:not([data-graph])]:opacity-0"
      >
        <svg
          ref={edges}
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        />
        <div
          data-node="root"
          aria-hidden
          onPointerEnter={playTarget}
          className={`${pill} grid size-15.5 place-items-center border-fg/20 @min-[56.25rem]:size-19`}
        >
          <PixelMark className="h-6.5 @min-[56.25rem]:h-8" />
        </div>
        <ul className="mt-4.5 grid gap-7.5 pl-5.5">
          {toolkit.map(({ group, items }, i) => {
            return (
              <li key={group}>
                <h3
                  data-node="hub"
                  data-group={i}
                  className={`${pill} inline-flex h-10 items-center border-fg/20 px-3.5 text-sm font-semibold @min-[56.25rem]:h-11.5 @min-[56.25rem]:px-4.5 @min-[56.25rem]:text-base`}
                >
                  {t(`toolkit.${group}`)}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2.5 pl-5.5">
                  {items.map((item) => {
                    const ink = everyday.includes(item)
                      ? 'border-fg/20 text-fg'
                      : 'border-fg/12 text-fg/70';
                    return (
                      <li
                        key={item}
                        data-node="tool"
                        data-group={i}
                        className={`${pill} ${tool} ${ink}`}
                      >
                        <ToolIcon name={item} />
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
      <p
        aria-hidden
        className="invisible mt-4.5 flex items-center justify-center gap-2 text-[13px] text-muted peer-data-graph:pointer-fine:visible"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="size-4 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]"
        >
          <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-2a1.5 1.5 0 0 1 3 0V12M14 10.5a1.5 1.5 0 0 1 3 0V12M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2 .2a6 6 0 0 1-5-2.7L7 19c-.3-.5-1.4-2.4-3.3-5.7a1.5 1.5 0 0 1 .5-2 1.9 1.9 0 0 1 2.3.3L8 13" />
        </svg>
        {t('toolkitHint')}
      </p>
    </div>
  );
};

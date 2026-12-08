'use client';

import { Toggle } from '@base-ui/react/toggle';
import { useEffect, useRef, useState } from 'react';
import {
  breathe,
  KineticText,
  meterBreath,
  setKineticResting,
  useKineticResting,
} from '@/components/ui/kinetic-text';
import { pauseIcon, playIcon } from '@/components/ui/stroke-icon';

const BOOT = [
  { size: 96, gap: 10, ms: 320 },
  { size: 48, gap: 6, ms: 190 },
  { size: 24, gap: 4, ms: 150 },
  { size: 12, gap: 3, ms: 120 },
  { size: 6, gap: 1, ms: 100 },
];

const Pixelate = ({
  id,
  size,
  gap,
}: {
  id: string;
  size: number;
  gap: number;
}) => {
  const c = Math.floor(size / 2);
  const inner = size - gap - 1;
  return (
    <filter
      id={id}
      x="0"
      y="0"
      width="100%"
      height="100%"
      colorInterpolationFilters="sRGB"
    >
      <feFlood x={c} y={c} width="1" height="1" floodColor="#000" />
      <feComposite x="0" y="0" width={size} height={size} />
      <feTile result="points" />
      <feComposite in="SourceGraphic" in2="points" operator="in" />
      <feComponentTransfer>
        <feFuncA type="discrete" tableValues="0 1" />
      </feComponentTransfer>
      <feMorphology operator="dilate" radius={c} result="blocks" />
      <feFlood x="1" y="1" width={inner} height={inner} floodColor="#000" />
      <feComposite x="0" y="0" width={size} height={size} />
      <feTile result="cells" />
      <feComposite in="blocks" in2="cells" operator="in" />
    </filter>
  );
};

let introSeen = false;

const pauseClasses =
  'invisible absolute right-4 bottom-4 grid size-10 place-items-center rounded-full text-muted opacity-0 transition-[opacity,visibility,background-color,color] duration-300 peer-data-booted:visible peer-data-booted:opacity-100 in-data-[intro=off]:visible in-data-[intro=off]:opacity-100 hover:bg-accent/15 hover:text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta motion-reduce:hidden sm:right-6 sm:bottom-6 lg:right-8 lg:bottom-8';

const drawInClasses =
  '[stroke-dasharray:1] transition-[stroke-dashoffset] delay-130 duration-280 ease-out-expo';
const drawOutClasses =
  '[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-150 ease-in';

export const PauseTitle = ({ label }: { label: string }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const resting = useKineticResting();
  const pauseStrokeClasses = resting ? drawOutClasses : drawInClasses;
  const playStrokeClasses = resting ? drawInClasses : drawOutClasses;

  useEffect(() => meterBreath(ref.current!), []);

  return (
    <Toggle
      ref={ref}
      pressed={resting}
      onPressedChange={setKineticResting}
      aria-label={label}
      className={pauseClasses}
    >
      <svg aria-hidden viewBox="0 0 40 40" className="size-10 fill-none">
        <circle cx="20" cy="20" r="19.5" className="stroke-fg/20" />
        <circle
          cx="20"
          cy="20"
          r="19"
          pathLength={1}
          transform="rotate(-90 20 20)"
          className="stroke-heading stroke-2 [stroke-dasharray:var(--breath,0)_2]"
        />
        <g
          transform="translate(11 11) scale(0.75)"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {pauseIcon.map((d) => {
            return (
              <path
                key={d}
                d={d}
                pathLength={1}
                className={pauseStrokeClasses}
              />
            );
          })}
          {playIcon.map((d) => {
            return (
              <path
                key={d}
                d={d}
                pathLength={1}
                className={playStrokeClasses}
              />
            );
          })}
        </g>
      </svg>
    </Toggle>
  );
};

export const EnhanceTitle = ({ text }: { text: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(() => (introSeen ? BOOT.length : 0));

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === 'off') introSeen = true;
    if (introSeen || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    html.dataset.intro = 'run';
    let live = true;
    let started = false;
    let timer: ReturnType<typeof setTimeout>;
    const advance = (n: number) => {
      if (!live) return;
      started = true;
      setStep(n);
      if (n < BOOT.length) timer = setTimeout(() => advance(n + 1), BOOT[n].ms);
      else {
        introSeen = true;
        html.dataset.intro = 'done';
        breathe();
        dispatchEvent(new Event('hero-booted'));
      }
    };
    document.fonts.ready.then(
      () => (timer = setTimeout(() => advance(0), 250)),
    );
    return () => {
      live = false;
      clearTimeout(timer);
      if (started && !introSeen) {
        introSeen = true;
        html.dataset.intro = 'done';
        setStep(BOOT.length);
      }
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const box = ref.current;
    const text = box?.querySelector('h1 [aria-hidden]');
    if (!box || !text || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    let r = 0;
    let target = 0;
    let pointer = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      r += (target - r) * 0.14;
      if (Math.abs(target - r) < 0.5) r = target;
      const { left, top } = box.getBoundingClientRect();
      box.style.setProperty('--lens-x', `calc(${pointer.x - left}px + 0.5em)`);
      box.style.setProperty('--lens-y', `calc(${pointer.y - top}px + 0.25em)`);
      box.style.setProperty('--lens-r', `${r.toFixed(1)}px`);
      box.toggleAttribute('data-lens', r > 0.5);
      frame = r === target ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if ((target || r) && !frame) frame = requestAnimationFrame(tick);
    };
    const move = ({ clientX, clientY }: PointerEvent) => {
      pointer = { x: clientX, y: clientY };
      const { left, right, top, bottom } = text.getBoundingClientRect();
      const near =
        html.dataset.intro !== 'run' &&
        clientX > left - 40 &&
        clientX < right + 40 &&
        clientY > top - 40 &&
        clientY < bottom + 40;
      target = near ? Math.min(170, innerWidth * 0.14) : 0;
      wake();
    };
    const leave = () => {
      target = 0;
      wake();
    };
    addEventListener('pointermove', move);
    addEventListener('pointerdown', move);
    html.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', move);
      html.removeEventListener('pointerleave', leave);
    };
  }, []);

  const { size, gap } = BOOT[Math.min(step, BOOT.length - 1)];
  const booted = step === BOOT.length || undefined;
  const bootClasses = booted
    ? ''
    : 'motion-safe:[@media(scripting:enabled)]:not-in-data-[intro=off]:filter-[url(#hero-boot)]';

  return (
    <div
      ref={ref}
      data-booted={booted}
      className="peer group relative mb-[max(1.75rem,0.25em)] touch-pan-y touch-pinch-zoom self-center font-display text-[min(16.4vw,30svh)] leading-[0.82] tracking-tight text-heading select-none sm:text-[min(15.2vw,280px,30svh)] lg:mx-[-3vw]"
    >
      <svg aria-hidden className="absolute size-0">
        <Pixelate id="hero-boot" size={size} gap={gap} />
        <Pixelate id="hero-lens" size={10} gap={2} />
      </svg>
      <h1
        className={`mx-[-0.5em] my-[-0.25em] px-[0.5em] py-[0.25em] group-data-lens:mask-[radial-gradient(circle_var(--lens-r)_at_var(--lens-x)_var(--lens-y),transparent_98%,#000_100%)] ${bootClasses}`}
      >
        <KineticText text={text} />
      </h1>
      <div
        aria-hidden
        className="pointer-events-none invisible absolute inset-x-[-0.5em] inset-y-[-0.25em] px-[0.5em] pt-[0.25em] filter-[url(#hero-lens)] group-data-lens:visible group-data-lens:mask-[radial-gradient(circle_var(--lens-r)_at_var(--lens-x)_var(--lens-y),#000_98%,transparent_100%)]"
      >
        <KineticText text={text} />
      </div>
    </div>
  );
};

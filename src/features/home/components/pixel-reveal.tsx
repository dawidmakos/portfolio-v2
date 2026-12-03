'use client';

import { useEffect, useRef } from 'react';

const CELL = 4;
const GAP = 1;
const SHARPEN = [2];
const PAD = 6;
const FIRST = 6;
const STEP = 80;
const POUR = 700;
const POP = 380;
const HOLD = 100;
const SHARPEN_MS = 100;
const COOL = 700;
const DELAY = 450;

const cellsOf = (
  alpha: Uint8ClampedArray,
  w: number,
  h: number,
  cell: number,
  cover: number,
) => {
  const cells: [number, number][] = [];
  for (let y = 0; y < h; y += cell)
    for (let x = 0; x < w; x += cell) {
      let ink = 0;
      for (let yy = y; yy < Math.min(h, y + cell); yy++)
        for (let xx = x; xx < Math.min(w, x + cell); xx++)
          ink += alpha[(yy * w + xx) * 4 + 3];
      if (ink > cell * cell * 255 * cover) cells.push([x, y]);
    }
  return cells;
};

const shuffle = <T,>(items: T[]) => {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
};

const landingTimes = (n: number) => {
  return Array.from({ length: n }, (_, i) => {
    return i < FIRST
      ? i * STEP
      : FIRST * STEP +
          POUR * ((i - FIRST + 1) / Math.max(1, n - FIRST)) ** (1 / 2.2);
  });
};

export const PixelReveal = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
        .matches ||
      document.documentElement.dataset.intro !== 'run'
    )
      return;
    const canvas = document.createElement('canvas');
    let timer: ReturnType<typeof setTimeout>;
    let frame = 0;
    el.toggleAttribute('data-reveal', true);

    const glow = document.createElement('span');
    const enhance = (lit: string, text: string) => {
      glow.textContent = text;
      glow.setAttribute('aria-hidden', 'true');
      Object.assign(glow.style, {
        position: 'absolute',
        inset: '0',
        color: lit,
        pointerEvents: 'none',
        userSelect: 'none',
      });
      canvas.replaceWith(glow);
      el.toggleAttribute('data-reveal', false);
      glow
        .animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: COOL,
          easing: 'cubic-bezier(.4,0,.2,1)',
          fill: 'forwards',
        })
        .finished.then(
          () => glow.remove(),
          () => {},
        );
    };

    const play = () => {
      const text = el.textContent ?? '';
      const marker = document.createElement('span');
      marker.style.cssText = 'display:inline-block;width:0;height:0';
      el.append(marker);
      const baseline = marker.getBoundingClientRect().top;
      marker.remove();

      const { left, top, width, height } = el.getBoundingClientRect();
      const dpr = devicePixelRatio;
      const ox = ((left - PAD) * dpr) % 1;
      const oy = ((top - PAD) * dpr) % 1;
      const w = Math.ceil((width + PAD * 2) * dpr) + 1;
      const h = Math.ceil((height + PAD * 2) * dpr) + 1;

      const { fontWeight, fontSize, fontFamily } = getComputedStyle(el);
      const ink = document.createElement('canvas');
      ink.width = w;
      ink.height = h;
      const inkCtx = ink.getContext('2d', { willReadFrequently: true })!;
      inkCtx.font = `${fontWeight} ${parseFloat(fontSize) * dpr}px ${fontFamily}`;
      inkCtx.fillText(text, PAD * dpr + ox, (baseline - top + PAD) * dpr + oy);
      const alpha = inkCtx.getImageData(0, 0, w, h).data;

      const lit = getComputedStyle(document.documentElement)
        .getPropertyValue('--heading')
        .trim();
      const cell = Math.round(CELL * dpr);
      const square = cell - Math.max(1, Math.round(GAP * dpr));
      const cells = shuffle(cellsOf(alpha, w, h, cell, 0.3));
      const steps = SHARPEN.map((size) => {
        const s = Math.max(1, Math.round(size * dpr));
        const step = document.createElement('canvas');
        step.width = w;
        step.height = h;
        const stepCtx = step.getContext('2d')!;
        stepCtx.fillStyle = lit;
        for (const [x, y] of cellsOf(alpha, w, h, s, 0.5))
          stepCtx.fillRect(x, y, s, s);
        return step;
      });

      canvas.width = w;
      canvas.height = h;
      canvas.setAttribute('aria-hidden', 'true');
      Object.assign(canvas.style, {
        position: 'absolute',
        left: `${-PAD - ox / dpr}px`,
        top: `${-PAD - oy / dpr}px`,
        width: `${w / dpr}px`,
        height: `${h / dpr}px`,
        pointerEvents: 'none',
      });
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = lit;
      el.append(canvas);

      const at = landingTimes(cells.length);
      const built = (at.at(-1) ?? 0) + HOLD;
      const start = performance.now();
      const tick = (now: number) => {
        const t = now - start;
        const stage = Math.floor((t - built) / SHARPEN_MS);
        ctx.clearRect(0, 0, w, h);
        if (stage >= steps.length) return enhance(lit, text);
        if (stage >= 0) ctx.drawImage(steps[stage], 0, 0);
        else
          for (let i = 0; i < cells.length && at[i] <= t; i++) {
            const pop = i < FIRST ? Math.max(0, 1 - (t - at[i]) / POP) : 0;
            const size = Math.round(square * (1 + 1.2 * pop));
            const inset = Math.round((cell - size) / 2);
            const [x, y] = cells[i];
            ctx.fillRect(x + inset, y + inset, size, size);
          }
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const booted = () => (timer = setTimeout(play, DELAY));
    addEventListener('hero-booted', booted, { once: true });
    return () => {
      removeEventListener('hero-booted', booted);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      canvas.remove();
      glow.remove();
      el.toggleAttribute('data-reveal', false);
    };
  }, []);

  return (
    <span
      ref={ref}
      className="relative inline-block whitespace-nowrap [opacity:var(--hero-o,1)] data-reveal:text-transparent data-reveal:select-none"
    >
      {children}
    </span>
  );
};

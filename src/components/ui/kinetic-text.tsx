'use client';

import { Fragment, useEffect, useRef, useSyncExternalStore } from 'react';

// One loop and one pointer listener drive every KineticText on the page.
const letters = new Set<HTMLElement>();
const meters = new Set<HTMLElement>();
let pointer: { x: number; y: number } | null = null;
let running = false;
let listening = false;
let lastShape = '';
const drawn = new WeakMap<
  HTMLElement,
  { rect: DOMRect; scale: number; dx: number; x: number; y: number }
>();
const stepWidths = new WeakMap<HTMLElement, number[]>();
const slots = new WeakMap<HTMLElement, number>();

// 0 = narrowest and lightest, 1 = widest and heaviest. Text is laid out (and server-rendered) at REST.
const REST = 0.5;
const STEPS = 50;
const SAMPLES = 5;
const variation = (k: number) => {
  const q = Math.round(k * STEPS) / STEPS;
  return `"wdth" ${(60 + 90 * q).toFixed(1)}, "wght" ${Math.round(300 + 600 * q)}`;
};

const frame = (t: number) => {
  if (!letters.size) {
    running = false;
    return;
  }
  const els = [...letters].filter((el) => {
    return slots.has(el) && el.getClientRects().length > 0;
  });
  const reach = innerWidth * 0.28;
  const breath = amplitude(t);
  meters.forEach((el) => el.style.setProperty('--breath', breath.toFixed(3)));
  if (!tween.to && !resting && t >= tween.at + tween.dur) showResting(true);
  const ks = els.map((el) => {
    const at = drawn.get(el);
    const wave =
      ((Math.sin(t / 900 - Number(el.dataset.i) * 0.45) + 1) / 2) *
      0.7 *
      breath;
    const near =
      pointer && at
        ? Math.max(
            0,
            1 - Math.hypot(pointer.x - at.x, pointer.y - at.y) / reach,
          )
        : 0;
    return Math.max(wave, near * 0.6);
  });
  const words = new Map<Element | null, number[]>();
  els.forEach((el, n) => {
    const word = words.get(el.parentElement);
    if (word) word.push(n);
    else words.set(el.parentElement, [n]);
  });
  words.forEach((ns) => {
    const shift = REST - ns.reduce((sum, n) => sum + ks[n], 0) / ns.length;
    ns.forEach((n) => (ks[n] = Math.min(1, Math.max(0, ks[n] + shift))));
  });
  const poses = ks.map(variation);
  const shape = poses.join();
  const still = !breath && shape === lastShape && t >= tween.at + tween.dur;
  lastShape = shape;
  const live = els.map((el) => {
    const r = drawn.get(el)?.rect;
    return !r || (r.bottom >= 0 && r.top <= innerHeight);
  });
  els.forEach((el, n) => {
    if (live[n]) el.style.fontVariationSettings = poses[n];
  });
  const rects = els.map((el) => el.getBoundingClientRect());
  const laid = els.map((el, n) => {
    return rects[n].width / (drawn.get(el)?.scale ?? 1);
  });
  const wanted = els.map((el, n) => {
    const exact = ks[n] * SAMPLES;
    const table = stepWidths.get(el);
    const low = table?.[Math.floor(exact)];
    const high = table?.[Math.ceil(exact)];
    if (!live[n] || low === undefined || high === undefined) return laid[n];
    return low + (high - low) * (exact - Math.floor(exact));
  });
  const slot = els.map((el) => slots.get(el)!);
  words.forEach((ns) => {
    const total = ns.reduce((sum, n) => sum + slot[n] - wanted[n], 0);
    let dx = total / 2;
    ns.forEach((n) => {
      const scale = wanted[n] / laid[n];
      const { left, top, height } = rects[n];
      const x = left - (drawn.get(els[n])?.dx ?? 0) + dx + wanted[n] / 2;
      drawn.set(els[n], { rect: rects[n], scale, dx, x, y: top + height / 2 });
      els[n].style.transform =
        `translateX(${dx.toFixed(2)}px) scaleX(${scale.toFixed(4)})`;
      dx += wanted[n] - slot[n];
    });
  });
  if (still) running = false;
  else requestAnimationFrame(frame);
};

const restStyle = { fontVariationSettings: variation(REST) };

const wake = () => {
  if (!running) {
    running = true;
    requestAnimationFrame(frame);
  }
};

const start = () => {
  if (!listening) {
    listening = true;
    const track = ({ clientX, clientY }: PointerEvent) => {
      pointer = { x: clientX, y: clientY };
      wake();
    };
    addEventListener('pointermove', track);
    addEventListener('pointerdown', track);
    document.documentElement.addEventListener('pointerleave', () => {
      pointer = null;
      wake();
    });
  }
  wake();
};

const storedPause = () => {
  try {
    return localStorage.getItem('kinetic') === 'still';
  } catch {
    return false;
  }
};

let paused = typeof window !== 'undefined' && storedPause();
let resting = paused;
let tween = { from: 0, to: 0, at: 0, dur: 1 };
const restingListeners = new Set<() => void>();

const amplitude = (t: number) => {
  const { from, to, at, dur } = tween;
  const k = Math.min(1, Math.max(0, (t - at) / dur));
  return from + (to - from) * k * k * (3 - 2 * k);
};

const showResting = (next: boolean) => {
  resting = next;
  restingListeners.forEach((onChange) => onChange());
};

export const breathe = () => {
  if (paused || tween.to) return;
  tween = { from: 1, to: 0, at: performance.now() + 10000, dur: 3000 };
  showResting(false);
};

const subscribeResting = (onChange: () => void) => {
  restingListeners.add(onChange);
  return () => {
    restingListeners.delete(onChange);
  };
};

export const useKineticResting = () => {
  return useSyncExternalStore(
    subscribeResting,
    () => resting,
    () => false,
  );
};

export const meterBreath = (el: HTMLElement) => {
  meters.add(el);
  wake();
  return () => {
    meters.delete(el);
  };
};

export const setKineticResting = (next: boolean) => {
  const now = performance.now();
  tween = { from: amplitude(now), to: Number(!next), at: now, dur: 600 };
  paused = next;
  try {
    if (next) localStorage.setItem('kinetic', 'still');
    else localStorage.removeItem('kinetic');
  } catch {}
  showResting(next);
  wake();
};

export const KineticText = ({ text }: { text: string }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = ref.current;
    const root = box?.parentElement;
    if (!box || !root) return;
    const own = [...box.querySelectorAll<HTMLElement>('[data-i]')];
    const words = [...box.querySelectorAll<HTMLElement>('[data-word]')];
    const gaps = [...box.querySelectorAll<HTMLElement>('[data-gap]')];

    const lockLines = () => {
      root.style.fontSize = '';
      box.style.whiteSpace = '';
      gaps.forEach((gap) => (gap.style.display = ''));
      words.forEach((word) => (word.style.gridTemplateColumns = ''));
      own.forEach((el) => (el.style.fontVariationSettings = ''));
      const widest = Math.max(
        ...words.map((word) => word.getBoundingClientRect().width),
      );
      if (widest > root.clientWidth)
        root.style.fontSize = `${root.clientWidth / widest}em`;
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;visibility:hidden';
      const cells = [...new Set(text)].map((char) => {
        const row = [...Array(SAMPLES + 1)].map((_, s) => {
          const cell = probe.appendChild(document.createElement('span'));
          cell.style.cssText = `display:inline-block;font-variation-settings:${variation(s / SAMPLES)}`;
          cell.textContent = char;
          return cell;
        });
        return [char, row] as const;
      });
      box.append(probe);
      const table = new Map(
        cells.map(([char, row]) => {
          return [char, row.map((cell) => cell.getBoundingClientRect().width)];
        }),
      );
      probe.remove();
      own.forEach((el) => {
        const { width } = el.getBoundingClientRect();
        stepWidths.set(el, table.get(el.textContent!)!);
        slots.set(el, width / (drawn.get(el)?.scale ?? 1));
      });
      const tops = words.map((word) => word.offsetTop);
      words.forEach((word) => {
        const columns = [...word.children].map((el) => {
          return `${slots.get(el as HTMLElement)}px`;
        });
        word.style.gridTemplateColumns = columns.join(' ');
      });
      gaps.forEach(
        (gap, g) => (gap.style.display = tops[g + 1] > tops[g] ? 'block' : ''),
      );
      box.style.whiteSpace = 'nowrap';
      wake();
    };
    document.fonts.ready.then(lockLines);
    addEventListener('resize', lockLines);

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      own.forEach((el) => letters.add(el));
      breathe();
      start();
    }
    return () => {
      removeEventListener('resize', lockLines);
      own.forEach((el) => letters.delete(el));
    };
  }, [text]);

  let n = 0;
  const words = text
    .split(' ')
    .map((word) => [...word].map((char) => ({ char, i: n++ })));
  const gap = (w: number) => w > 0 && <span data-gap> </span>;

  return (
    <span className="block">
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden style={restStyle}>
        {words.map((chars, w) => {
          return (
            <Fragment key={w}>
              {gap(w)}
              <span
                data-word
                className="inline-grid grid-flow-col justify-items-start"
              >
                {chars.map(({ char, i }) => {
                  return (
                    <span
                      key={i}
                      data-i={i}
                      className="inline-block origin-left"
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            </Fragment>
          );
        })}
      </span>
    </span>
  );
};

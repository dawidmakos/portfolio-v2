type Run = {
  path: number[];
  dir: number;
  k: number;
  lens: number[];
  cols: {
    col: HTMLElement;
    strip: HTMLElement;
    idx: number[];
    xs: number[];
    size: number;
  }[];
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const route = (from: number, to: number, total: number) => {
  const step = (to - from + total) % total;
  if (step === 1) return { path: [from, to], dir: 1 };
  if (step === total - 1) return { path: [from, to], dir: -1 };
  const dir = Math.sign(to - from);
  const path = Array.from(
    { length: Math.abs(to - from) + 1 },
    (_, i) => from + i * dir,
  );
  return { path, dir };
};

export const createCounter = (el: HTMLElement, total: number) => {
  const [box, rest] = [...el.children] as HTMLElement[];
  const [digits, reels] = [...box.children] as HTMLElement[];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let run: Run | null = null;
  let pulling = false;
  let p = 0;
  let v = 0;
  let w = 0;
  let h = 0;
  let raf = 0;
  let last = 0;

  const shown = () => Number(digits.textContent);
  const wrap = (m: number) => ((m - 1 + total) % total) + 1;

  const cell = (d: string) => {
    const span = document.createElement('span');
    span.className = 'block h-lh text-center';
    span.textContent = d;
    return span;
  };

  const build = (path: number[], dir: number) => {
    w = digits.getBoundingClientRect().width / digits.textContent!.length;
    h = parseFloat(getComputedStyle(el).lineHeight);
    const lens = path.map((m) => String(m).length);
    const cols = Array.from({ length: Math.max(...lens) }, (_, j) => {
      const cells: string[] = [];
      const idx = path.map((m) => {
        const s = String(m);
        const d = s[s.length - 1 - j] ?? '';
        if (cells.at(-1) !== d) cells.push(d);
        return cells.length - 1;
      });
      const col = document.createElement('span');
      col.className = 'absolute top-0 left-0 h-lh overflow-hidden';
      col.style.width = `${w}px`;
      const strip = document.createElement('span');
      strip.className = 'block';
      strip.append(...(dir > 0 ? cells : [...cells].reverse()).map(cell));
      col.append(strip);
      const xs = lens.map((len) => (j < len ? (len - 1 - j) * w : 0));
      return { col, strip, idx, xs, size: cells.length };
    });
    reels.replaceChildren(...cols.map(({ col }) => col).reverse());
    digits.style.visibility = 'hidden';
    run = { path, dir, k: path.length - 1, lens, cols };
  };

  const render = () => {
    const { k, lens, cols, dir } = run!;
    const i = Math.min(Math.floor(p), k);
    const j = Math.min(i + 1, k);
    const f = p - i;
    for (const { col, strip, idx, xs, size } of cols) {
      const c = lerp(idx[i], idx[j], f);
      col.style.translate = `${lerp(xs[i], xs[j], f)}px`;
      strip.style.translate = `0 ${(dir > 0 ? -c : c + 1 - size) * h}px`;
    }
    const width = lerp(lens[i], lens[j], f) - digits.textContent!.length;
    rest.style.translate = `${width * w}px`;
  };

  const finish = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    run = null;
    p = 0;
    v = 0;
    reels.replaceChildren();
    rest.style.translate = '';
    digits.style.visibility = '';
  };

  const frame = (now: number) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    const { k, path } = run!;
    v += (260 * (k - p) - 24 * v) * dt;
    p += v * dt;
    if (Math.abs(k - p) < 0.001 && Math.abs(v) < 0.01 && shown() === path[k])
      return finish();
    render();
    raf = requestAnimationFrame(frame);
  };

  const go = (to: number) => {
    pulling = false;
    let from = shown();
    let p0 = 0;
    let v0 = 0;
    let resume;
    if (run) {
      const { path, k, dir } = run;
      const i = Math.min(Math.floor(p), k);
      const f = p - i;
      const a = path[i];
      const b = path[Math.min(i + 1, k)];
      from = a;
      if (to === wrap(path[k] + dir))
        [resume, p0, v0] = [{ path: [...path.slice(i), to], dir }, f, v];
      else if (to === wrap(a - dir))
        [resume, p0, v0] = [{ path: [b, a, to], dir: -dir }, 1 - f, -v];
      else if (f > 0.001) {
        const ahead = route(a, to, total);
        const back = route(b, to, total);
        if (ahead.path[1] === b && ahead.dir === dir) [p0, v0] = [f, v];
        else if (back.path[1] === a && back.dir === -dir)
          [from, p0, v0] = [b, 1 - f, -v];
        else if (f > 0.5) from = b;
      }
    }
    const { path, dir } = resume ?? route(from, to, total);
    if (still || (path.length < 2 && shown() === to)) return finish();
    build(path, dir);
    p = p0;
    v = v0;
    render();
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const pull = (progress: number) => {
    if (still) return;
    if (!pulling) finish();
    pulling = true;
    const dir = Math.sign(progress);
    if (!dir) {
      if (run) finish();
      return;
    }
    const now = performance.now();
    if (run?.dir === dir) {
      v = (Math.abs(progress) - p) / Math.max(0.001, (now - last) / 1000);
    } else {
      const base = shown();
      build([base, wrap(base + dir)], dir);
      v = 0;
    }
    last = now;
    p = Math.abs(progress);
    render();
  };

  return { pull, go, destroy: finish };
};

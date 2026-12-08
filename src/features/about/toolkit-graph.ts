const SVG = 'http://www.w3.org/2000/svg';
const WIDE = 56.25;
const PAD = 18;
const EDGE =
  'fill-none stroke-fg [stroke-opacity:.15] transition-[stroke-opacity,stroke] duration-350 data-dim:[stroke-opacity:.05] data-on:stroke-fg dark:data-on:stroke-accent data-on:[stroke-opacity:.9] data-on:stroke-[1.5]';

type Kind = 'root' | 'hub' | 'tool';
type GraphNode = {
  el: HTMLElement;
  kind: Kind;
  parent: GraphNode | null;
  children: GraphNode[];
  x: number;
  y: number;
  vx: number;
  vy: number;
  fx: number;
  fy: number;
  hx: number;
  hy: number;
  w: number;
  h: number;
  fixed: boolean;
  sector: number;
};
type Edge = {
  a: GraphNode;
  b: GraphNode;
  hub: boolean;
  path: SVGPathElement;
  rest: number;
};
export const createToolkitGraph = (stage: HTMLElement, svg: SVGSVGElement) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const node = (
    el: HTMLElement,
    kind: Kind,
    parent: GraphNode | null,
  ): GraphNode => {
    return {
      el,
      kind,
      parent,
      children: [],
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      fx: 0,
      fy: 0,
      hx: 0,
      hy: 0,
      w: 0,
      h: 0,
      fixed: false,
      sector: 0,
    };
  };
  const root = node(
    stage.querySelector<HTMLElement>('[data-node="root"]')!,
    'root',
    null,
  );
  const hubs = [
    ...stage.querySelectorAll<HTMLElement>('[data-node="hub"]'),
  ].map((el) => node(el, 'hub', root));
  const tools = [
    ...stage.querySelectorAll<HTMLElement>('[data-node="tool"]'),
  ].map((el) => {
    const hub = hubs[Number(el.dataset.group)];
    const tool = node(el, 'tool', hub);
    hub.children.push(tool);
    return tool;
  });
  root.children = hubs;
  const nodes = [root, ...hubs, ...tools];
  const edges: Edge[] = [...hubs, ...tools].map((b) => {
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('class', EDGE);
    svg.append(path);
    return { a: b.parent!, b, hub: b.kind === 'hub', path, rest: 0 };
  });
  const edgeTo = new Map(edges.map((e) => [e.b, e]));

  let width = 0;
  let height = 0;
  let wide = false;
  let ready = false;
  let booted = reduced;
  let visible = false;
  let destroyed = false;
  let hot: GraphNode | null = null;
  let drag: GraphNode | null = null;
  let raf = 0;
  let previous = 0;
  let lastWidth = 0;
  let lastHeight = 0;
  let spread = false;
  let spreadUntil = 0;

  const step = (dt: number, settling: boolean, temp = 1, ghost = false) => {
    const cx = width / 2;
    const cy = height / 2;
    const pad = settling ? PAD : 12;
    for (const n of nodes) {
      n.fx = 0;
      n.fy = 0;
    }
    for (const { a, b, hub, rest } of edges) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const length = !settling
        ? rest
        : hub
          ? Math.min(width * 0.3, height * 0.4)
          : 112 + (a.w + b.w) * 0.22;
      const f = (d - length) * (hub ? 0.03 : 0.05);
      a.fx += (dx / d) * f * 0.4;
      a.fy += (dy / d) * f * 0.4;
      b.fx -= (dx / d) * f;
      b.fy -= (dy / d) * f;
    }
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ox = (a.w + b.w) / 2 + pad - Math.abs(dx);
        const oy = (a.h + b.h) / 2 + pad * (settling ? 1.4 : 1) - Math.abs(dy);
        if (!ghost && ox > 0 && oy > 0) {
          if (ox < oy * 2.2) {
            const s = Math.sign(dx) || 1;
            a.fx -= s * ox * 0.25;
            b.fx += s * ox * 0.25;
          } else {
            const s = Math.sign(dy) || 1;
            a.fy -= s * oy * 0.25;
            b.fy += s * oy * 0.25;
          }
        }
        const d2 = dx * dx + dy * dy + 1;
        if (settling && d2 < 122500) {
          const d = Math.sqrt(d2);
          const f = 3400 / d2;
          a.fx -= (dx / d) * f;
          a.fy -= (dy / d) * f;
          b.fx += (dx / d) * f;
          b.fy += (dy / d) * f;
        }
      }
    root.fx = 0;
    root.fy = 0;
    for (const n of nodes) {
      const k = settling ? 0.0015 : wide ? 0.012 : 0.03;
      n.fx += ((settling ? cx : n.hx) - n.x) * k;
      n.fy += ((settling ? cy : n.hy) - n.y) * k;
    }
    if (settling) {
      const sx = (width / height) * 0.8;
      for (const t of tools) {
        const h = t.parent!;
        const hd = Math.hypot((h.x - root.x) / sx, h.y - root.y);
        const td = Math.hypot((t.x - root.x) / sx, t.y - root.y) || 1;
        if (td < hd + 115) {
          const k = (hd + 115 - td) * 0.08;
          t.fx += ((t.x - root.x) / td) * k;
          t.fy += ((t.y - root.y) / td) * k;
        }
        const ha = Math.atan2(h.y - root.y, (h.x - root.x) / sx);
        const ta = Math.atan2(t.y - root.y, (t.x - root.x) / sx);
        const da = Math.atan2(Math.sin(ha - ta), Math.cos(ha - ta));
        const over = Math.abs(da) - h.sector * 0.7;
        if (over > 0) {
          const tangent = Math.sign(da) * over * td * 0.06;
          t.fx -= Math.sin(ta) * tangent * sx;
          t.fy += Math.cos(ta) * tangent;
        }
      }
    }
    const damping = settling ? 0.6 : Math.pow(0.84, dt);
    for (const n of nodes) {
      if (n.fixed || (settling && n.kind !== 'tool')) {
        n.vx = 0;
        n.vy = 0;
        continue;
      }
      n.vx = (n.vx + n.fx * dt * temp) * damping;
      n.vy = (n.vy + n.fy * dt * temp) * damping;
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      const mx = n.w / 2 + 4;
      const my = n.h / 2 + 4;
      if (n.x < mx || n.x > width - mx) {
        n.x = Math.min(width - mx, Math.max(mx, n.x));
        n.vx *= -0.4;
      }
      if (n.y < my || n.y > height - my) {
        n.y = Math.min(height - my, Math.max(my, n.y));
        n.vy *= -0.4;
      }
    }
  };

  const separate = () => {
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ox = (a.w + b.w) / 2 + 16 - Math.abs(dx);
        const oy = (a.h + b.h) / 2 + 16 - Math.abs(dy);
        if (ox <= 0 || oy <= 0) continue;
        const wa = a.kind === 'tool' ? 0.5 : 0;
        const wb = b.kind === 'tool' ? 0.5 : 0;
        if (ox < oy) {
          const s = Math.sign(dx) || 1;
          a.x -= s * ox * wa;
          b.x += s * ox * wb;
        } else {
          const s = Math.sign(dy) || 1;
          a.y -= s * oy * wa;
          b.y += s * oy * wb;
        }
      }
  };

  const claim = () => {
    for (const t of tools) {
      const own = t.parent!;
      for (const h of hubs) {
        if (h === own) continue;
        const d0 = Math.hypot(t.x - own.x, t.y - own.y) || 1;
        const over = d0 + 30 - Math.hypot(t.x - h.x, t.y - h.y);
        if (over <= 0) continue;
        t.x += ((own.x - t.x) / d0) * over * 0.5;
        t.y += ((own.y - t.y) / d0) * over * 0.5;
      }
    }
  };

  const control = ({ a, b, hub }: Edge) => {
    const bend = hub ? 0.08 : 0.12;
    return [
      (a.x + b.x) / 2 - (b.y - a.y) * bend,
      (a.y + b.y) / 2 + (b.x - a.x) * bend,
    ];
  };

  const untangle = () => {
    for (const e of edges) {
      const { a, b } = e;
      const [qx, qy] = control(e);
      const points = [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => {
        const u = 1 - t;
        return [
          u * u * a.x + 2 * u * t * qx + t * t * b.x,
          u * u * a.y + 2 * u * t * qy + t * t * b.y,
        ];
      });
      for (let k = 0; k < points.length - 1; k++) {
        const [ax, ay] = points[k];
        const [bx, by] = points[k + 1];
        const dx = bx - ax;
        const dy = by - ay;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        for (const n of tools) {
          if (n === a || n === b) continue;
          const t = ((n.x - ax) * dx + (n.y - ay) * dy) / (len * len);
          if (t <= 0 || t >= 1) continue;
          const d = (n.x - ax) * nx + (n.y - ay) * ny;
          const reach =
            (n.w / 2 + 8) * Math.abs(nx) + (n.h / 2 + 8) * Math.abs(ny);
          if (Math.abs(d) >= reach) continue;
          const push = (reach - Math.abs(d)) * 0.5 * (Math.sign(d) || 1);
          n.x += nx * push * 0.6;
          n.y += ny * push * 0.6;
          if (b.kind === 'tool') {
            b.x -= nx * push * 0.4;
            b.y -= ny * push * 0.4;
          }
        }
      }
    }
    for (const n of tools) {
      n.x = Math.min(width - n.w / 2 - 4, Math.max(n.w / 2 + 4, n.x));
      n.y = Math.min(height - n.h / 2 - 4, Math.max(n.h / 2 + 4, n.y));
    }
  };

  const settle = () => {
    const cx = width / 2;
    const cy = height / 2;
    root.x = cx;
    root.y = cy;
    const share = hubs.map((h) => Math.max(6, h.children.length + 2.5));
    const total = share.reduce((a, b) => a + b, 0);
    let acc = 0;
    hubs.forEach((h, i) => {
      const angle =
        -Math.PI / 2 -
        (share[0] / total) * Math.PI +
        ((acc + share[i] / 2) / total) * Math.PI * 2;
      acc += share[i];
      h.sector = (share[i] / total) * Math.PI;
      h.x = cx + Math.cos(angle) * width * 0.27;
      h.y = cy + Math.sin(angle) * height * 0.28;
      const count = h.children.length;
      h.children.forEach((t, j) => {
        const a =
          angle +
          (count > 1
            ? (j / (count - 1) - 0.5) * Math.min(2.4, 0.5 * count)
            : 0);
        const r = 165 + (j % 2) * 40;
        t.x = h.x + Math.cos(a) * r * 1.25;
        t.y = h.y + Math.sin(a) * r * 0.8;
      });
    });
    for (let i = 0; i < 900; i++) step(1, true, i < 600 ? 1 : 0.5);
    for (let i = 0; i < 300; i++) {
      claim();
      separate();
    }
    for (let i = 0; i < 150; i++) {
      untangle();
      claim();
      separate();
    }
  };

  const layout = () => {
    setHot(null);
    drag = null;
    stage.removeAttribute('data-graph');
    stage.style.height = '';
    for (const { el } of nodes) {
      el.style.translate = '';
      el.removeAttribute('data-drag');
    }
    width = stage.clientWidth;
    lastWidth = width;
    const { fontSize } = getComputedStyle(document.documentElement);
    wide = width >= WIDE * parseFloat(fontSize);
    const flowHeight = stage.clientHeight;
    for (const n of nodes) {
      const { offsetWidth, offsetHeight, offsetLeft, offsetTop } = n.el;
      n.w = offsetWidth;
      n.h = offsetHeight;
      n.x = offsetLeft + offsetWidth / 2;
      n.y = offsetTop + offsetHeight / 2;
      n.vx = 0;
      n.vy = 0;
      n.fixed = false;
    }
    stage.dataset.graph = '';
    if (wide) {
      height = stage.clientHeight;
      lastHeight = height;
      settle();
    } else {
      height = flowHeight;
      stage.style.height = `${height}px`;
    }
    for (const n of nodes) {
      n.hx = n.x;
      n.hy = n.y;
      n.vx = 0;
      n.vy = 0;
    }
    for (const e of edges) {
      const { a, b } = e;
      e.rest = Math.hypot(b.x - a.x, b.y - a.y);
    }
    spread = !booted && wide;
    if (spread)
      for (const n of nodes) {
        if (n === root) continue;
        const k = n.kind === 'hub' ? 0.15 : 0.35;
        n.x = root.x + (n.hx - root.x) * k;
        n.y = root.y + (n.hy - root.y) * k;
      }
    booted = true;
    ready = true;
    render();
    kick();
  };

  const render = () => {
    for (const { el, x, y, w, h } of nodes)
      el.style.translate = `${(x - w / 2).toFixed(1)}px ${(y - h / 2).toFixed(1)}px`;
    const f = (v: number) => v.toFixed(1);
    for (const e of edges) {
      const { a, b, path } = e;
      let d = '';
      if (wide) {
        const [qx, qy] = control(e);
        d = `M${f(a.x)} ${f(a.y)}Q${f(qx)} ${f(qy)} ${f(b.x)} ${f(b.y)}`;
      } else if (!a.children.some((s) => s.hy === b.hy && s.hx < b.hx)) {
        const x = a.x - a.w / 2 + 9;
        d = `M${f(x)} ${f(a.y)}V${f(b.y - 6)}Q${f(x)} ${f(b.y)} ${f(x + 6)} ${f(b.y)}H${f(b.x - b.w / 2 + 2)}`;
      }
      path.setAttribute('d', d);
    }
  };

  const setHot = (n: GraphNode | null) => {
    if (n === hot) return;
    hot = n;
    for (const { el } of nodes) {
      el.removeAttribute('data-on');
      el.removeAttribute('data-dim');
    }
    for (const { path } of edges) {
      path.removeAttribute('data-on');
      path.removeAttribute('data-dim');
    }
    if (!n) return;
    const lit = new Set<GraphNode>();
    const litEdges: Edge[] = [];
    for (let x: GraphNode | null = n; x; x = x.parent) {
      lit.add(x);
      const e = edgeTo.get(x);
      if (e) litEdges.push(e);
    }
    if (n.kind !== 'tool')
      for (const c of n === root ? [...hubs, ...tools] : n.children) {
        lit.add(c);
        litEdges.push(edgeTo.get(c)!);
      }
    for (const x of nodes)
      x.el.setAttribute(lit.has(x) ? 'data-on' : 'data-dim', '');
    for (const e of edges)
      e.path.setAttribute(litEdges.includes(e) ? 'data-on' : 'data-dim', '');
  };

  const kick = () => {
    if (raf || !ready || !visible || destroyed) return;
    previous = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const frame = (now: number) => {
    const dt = Math.min(2.5, (now - previous) / 16.67);
    previous = now;
    if (spread) {
      spread = false;
      spreadUntil = now + 1400;
    }
    if (!reduced) step(dt, false, 1, now < spreadUntil);
    render();
    let energy = 0;
    for (const n of nodes) energy += Math.abs(n.vx) + Math.abs(n.vy);
    raf = visible && (energy > 0.05 || drag) ? requestAnimationFrame(frame) : 0;
  };

  const local = ({ clientX, clientY }: PointerEvent) => {
    const { left, top } = stage.getBoundingClientRect();
    return [clientX - left, clientY - top];
  };
  let lastX = 0;
  let lastY = 0;
  let lastT = 0;
  let pvx = 0;
  let pvy = 0;
  let grabX = 0;
  let grabY = 0;
  const cleanups: (() => void)[] = [];
  const listen = (
    el: HTMLElement,
    type: string,
    fn: (e: PointerEvent) => void,
  ) => {
    el.addEventListener(type, fn as EventListener);
    cleanups.push(() => el.removeEventListener(type, fn as EventListener));
  };
  for (const n of nodes) {
    const { el } = n;
    const group = n.kind === 'hub' ? [n, ...n.children] : [n];
    listen(el, 'pointerenter', () => {
      if (ready && !drag) setHot(n);
    });
    listen(el, 'pointerleave', () => {
      if (!drag && hot === n) setHot(null);
    });
    listen(el, 'pointerdown', (e) => {
      if (!ready || e.button !== 0) return;
      e.preventDefault();
      drag = n;
      n.fixed = true;
      el.setAttribute('data-drag', '');
      el.setPointerCapture(e.pointerId);
      const [x, y] = local(e);
      grabX = n.x - x;
      grabY = n.y - y;
      lastX = x;
      lastY = y;
      lastT = performance.now();
      pvx = 0;
      pvy = 0;
      setHot(n);
      kick();
    });
    listen(el, 'pointermove', (e) => {
      if (drag !== n) return;
      const [x, y] = local(e);
      const now = performance.now();
      const dt = Math.max(8, now - lastT);
      pvx = pvx * 0.4 + ((x - lastX) / dt) * 16 * 0.6;
      pvy = pvy * 0.4 + ((y - lastY) / dt) * 16 * 0.6;
      const dx = x + grabX - n.x;
      const dy = y + grabY - n.y;
      for (const m of group) {
        m.x += dx;
        m.y += dy;
      }
      lastX = x;
      lastY = y;
      lastT = now;
      kick();
    });
    const release = ({ clientX, clientY }: PointerEvent) => {
      if (drag !== n) return;
      drag = null;
      n.fixed = false;
      el.removeAttribute('data-drag');
      if (reduced) {
        for (const m of group) {
          m.x = m.hx;
          m.y = m.hy;
        }
      } else if (performance.now() - lastT < 80) {
        for (const m of group) {
          m.vx = pvx;
          m.vy = pvy;
        }
      }
      const over = document
        .elementFromPoint(clientX, clientY)
        ?.closest<HTMLElement>('[data-node]');
      setHot(nodes.find((x) => x.el === over) ?? null);
      kick();
    };
    listen(el, 'pointerup', release);
    listen(el, 'pointercancel', release);
  }

  const watcher = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      kick();
    },
    { threshold: 0.25 },
  );
  watcher.observe(stage);
  let timer = 0;
  const sizer = new ResizeObserver(() => {
    if (
      !ready ||
      (stage.clientWidth === lastWidth &&
        (!wide || stage.clientHeight === lastHeight))
    )
      return;
    clearTimeout(timer);
    timer = window.setTimeout(layout, 120);
  });
  sizer.observe(stage);
  document.fonts.ready.then(() => {
    if (destroyed) return;
    layout();
  });

  return {
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      watcher.disconnect();
      sizer.disconnect();
      for (const off of cleanups) off();
      for (const e of edges) e.path.remove();
      for (const { el } of nodes) {
        el.style.translate = '';
        for (const attr of ['data-on', 'data-dim', 'data-drag'])
          el.removeAttribute(attr);
      }
      stage.removeAttribute('data-graph');
      stage.style.height = '';
    },
  };
};

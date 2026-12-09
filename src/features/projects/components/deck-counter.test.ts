import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCounter, route } from './deck-counter.ts';

type Fake = {
  textContent: string;
  className: string;
  style: Record<string, string>;
  children: Fake[];
  append: (...kids: Fake[]) => void;
  replaceChildren: (...kids: Fake[]) => void;
  getBoundingClientRect: () => { width: number };
};

let clock = 0;
let queued: ((now: number) => void)[] = [];

const fake = (textContent = '', children: Fake[] = []) => {
  const node: Fake = {
    textContent,
    className: '',
    style: {},
    children,
    append: (...kids) => {
      node.children.push(...kids);
    },
    replaceChildren: (...kids) => {
      node.children = kids;
    },
    getBoundingClientRect: () => ({ width: 10 * node.textContent.length }),
  };
  return node;
};

performance.now = () => clock;
Object.assign(globalThis, {
  document: { createElement: () => fake() },
  matchMedia: () => ({ matches: false }),
  getComputedStyle: () => ({ lineHeight: '20px' }),
  requestAnimationFrame: (frame: (now: number) => void) => queued.push(frame),
  cancelAnimationFrame: () => {
    queued = [];
  },
});

const setup = (n: number) => {
  const digits = fake(String(n));
  const reels = fake();
  const el = fake('', [fake('', [digits, reels]), fake(' / 14')]);
  const counter = createCounter(el as unknown as HTMLElement, 14);
  const shown = () => {
    if (digits.style.visibility !== 'hidden') return digits.textContent;
    return reels.children
      .map(({ children: [strip] }) => {
        const y = parseFloat(strip.style.translate.split(' ')[1]);
        return strip.children[Math.round(-y / 20)].textContent;
      })
      .reverse()
      .join('');
  };
  const roll = (frames = 60) => {
    const seen = [shown()];
    for (let n = 0; n < frames; n++) {
      clock += 16;
      const due = queued;
      queued = [];
      due.forEach((frame) => frame(clock));
      if (seen.at(-1) !== shown()) seen.push(shown());
    }
    return seen;
  };
  return { counter, digits, reels, roll };
};

const fling = (from: number, pull: number, to: number) => {
  const { counter, digits, roll } = setup(from);
  counter.pull(pull);
  counter.go(to);
  digits.textContent = String(to);
  return roll();
};

test('rolls one step to a neighbour, wrapping round the ends', () => {
  assert.deepEqual(route(6, 7, 14), { path: [6, 7], dir: 1 });
  assert.deepEqual(route(7, 6, 14), { path: [7, 6], dir: -1 });
  assert.deepEqual(route(14, 1, 14), { path: [14, 1], dir: 1 });
  assert.deepEqual(route(1, 14, 14), { path: [1, 14], dir: -1 });
});

test('spins through every number in between on a jump', () => {
  assert.deepEqual(route(2, 5, 14), { path: [2, 3, 4, 5], dir: 1 });
  assert.deepEqual(route(11, 8, 14), { path: [11, 10, 9, 8], dir: -1 });
});

test('keeps rolling back across 1 and 14 when back steps come quickly', () => {
  const { counter, digits, roll } = setup(2);
  counter.go(1);
  digits.textContent = '1';
  roll(2);
  counter.go(14);
  digits.textContent = '14';
  assert.deepEqual(roll(), ['2', '1', '14']);
});

test('rolls a drag flung back across 1 and 14 the short way', () => {
  assert.deepEqual(fling(14, 0.7, 13), ['1', '14', '13']);
  assert.deepEqual(fling(1, -0.7, 2), ['14', '1', '2']);
});

test('holds the new number until the page renders it', () => {
  const { counter, digits, reels, roll } = setup(1);
  counter.pull(1);
  counter.go(2);
  assert.deepEqual(roll(30), ['2']);
  digits.textContent = '2';
  roll(1);
  assert.equal(reels.children.length, 0);
  assert.equal(digits.style.visibility, '');
});

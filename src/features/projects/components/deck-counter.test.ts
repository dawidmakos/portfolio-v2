import assert from 'node:assert/strict';
import { test } from 'node:test';
import { route } from './deck-counter.ts';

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

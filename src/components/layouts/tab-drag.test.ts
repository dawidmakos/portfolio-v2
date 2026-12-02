import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dragTarget } from './tab-drag.ts';

const WIDTH = 400;

test('picks the tab under the finger', () => {
  assert.deepEqual(
    [10, 99, 100, 250, 399].map((x) => dragTarget(x, WIDTH).over),
    [0, 0, 1, 2, 3],
  );
});

test('keeps a tab picked when the finger leaves the bar', () => {
  assert.equal(dragTarget(-30, WIDTH).over, 0);
  assert.equal(dragTarget(460, WIDTH).over, 3);
});

test('centres the pill on the finger between the end tabs', () => {
  assert.equal(dragTarget(50, WIDTH).centre, 50);
  assert.equal(dragTarget(213, WIDTH).centre, 213);
  assert.equal(dragTarget(350, WIDTH).centre, 350);
});

test('rubber-bands a quarter of the way past the end tabs', () => {
  assert.equal(dragTarget(10, WIDTH).centre, 40);
  assert.equal(dragTarget(400, WIDTH).centre, 362.5);
});

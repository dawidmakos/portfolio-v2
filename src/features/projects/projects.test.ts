import assert from 'node:assert/strict';
import { test } from 'node:test';
import { projects } from './projects.ts';

test('lists projects newest first by the year they ended', () => {
  const ends = projects.map(({ year }) => Number(String(year).slice(-4)));
  assert.ok(ends.every(Number.isInteger));
  assert.deepEqual(
    ends,
    ends.toSorted((a, b) => b - a),
  );
});

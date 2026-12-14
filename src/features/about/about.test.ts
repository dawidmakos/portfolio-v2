import assert from 'node:assert/strict';
import { test } from 'node:test';
import { experience } from './about.ts';

test('jobs are listed oldest first, each ending after it starts', () => {
  experience.forEach(({ id, start, end }, i) => {
    if (end) assert.ok(start <= end, id);
    else assert.equal(i, experience.length - 1, id);
    if (i > 0) assert.ok(experience[i - 1].start <= start, id);
  });
});

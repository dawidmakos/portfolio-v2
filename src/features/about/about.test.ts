import assert from 'node:assert/strict';
import { test } from 'node:test';
import { experience } from './about.ts';

test('jobs are listed oldest first, each ending after it starts', () => {
  experience.forEach((job, i) => {
    if (job.end) assert.ok(job.start <= job.end, job.id);
    if (i > 0) assert.ok(experience[i - 1].start <= job.start, job.id);
  });
});

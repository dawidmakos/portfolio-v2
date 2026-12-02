import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bindShortWords } from './polish-nbsp.ts';

test('joins Polish one-letter words to the next word', () => {
  const nbsp = ' ';
  const { a, b } = bindShortWords({
    a: 'gotuję i podróżuję, a w domu',
    b: { c: 'W React i18n z kotem' },
  });
  assert.equal(a, `gotuję i${nbsp}podróżuję, a${nbsp}w${nbsp}domu`);
  assert.equal(b.c, `W${nbsp}React i18n z${nbsp}kotem`);
});

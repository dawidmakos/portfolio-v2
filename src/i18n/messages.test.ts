import assert from 'node:assert/strict';
import { test } from 'node:test';
import en from '../../messages/en.json' with { type: 'json' };
import pl from '../../messages/pl.json' with { type: 'json' };

const flatten = (messages: object, prefix = ''): Record<string, string> => {
  return Object.fromEntries(
    Object.entries(messages).flatMap(([key, value]) => {
      return typeof value === 'string'
        ? [[prefix + key, value]]
        : Object.entries(flatten(value, `${prefix}${key}.`));
    }),
  );
};

const slots = (text: string) => (text.match(/\{\w+\}|<\w+>/g) ?? []).sort();

test('Polish has every English message, with the same placeholders and tags', () => {
  const english = flatten(en);
  const polish = flatten(pl);
  assert.deepEqual(Object.keys(polish).sort(), Object.keys(english).sort());
  for (const [key, text] of Object.entries(english))
    assert.deepEqual(slots(polish[key]), slots(text), key);
});

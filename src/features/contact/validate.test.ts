import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fieldError, LIMITS, parseMessage } from './validate.ts';

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};

const valid = { name: 'Ada', email: 'ada@example.com', message: 'Hi!' };

test('accepts a complete message and trims it', () => {
  assert.deepEqual(parseMessage(form({ ...valid, name: '  Ada  ' })), valid);
});

test('rejects missing or blank fields', () => {
  assert.equal(parseMessage(form({ ...valid, name: '   ' })), null);
  assert.equal(
    parseMessage(form({ name: 'Ada', email: 'ada@example.com' })),
    null,
  );
});

test('rejects a malformed email', () => {
  assert.equal(parseMessage(form({ ...valid, email: 'ada@example' })), null);
  assert.equal(
    parseMessage(form({ ...valid, email: 'ada example.com' })),
    null,
  );
});

test('rejects fields over their limit', () => {
  assert.equal(
    parseMessage(form({ ...valid, message: 'x'.repeat(LIMITS.message + 1) })),
    null,
  );
  assert.ok(
    parseMessage(form({ ...valid, message: 'x'.repeat(LIMITS.message) })),
  );
});

test('rejects a line break in the name, which goes into the subject', () => {
  for (const name of ['Ada\r\nBcc: x', 'Ada\nBcc: x', 'Ada\rBcc: x']) {
    assert.equal(parseMessage(form({ ...valid, name })), null);
  }
});

test('counts a line break as one character, like the browser', () => {
  const body = 'x'.repeat(LIMITS.message - 2);
  assert.equal(
    parseMessage(form({ ...valid, message: `${body}\r\nx` }))?.message,
    `${body}\nx`,
  );
});

test('names the first problem with a field', () => {
  assert.equal(fieldError('name', ''), 'required');
  assert.equal(fieldError('email', 'ada@example'), 'invalidEmail');
  assert.equal(fieldError('email', 'ada@ex..com'), 'invalidEmail');
  assert.equal(fieldError('name', 'x'.repeat(LIMITS.name + 1)), 'tooLong');
  assert.equal(fieldError('email', 'ada@example.com'), null);
});

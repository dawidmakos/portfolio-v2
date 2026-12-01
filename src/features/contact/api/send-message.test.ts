import assert from 'node:assert/strict';
import { afterEach, mock, test } from 'node:test';
import { sendMessage } from './send-message.ts';

process.env.RESEND_API_KEY = 're_test';
process.env.CONTACT_TO = 'me@example.com';

const idle = { status: 'idle' as const };
const fields = { name: 'Ada', email: 'ada@example.com', message: 'Hi!' };

const form = (overrides: Record<string, string> = {}) => {
  const data = new FormData();
  for (const [key, value] of Object.entries({ ...fields, ...overrides }))
    data.set(key, value);
  return data;
};

const resend = (status = 200, body: object = { id: 'email_1' }) => {
  return mock.method(globalThis, 'fetch', async () => {
    return Response.json(body, { status });
  });
};

afterEach(() => mock.restoreAll());

test('emails the message to me, with replies going to the visitor', async () => {
  const fetch = resend();
  assert.deepEqual(await sendMessage(idle, form()), { status: 'sent' });
  const email = JSON.parse(fetch.mock.calls[0].arguments[1]?.body as string);
  assert.equal(email.to, 'me@example.com');
  assert.equal(email.reply_to, 'ada@example.com');
  assert.equal(email.text, 'Hi!');
});

test('tells a bot it worked without sending anything', async () => {
  const fetch = resend();
  assert.deepEqual(await sendMessage(idle, form({ company: 'Acme' })), {
    status: 'sent',
  });
  assert.equal(fetch.mock.callCount(), 0);
});

test('hands invalid input back without sending it', async () => {
  const fetch = resend();
  assert.deepEqual(await sendMessage(idle, form({ email: 'ada@' })), {
    status: 'invalid',
    fields: { ...fields, email: 'ada@' },
  });
  assert.equal(fetch.mock.callCount(), 0);
});

test('keeps the message for a retry when Resend refuses it', async () => {
  mock.method(console, 'error', () => {});
  resend(429, { name: 'rate_limit_exceeded', message: 'Too many requests' });
  assert.deepEqual(await sendMessage(idle, form()), {
    status: 'error',
    fields,
  });
});

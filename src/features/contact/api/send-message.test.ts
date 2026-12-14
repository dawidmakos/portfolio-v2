import assert from 'node:assert/strict';
import { afterEach, mock, test } from 'node:test';
import { sendMessage } from './send-message.ts';

process.env.RESEND_API_KEY = 're_test';
process.env.CONTACT_TO = 'me@example.com';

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
  const status = await sendMessage(form());
  assert.equal(status, 'sent');
  const { to, reply_to, text } = JSON.parse(
    fetch.mock.calls[0].arguments[1]?.body as string,
  );
  assert.equal(to, 'me@example.com');
  assert.equal(reply_to, 'ada@example.com');
  assert.equal(text, 'Hi!');
});

test('tells a bot it worked without sending anything', async () => {
  const fetch = resend();
  const status = await sendMessage(form({ company: 'Acme' }));
  assert.equal(status, 'sent');
  assert.equal(fetch.mock.callCount(), 0);
});

test('rejects invalid input without sending it', async () => {
  const fetch = resend();
  const status = await sendMessage(form({ email: 'ada@' }));
  assert.equal(status, 'invalid');
  assert.equal(fetch.mock.callCount(), 0);
});

test('reports an error when Resend refuses the message', async () => {
  mock.method(console, 'error', () => {});
  resend(429, { name: 'rate_limit_exceeded', message: 'Too many requests' });
  const status = await sendMessage(form());
  assert.equal(status, 'error');
});

test('fails without sending when Resend is not configured', async (t) => {
  mock.method(console, 'error', () => {});
  const fetch = resend();
  delete process.env.RESEND_API_KEY;
  t.after(() => {
    process.env.RESEND_API_KEY = 're_test';
  });
  const status = await sendMessage(form());
  assert.equal(status, 'error');
  assert.equal(fetch.mock.callCount(), 0);
});

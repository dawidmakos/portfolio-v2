'use server';

import { Resend } from 'resend';
import { parseMessage } from '../validate.ts';

type SendMessageState = {
  status: 'idle' | 'sent' | 'invalid' | 'error';
  fields?: { name: string; email: string; message: string };
};

export const sendMessage = async (
  _previous: SendMessageState,
  formData: FormData,
): Promise<SendMessageState> => {
  if (formData.get('company')) return { status: 'sent' };

  const fields = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    message: String(formData.get('message') ?? ''),
  };
  const parsed = parseMessage(formData);
  if (!parsed) return { status: 'invalid', fields };
  const { name, email, message } = parsed;

  const {
    RESEND_API_KEY,
    CONTACT_TO,
    CONTACT_FROM = 'Portfolio <onboarding@resend.dev>',
  } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error(
      'Contact form is not configured: set RESEND_API_KEY and CONTACT_TO.',
    );
    return { status: 'error', fields };
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM,
    to: CONTACT_TO,
    replyTo: email,
    subject: `Portfolio: message from ${name}`,
    text: message,
  });
  if (error) {
    console.error('Contact form: Resend failed to send', error);
    return { status: 'error', fields };
  }
  return { status: 'sent' };
};

'use server';

import { Resend } from 'resend';
import { parseMessage } from '../validate.ts';

export const sendMessage = async (formData: FormData) => {
  if (formData.get('company')) return 'sent';

  const parsed = parseMessage(formData);
  if (!parsed) return 'invalid';
  const { name, email, message } = parsed;

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error(
      'Contact form is not configured: set RESEND_API_KEY and CONTACT_TO.',
    );
    return 'error';
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
    to: CONTACT_TO,
    replyTo: email,
    subject: `Portfolio: message from ${name}`,
    text: message,
  });
  if (error) {
    console.error('Contact form: Resend failed to send', error);
    return 'error';
  }
  return 'sent';
};

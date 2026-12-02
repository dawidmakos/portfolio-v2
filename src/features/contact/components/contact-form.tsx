'use client';

import { Field } from '@base-ui/react/field';
import { Form } from '@base-ui/react/form';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { type MouseEvent, useActionState, useState } from 'react';
import { BrowserWindow } from '@/components/ui/browser-window';
import {
  Arrow,
  buttonClasses,
  linkClasses,
  linkLabelClasses,
} from '@/components/ui/link-button';
import { sendMessage } from '../api/send-message';
import { LIMITS } from '../validate';

const errorClasses = 'text-sm text-red-700 dark:text-red-400';
const invalidClasses =
  'data-invalid:shadow-[inset_0_-2px_0_var(--color-red-700)] dark:data-invalid:shadow-[inset_0_-2px_0_var(--color-red-400)]';

const Errors = ({ className = '' }: { className?: string }) => {
  const t = useTranslations('Contact.errors');

  return (
    <div className={className}>
      <Field.Error match="valueMissing" className={errorClasses}>
        {t('required')}
      </Field.Error>
      <Field.Error match="typeMismatch" className={errorClasses}>
        {t('invalidEmail')}
      </Field.Error>
    </div>
  );
};

type RowProps = {
  name: 'name' | 'email';
  label: string;
  type?: 'email';
  autoComplete: string;
  defaultValue?: string;
};

const Row = ({ name, label, type, autoComplete, defaultValue }: RowProps) => {
  return (
    <Field.Root
      name={name}
      className={`group grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 border-b border-fg/10 px-5 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:px-6 ${invalidClasses}`}
    >
      <Field.Label className="py-4.5 text-[15px] text-muted group-focus-within:text-fg">
        {label}
      </Field.Label>
      <Field.Control
        type={type}
        autoComplete={autoComplete}
        maxLength={LIMITS[name]}
        defaultValue={defaultValue}
        required
        className="w-full bg-transparent py-4.5 text-lg caret-accent outline-none"
      />
      <Errors className="col-start-2 -mt-2.5 pb-3 sm:col-start-3 sm:m-0 sm:p-0" />
    </Field.Root>
  );
};

export const ContactForm = () => {
  const t = useTranslations('Contact');
  const about = useTranslations('About');
  const [state, formAction, pending] = useActionState(sendMessage, {
    status: 'idle',
  });
  const [dismissed, setDismissed] = useState<typeof state | null>(null);
  const { status, fields: { name, email, message } = {} } = state;
  const sent = status === 'sent' && dismissed !== state;

  const formKey = dismissed ? 'again' : 'first';
  const formClasses = sent
    ? 'motion-safe:animate-send motion-reduce:opacity-0'
    : dismissed
      ? 'motion-safe:animate-swap'
      : '';
  const error =
    (status === 'invalid' || status === 'error') && t(`status.${status}`);
  const submitLabel = t(pending ? 'sending' : 'send');
  const onSubmitClick = (e: MouseEvent) => {
    if (pending) e.preventDefault();
  };
  const sendAnother = () => setDismissed(state);
  const confirmClasses = sent
    ? 'delay-300'
    : 'pointer-events-none translate-y-4 opacity-0';
  const confirmation = sent && (
    <>
      <svg aria-hidden viewBox="0 0 64 64" className="size-16">
        <circle cx="32" cy="32" r="32" className="fill-accent" />
        <path
          d="M20 33l8 8 16-17"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-bg [stroke-dasharray:30] motion-safe:animate-tick"
        />
      </svg>
      <p className="text-2xl font-medium">{t('status.sent')}</p>
      <button
        type="button"
        autoFocus
        onClick={sendAnother}
        className={`${linkClasses} text-muted transition-colors hover:text-fg`}
      >
        <span className={linkLabelClasses}>{t('sendAnother')}</span>
      </button>
    </>
  );

  return (
    <div className="grid">
      <div
        key={formKey}
        inert={sent}
        className={`col-start-1 row-start-1 origin-[85%_0] ${formClasses}`}
      >
        <BrowserWindow title={t('newMessage')}>
          <Form action={formAction}>
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 border-b border-fg/10 px-5 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:px-6">
              <span className="py-4.5 text-[15px] text-muted">{t('to')}</span>
              <span className="flex items-center gap-2.5 py-3.5 text-lg font-medium">
                <Image
                  src="/about/dawid-cutout.png"
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 rounded-full bg-accent object-cover"
                />
                {about('name')}
              </span>
            </div>
            <Row
              name="name"
              label={t('name')}
              autoComplete="name"
              defaultValue={name}
            />
            <Row
              name="email"
              label={t('email')}
              type="email"
              autoComplete="email"
              defaultValue={email}
            />
            <Field.Root
              name="message"
              className={`group px-5 pt-4 pb-2 sm:px-6 ${invalidClasses}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <Field.Label className="text-[15px] text-muted group-focus-within:text-fg">
                  {t('message')}
                </Field.Label>
                <Errors />
              </div>
              <Field.Control
                maxLength={LIMITS.message}
                defaultValue={message}
                required
                render={<textarea rows={7} />}
                className="mt-2 w-full resize-none bg-transparent text-lg leading-relaxed caret-accent outline-none"
              />
            </Field.Root>
            <input
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-fg/10 py-3.5 pr-3.5 pl-5 sm:pl-6">
              <p
                role="status"
                className="text-[15px] text-red-700 dark:text-red-400"
              >
                {error}
              </p>
              <button
                type="submit"
                aria-disabled={pending}
                onClick={onSubmitClick}
                className={`${buttonClasses} ml-auto aria-disabled:pointer-events-none aria-disabled:opacity-60`}
              >
                {submitLabel}
                <Arrow />
              </button>
            </div>
          </Form>
        </BrowserWindow>
      </div>
      <div
        aria-live="polite"
        className={`col-start-1 row-start-1 grid place-content-center justify-items-center gap-4 text-center transition-[opacity,translate] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${confirmClasses}`}
      >
        {confirmation}
      </div>
    </div>
  );
};

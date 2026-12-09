import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { locale as rootLocale } from 'next/root-params';
import { bindShortWords } from './polish-nbsp';
import { routing } from './routing';

export default getRequestConfig(async () => {
  const requested = await rootLocale();
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const { default: messages } = await import(`../../messages/${locale}.json`);
  return {
    locale,
    messages: locale === 'pl' ? bindShortWords(messages) : messages,
  };
});

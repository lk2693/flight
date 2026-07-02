import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['de', 'en', 'es', 'fr'],
  defaultLocale: 'de',
  localePrefix: 'as-needed', // /de/flights → /flights for default locale
});

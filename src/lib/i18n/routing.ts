import { defineRouting } from 'next-intl/routing';
export const routing = defineRouting({
  locales: ['vi', 'en'],
  defaultLocale: 'vi',
  localeDetection: false,
  localePrefix: 'always',
  // Page metadata and the sitemap share the canonical language URLs.
  alternateLinks: false,
});
export type Locale = (typeof routing.locales)[number];

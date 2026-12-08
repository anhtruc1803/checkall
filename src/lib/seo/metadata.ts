import type { Metadata } from 'next';
import { routing, type Locale } from '@/lib/i18n/routing';

export function localizedPageUrls(path: string): Record<Locale | 'x-default', string> {
  const site = (process.env.SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');
  const urls = { vi: `${site}/vi${path}`, en: `${site}/en${path}` };
  return { ...urls, 'x-default': urls[routing.defaultLocale] };
}

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const languages = localizedPageUrls(path);
  const canonical = languages[locale];
  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'Device Lab',
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    twitter: { card: 'summary', title, description },
  };
}

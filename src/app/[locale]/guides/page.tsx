import Link from '@/components/navigation/policy-link';
import { ArrowRight } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { guidePath, guides, guidesPath } from '@/lib/guides/content';
import type { Locale } from '@/lib/i18n/routing';
import { pageMetadata } from '@/lib/seo/metadata';
import styles from './guides.module.css';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guides' });
  return pageMetadata(locale, guidesPath, t('title'), t('description'));
}

export default async function GuidesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guides');
  return (
    <main id="main" className={`section ${styles.page}`} data-guide-index="true">
      <header className={styles.intro}>
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
      </header>
      <div className={styles.directory}>
        {guides.map(({ slug, copy }) => (
          <article key={slug} className={styles.card}>
            <h2>
              <Link className="text-link" href={`/${locale}${guidePath(slug)}`} prefetch={false}>
                {copy[locale].title}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </h2>
            <p>{copy[locale].description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

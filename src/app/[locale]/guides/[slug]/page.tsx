import Link from '@/components/navigation/policy-link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { guidePath, guides, guidesPath } from '@/lib/guides/content';
import type { Locale } from '@/lib/i18n/routing';
import { pageMetadata } from '@/lib/seo/metadata';
import { publishedTools, toolHref } from '@/lib/tools/registry';
import styles from '../guides.module.css';

type Props = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const copy = guides.find((guide) => guide.slug === slug)?.copy[locale];
  if (!copy) return {};
  return pageMetadata(locale, guidePath(slug), copy.title, copy.description);
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('guides');
  const copy = guide.copy[locale];
  const primary = publishedTools.find(({ id }) => id === guide.toolId)!;
  const extra = publishedTools.find(({ id }) => id === guide.extraToolId);
  return (
    <main id="main" className={`section ${styles.page}`} data-guide={slug}>
      <article className={styles.prose}>
        <Link className={`text-link ${styles.back}`} href={`/${locale}${guidesPath}`}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t('title')}
        </Link>
        <header className={styles.intro}>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
          <div className={styles.actions}>
            <Link
              className="button button-primary"
              href={toolHref(primary, locale)}
              prefetch={false}
            >
              {t('openTool', { tool: primary.copy[locale].name })}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {extra && (
              <Link
                className="button button-outline"
                href={toolHref(extra, locale)}
                prefetch={false}
              >
                {t('openTool', { tool: extra.copy[locale].name })}
              </Link>
            )}
          </div>
        </header>
        {copy.sections.map(({ heading, paragraphs, steps }) => (
          <section key={heading} className={styles.section}>
            <h2>{heading}</h2>
            {paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {steps && (
              <ol>
                {steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </article>
    </main>
  );
}

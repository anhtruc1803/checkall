import type { MetadataRoute } from 'next';
import { publishedTools as tools, categories } from '@/lib/tools/registry';
import { routing } from '@/lib/i18n/routing';
import { localizedPageUrls } from '@/lib/seo/metadata';
import { guidePath, guides, guidesPath } from '@/lib/guides/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/privacy',
    guidesPath,
    ...guides.map(({ slug }) => guidePath(slug)),
    ...categories.map((category) => `/${category}`),
    ...tools
      .filter((tool) => tool.status === 'published' && tool.seo.index)
      .map((tool) => `/${tool.category}/${tool.slug}`),
  ];
  return paths.flatMap((path) => {
    const languages = localizedPageUrls(path);
    return routing.locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
    }));
  });
}

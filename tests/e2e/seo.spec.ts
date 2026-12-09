import { expect, test } from '@playwright/test';

const pages = [
  { path: '', vi: 'Kiểm tra thiết bị online và tiện ích', en: 'Online Device Tests and Utilities' },
  { path: '/keyboard/tester', vi: 'Kiểm tra bàn phím online', en: 'Online Keyboard Tester' },
  {
    path: '/keyboard/vietnamese-typing',
    vi: 'Test tốc độ gõ tiếng Việt 60 giây',
    en: 'Vietnamese Typing Test in 60 Seconds',
  },
  {
    path: '/keyboard/chatter',
    vi: 'Kiểm tra phím bị lặp (Key Chatter)',
    en: 'Key Chatter Test for Double Typing',
  },
];

test('priority pages have unique VI/EN metadata and direct language alternates', async ({
  page,
  request,
}) => {
  test.setTimeout(90_000);
  const site = (process.env.SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');
  const descriptions = new Set<string>();
  for (const entry of pages) {
    for (const locale of ['vi', 'en'] as const) {
      const path = `/${locale}${entry.path}`;
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      expect(response?.headers().link ?? '').not.toContain('hreflang=');
      await expect(page).toHaveTitle(`${entry[locale]} | Device Lab`);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', site + path);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
      for (const language of ['vi', 'en', 'x-default']) {
        const destination = language === 'x-default' ? 'vi' : language;
        await expect(page.locator(`link[hreflang="${language}"]`)).toHaveAttribute(
          'href',
          `${site}/${destination}${entry.path}`,
        );
      }
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description?.length).toBeGreaterThan(60);
      descriptions.add(description!);
    }
  }
  expect(descriptions.size).toBe(8);

  await page.goto('/vi/keyboard/vietnamese-typing?challenge=morning-v1');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${site}/vi/keyboard/vietnamese-typing`,
  );
  const response = await request.get('/sitemap.xml');
  expect(response.ok()).toBe(true);
  const rows = await page.evaluate(
    (xml) => {
      const document = new DOMParser().parseFromString(xml, 'application/xml');
      return Array.from(document.getElementsByTagName('url'), (row) => ({
        url: row.getElementsByTagName('loc')[0].textContent,
        alternates: Object.fromEntries(
          Array.from(row.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'link'), (link) => [
            link.getAttribute('hreflang'),
            link.getAttribute('href'),
          ]),
        ),
      }));
    },
    await response.text(),
  );
  const locations = new Set(rows.map(({ url }) => url));
  expect(rows).toHaveLength(134);
  expect(locations.size).toBe(134);
  expect(rows.filter(({ url }) => /\/(vi|en)\/guides(?:\/|$)/.test(url ?? ''))).toHaveLength(8);
  for (const { url, alternates } of rows) {
    expect(url).toMatch(/^https?:\/\/[^/]+\/(vi|en)(\/|$)/);
    expect(url).not.toMatch(/\/admin\/|[?#]/);
    const path = new URL(url!).pathname.slice(3);
    expect(alternates).toEqual({
      vi: `${site}/vi${path}`,
      en: `${site}/en${path}`,
      'x-default': `${site}/vi${path}`,
    });
    expect(locations.has(alternates.vi)).toBe(true);
    expect(locations.has(alternates.en)).toBe(true);
  }
});

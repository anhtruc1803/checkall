import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const entries = [
  { slug: 'vietnamese-touch-typing', tool: 'vietnamese-typing', topic: /10 ngón|touch typing/i },
  { slug: 'evkey-dd-backspace', tool: 'tester', topic: /(?:EVKey.*dd|dd.*EVKey).*Backspace/i },
  { slug: 'key-chatter-vs-auto-repeat', tool: 'chatter', topic: /gõ đúp|key chatter/i },
];

test('guides are discoverable and link back to the correct localized tools', async ({ page }) => {
  test.setTimeout(120_000);
  const site = (process.env.SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');
  for (const locale of ['vi', 'en'] as const) {
    const other = locale === 'vi' ? 'en' : 'vi';
    const indexPath = `/${locale}/guides`;
    await page.goto(`/${locale}`);
    await page.locator(`footer a[href="${indexPath}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${indexPath}$`));
    await expect(page.locator('main')).toHaveAttribute('data-guide-index', 'true');
    await expect(page.locator('main article')).toHaveCount(3);
    for (const { slug, tool, topic } of entries) {
      const path = `${indexPath}/${slug}`;
      const toolPath = `/${locale}/keyboard/${tool}`;
      const link = page.locator(`main a[href="${path}"]`);
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator('main')).toHaveAttribute('data-guide', slug);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(topic);
      await expect(page.locator('main article h2')).toHaveCount(3);
      const canonical = page.locator('link[rel="canonical"]');
      const alternate = page.locator(`link[rel="alternate"][hreflang="${other}"]`);
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute('href', site + path);
      await expect(alternate).toHaveCount(1);
      await expect(alternate).toHaveAttribute('href', `${site}/${other}/guides/${slug}`);
      await expect(page.locator(`header a[href="/${other}/guides/${slug}"]`)).toBeVisible();
      await page.locator(`main a[href="${toolPath}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${toolPath}$`));
      await expect(page.locator(`main a[href="${path}"]`)).toBeVisible();
      await page.goto(indexPath);
    }
  }
  expect((await page.goto('/vi/guides/missing-article'))?.status()).toBe(404);
});

test('guide layouts fit a narrow viewport and pass automated checks in both themes', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  for (const path of ['/vi/guides', '/en/guides/evkey-dd-backspace']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    for (const theme of ['dark', 'light']) {
      if (theme === 'light') {
        await page.locator('.header-actions button[aria-label]').last().click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      expect(
        (
          await new AxeBuilder({ page })
            .include('main')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
            .analyze()
        ).violations,
      ).toEqual([]);
    }
    await page.locator('.header-actions button[aria-label]').last().click();
  }
});

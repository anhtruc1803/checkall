import { test, expect } from '@playwright/test';
import { publishedTools as tools } from '../../src/lib/tools/registry';
test('homepage, discovery and locale-preserving navigation', async ({ page }) => {
  await page.goto('/vi');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kiểm tra thiết bị');
  const deviceOverview = page.getByRole('region', { name: 'Thiết bị của bạn', exact: true });
  const deviceDetails = deviceOverview.getByRole('button', { name: 'Chi tiết', exact: true });
  const refreshStatus = deviceOverview.getByText('Chưa đo', { exact: true });
  await expect(refreshStatus).toBeHidden();
  await deviceDetails.click();
  await expect(refreshStatus).toBeVisible();
  await deviceDetails.click();
  await page.getByRole('textbox', { name: 'Tìm kiếm công cụ' }).fill('ppi');
  await expect(page.locator('.catalog-item')).toHaveCount(1);
  await page.locator('.catalog-item').click();
  await expect(page).toHaveURL(/\/vi\/screen\/ppi$/);
  await page.getByRole('link', { name: 'Chuyển sang tiếng Anh' }).click();
  await expect(page).toHaveURL(/\/en\/screen\/ppi$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('PPI calculator');
});
test('theme persists and mobile layout fits', async ({ page }) => {
  await page.goto('/vi');
  await page.getByRole('button', { name: 'Đổi giao diện sáng/tối' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  for (const width of [340, 375, 414, 768]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
});
test('all 104 published tool routes have localized content', async ({ request }) => {
  expect(tools.filter((tool) => tool.phase === 1)).toHaveLength(21);
  expect(tools).toHaveLength(52);
  test.setTimeout(180000);
  for (const locale of ['vi', 'en'] as const) {
    for (const tool of tools) {
      const response = await request.get(`/${locale}/${tool.category}/${tool.slug}`);
      expect(response.status()).toBe(200);
      const html = await response.text();
      expect(html).toContain(tool.copy[locale].name);
      expect(html).toContain('rel="canonical"');
    }
  }
});

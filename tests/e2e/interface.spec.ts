import { test, expect } from '@playwright/test';
import { categories, publishedTools } from '../../src/lib/tools/registry';
import AxeBuilder from '@axe-core/playwright';
import vi from '../../src/messages/vi.json';
import en from '../../src/messages/en.json';

test('circuit sparks change tracks and colors, can be stopped, and respect motion preferences', async ({
  page,
}) => {
  const backdrop = page.locator('[data-circuit-backdrop]');
  const corners = backdrop.locator('[data-circuit-corner]');
  const spark = backdrop.locator('[data-circuit-spark]').first();

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/vi');
  await page.waitForLoadState('networkidle');
  await expect(backdrop).toHaveAttribute('aria-hidden', 'true');
  await expect(backdrop).toHaveCSS('pointer-events', 'none');
  await expect(corners).toHaveCount(2);
  for (const corner of await corners.all()) {
    const tracks = await corner
      .locator('[data-circuit-track]')
      .evaluateAll((paths) => paths.map((path) => path.getAttribute('d')));
    const sparks = await corner
      .locator('[data-circuit-spark]')
      .evaluateAll((paths) => paths.map((path) => path.getAttribute('d')));
    expect(tracks).toHaveLength(12);
    expect(sparks).toHaveLength(2);
    expect(tracks).toEqual(expect.arrayContaining(sparks));
  }
  await expect(spark).toHaveCSS('animation-iteration-count', 'infinite');
  const frames = await spark.evaluate(async (path) => {
    const [current] = path.getAnimations();
    current.pause();
    await current.ready;
    return [600, 1750, 3450, 6600].map((time) => {
      current.currentTime = time;
      const { strokeDashoffset, opacity, stroke } = getComputedStyle(path);
      return { strokeDashoffset, opacity, stroke };
    });
  });
  expect(frames[0].strokeDashoffset).not.toBe(frames[1].strokeDashoffset);
  expect(frames[1].opacity).toBe('1');
  expect(frames[3].opacity).toBe('0');
  expect(new Set(frames.slice(0, 3).map(({ stroke }) => stroke)).size).toBe(3);

  for (let iteration = 1; iteration <= 2; iteration += 1) {
    const previous = (await spark.getAttribute('d'))!;
    await spark.evaluate(
      (path, nextTime) => {
        const [current] = path.getAnimations();
        current.currentTime = nextTime;
        current.play();
      },
      iteration * 7200 - 125,
    );
    await expect(spark).not.toHaveAttribute('d', previous);
    const current = (await spark.getAttribute('d'))!;
    await expect(spark.locator('..').locator('[data-circuit-trail]')).toHaveAttribute('d', current);
    const tracks = await corners
      .first()
      .locator('[data-circuit-track]')
      .evaluateAll((paths) => paths.map((path) => path.getAttribute('d')));
    expect(tracks).toContain(current);
  }

  await page.getByRole('button', { name: vi.homeDiscovery.pauseCircuit }).press('Space');
  await expect(spark).toHaveCSS('animation-name', 'none');
  await expect(spark).toHaveCSS('opacity', '0');
  await page.getByRole('button', { name: vi.homeDiscovery.playCircuit }).press('Space');
  await expect(spark).toHaveCSS('animation-iteration-count', 'infinite');

  await page.goto('/en');
  const stop = page.getByRole('button', { name: en.homeDiscovery.pauseCircuit });
  await expect(stop).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(spark).toHaveCSS('opacity', '0');
  await expect(spark).toHaveCSS('animation-name', 'none');
  await expect(backdrop).toBeVisible();
  await expect(stop).toBeHidden();
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  await page.goto('/en/utilities');
  await expect(spark).toHaveCSS('animation-iteration-count', '1');
  const selectedTheme = await page.locator('html').getAttribute('data-theme');
  const dark = await backdrop.evaluate((layer) =>
    getComputedStyle(layer).getPropertyValue('--color-backdrop-spark'),
  );
  await page.getByRole('button', { name: 'Toggle light/dark theme' }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', selectedTheme ?? 'dark');
  await expect(backdrop).not.toHaveCSS('--color-backdrop-spark', dark);

  await page.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' });
  if (await page.evaluate(() => matchMedia('(forced-colors: active)').matches)) {
    await expect(backdrop).toBeHidden();
  }
});

test('category shortcuts and clear search preserve the selected group in both locales', async ({
  page,
}) => {
  test.setTimeout(60000);
  for (const locale of ['vi', 'en']) {
    await page.goto(`/${locale}`);
    const captionVisible = await page.locator('.brand-caption').isVisible();
    await expect(page.locator('.brand')).toHaveAccessibleName(
      captionVisible
        ? locale === 'vi'
          ? 'Device Lab Hiểu rõ. Kiểm tra thật.'
          : 'Device Lab Real tests. Clear insights.'
        : 'Device Lab',
    );
    for (const theme of ['light', 'dark']) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      expect(
        (
          await new AxeBuilder({ page })
            .withRules(['label-content-name-mismatch', 'color-contrast'])
            .analyze()
        ).violations,
      ).toEqual([]);
    }
    const shortcuts = page.locator('.category-rail a');
    await expect(shortcuts).toHaveCount(categories.length);
    for (const category of categories) {
      const shortcut = page.locator(`.category-shortcut[data-category="${category}"]`);
      await expect(shortcut).toHaveAttribute('href', `/${locale}/${category}`);
      await expect(shortcut.locator('.category-count')).toHaveText(
        String(publishedTools.filter((tool) => tool.category === category).length),
      );
    }
    const camera = page
      .locator('.filters button')
      .filter({ has: page.locator('svg.lucide-camera') });
    await expect(camera).toBeEnabled();
    await camera.click();
    await expect(page.locator('.catalog-item')).toHaveCount(3);
    await page.locator('#catalog-search').fill('no-such-tool');
    await expect(page.locator('.catalog-item')).toHaveCount(0);
    await expect(page.locator('.catalog-result-count')).toContainText('0');
    await page
      .getByRole('button', {
        name: locale === 'vi' ? 'Xóa từ khóa tìm kiếm' : 'Clear search query',
      })
      .click();
    await expect(camera).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.catalog-item')).toHaveCount(3);
    await page.locator('.catalog-item').first().click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/camera/`));
  }
});

test('device summary, quick search and problem shortcuts appear on the first mobile screen in both locales', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 664 });
  for (const locale of ['vi', 'en'] as const) {
    const messages = locale === 'vi' ? vi : en;
    await page.goto(`/${locale}`);
    const search = page.getByRole('search', { name: messages.homeDiscovery.searchLabel });
    const input = search.getByRole('searchbox', { name: messages.homeDiscovery.searchLabel });
    await expect(input).toBeEnabled();
    await expect(input).toBeInViewport();
    const overview = page.getByRole('region', { name: messages.overview, exact: true });
    await expect(overview).toBeInViewport({ ratio: 1 });
    const viewport = await page.evaluate(() => `${innerWidth} × ${innerHeight}`);
    await expect(
      overview.getByText(messages.viewportSize, { exact: true }).locator('..').locator('dd'),
    ).toHaveText(viewport);
    await expect(page.locator('#problem-title')).toBeInViewport();
    await expect(page.locator('#by-problem [data-primary="true"]').first()).toBeInViewport();
    const details = overview.getByRole('button', { name: messages.homeDiscovery.deviceDetails });
    await expect(details).toHaveAttribute('aria-expanded', 'false');
    await details.press('Enter');
    await expect(details).toHaveAttribute('aria-expanded', 'true');
    await expect(overview.getByText(messages.notTested, { exact: true })).toBeVisible();
    await details.press('Enter');
    await expect(overview.getByText(messages.notTested, { exact: true })).toBeHidden();
    await input.fill('nothing-matches-xyz');
    await expect(search.getByRole('status')).toHaveText(messages.homeDiscovery.noResults);
    await search.getByRole('button', { name: messages.homeDiscovery.clear }).click();
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('');
    await input.fill(locale === 'vi' ? 'phim bi lap' : 'keys keep repeating');
    await expect(search.getByRole('link')).toHaveCount(2);
    await expect(search.locator(`a[href="/${locale}/keyboard/chatter"]`)).toBeVisible();
    await input.press('ArrowDown');
    await expect(search.getByRole('link').first()).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`/${locale}/keyboard/`));
    await expect(page.locator('.keyboard-capture')).toHaveAttribute('data-active', 'false');
  }
});

test('main navigation separates devices and utilities and supports keyboard dismissal', async ({
  page,
}) => {
  await page.goto('/vi');
  const nav = page.getByRole('navigation', { name: vi.homeDiscovery.navigation });
  const trigger = nav.getByRole('button', { name: vi.toolGroups['device-tests'] });
  const utilities = nav.getByRole('link', { name: vi.utilities });
  const devices = page.locator('#device-nav');
  await expect(utilities).toHaveAttribute('href', '/vi/utilities');
  await expect(devices).toBeHidden();
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(devices.getByRole('link')).toHaveCount(8);
  await page.keyboard.press('Tab');
  await expect(devices.getByRole('link').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(devices).toBeHidden();
  await trigger.click();
  await page.mouse.click(4, 4);
  await expect(devices).toBeHidden();
  await trigger.click();
  await devices.getByRole('link').last().focus();
  await page.keyboard.press('Tab');
  await expect(utilities).toBeFocused();
  await expect(devices).toBeHidden();
  await trigger.click();
  await devices.locator('a[href="/vi/camera"]').click();
  await expect(page).toHaveURL(/\/vi\/camera$/);
  await expect(trigger).toHaveAttribute('data-current', 'true');
  await expect(devices).toBeHidden();
  await utilities.click();
  await expect(page).toHaveURL(/\/vi\/utilities$/);
  await expect(utilities).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.catalog-item')).toHaveCount(10);
  await page.getByRole('link', { name: `EN — ${vi.language}` }).click();
  await expect(page).toHaveURL(/\/en\/utilities$/);
  await expect(
    page
      .getByRole('navigation', { name: en.homeDiscovery.navigation })
      .getByRole('link', { name: en.utilities }),
  ).toHaveAttribute('aria-current', 'page');
  const dialog = page.getByRole('dialog', { name: en.searchLabel });
  const dialogInput = dialog.getByRole('textbox');
  await page.getByRole('button', { name: `${en.searchLabel} ⌘K`, exact: true }).click();
  await expect(dialogInput).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await page.keyboard.press('Control+k');
  await expect(dialogInput).toBeFocused();
  await dialogInput.fill('percentage');
  await expect(dialog.locator('a[href="/en/utilities/percentage"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('homepage links open the typing contest and move focus to the weekly board', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  for (const locale of ['vi', 'en'] as const) {
    const messages = locale === 'vi' ? vi : en;
    const { typing } = messages.homeDiscovery;
    const path = `/${locale}/keyboard/vietnamese-typing?challenge=morning-v1`;
    await page.goto(`/${locale}`);
    const spotlight = page.getByRole('region', { name: typing.title });
    await expect(spotlight.getByRole('link', { name: typing.start })).toHaveAttribute('href', path);
    const ranking = spotlight.getByRole('link', { name: typing.ranking });
    await ranking.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(`${path}#typing-public-ranking`);
    const board = page.getByRole('region', { name: messages.typing.competition.public.heading });
    await expect(board).toBeFocused();
    await expect(board.getByRole('heading')).toBeInViewport();
  }
});

const reflowTargets =
  '.brand, .header-actions, .primary-nav button, .primary-nav > a, #device-nav, #device-nav a, #main h1, [role="search"], #by-problem a, [data-circuit-motion], .category-shortcut, .filter, .catalog-item, .searchbox, [aria-labelledby="home-device-title"] dl > div';

test('discovery controls reflow across sizes, languages and themes', async ({ page }) => {
  test.setTimeout(120000);
  for (const locale of ['vi', 'en']) {
    await page.goto(`/${locale}`);
    await expect(page.locator('#catalog-search')).toBeEnabled();
    for (const theme of ['dark', 'light']) {
      if ((await page.locator('html').getAttribute('data-theme')) !== theme)
        await page
          .getByRole('button', {
            name: locale === 'vi' ? 'Đổi giao diện sáng/tối' : 'Toggle light/dark theme',
          })
          .click();
      for (const width of [320, 375, 414, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.locator('[aria-controls="device-nav"]').click();
        const overflow = await page.locator(reflowTargets).evaluateAll((elements) =>
          elements
            .filter((element) => {
              const rect = element.getBoundingClientRect();
              return (
                rect.width > 0 &&
                (rect.left < -1 ||
                  rect.right > innerWidth + 1 ||
                  element.scrollWidth > element.clientWidth + 1)
              );
            })
            .map((element) => element.className),
        );
        expect(overflow, `${locale}/${theme}/${width}`).toEqual([]);
        await page.locator('[aria-controls="device-nav"]').click();
      }
    }
  }
});

test('discovery remains usable with reduced motion and enlarged text', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/vi');
  await expect(page.locator('#catalog-search')).toBeEnabled();
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  await page.locator('[aria-controls="device-nav"]').click();
  const overflow = await page.locator(reflowTargets).evaluateAll((elements) =>
    elements
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return (
          rect.left < -1 ||
          rect.right > innerWidth + 1 ||
          element.scrollWidth > element.clientWidth + 1
        );
      })
      .map((element) => element.className),
  );
  expect(overflow).toEqual([]);
  await page.locator('[aria-controls="device-nav"]').click();
  await page.locator('#catalog-search').fill('ppi');
  await expect(page.locator('.catalog-item')).toHaveCount(1);
  await page.getByRole('button', { name: 'Xóa từ khóa tìm kiếm' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#catalog-search')).toBeFocused();
  await expect(page.locator('.catalog-item')).toHaveCount(publishedTools.length);
  expect(
    await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior),
  ).toBe('auto');
});

test('homepage keeps readings and category accessibility with the studio illustration removed', async ({
  page,
}) => {
  test.setTimeout(60000);
  for (const locale of ['vi', 'en']) {
    await page.goto(`/${locale}`);
    await expect(page.locator('#catalog-search')).toBeEnabled();
    const messages = locale === 'vi' ? vi : en;
    await expect(page.getByText('DEVICE LAB / STUDIO', { exact: true })).toHaveCount(0);
    await expect(page.locator('.category-art')).toHaveCount(categories.length);
    for (const svg of await page.locator('.category-art').all())
      await expect(svg).toHaveAttribute('aria-hidden', 'true');
    const overview = page.getByRole('region', { name: messages.overview, exact: true });
    await overview.getByRole('button', { name: messages.homeDiscovery.deviceDetails }).click();
    const refresh = overview
      .getByText(messages.refresh, { exact: true })
      .locator('..')
      .locator('dd');
    await expect(refresh).toHaveText(messages.notTested);
    for (const theme of ['light', 'dark']) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      expect(
        (
          await new AxeBuilder({ page })
            .include('.category-rail')
            .include('[aria-labelledby="home-device-title"]')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
            .analyze()
        ).violations,
      ).toEqual([]);
    }
  }
});

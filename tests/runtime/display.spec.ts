/** 深浅色切换按钮与「主题设定」（配色、高对比模式）：切换、记住选择、跟随系统、几处控件状态一致 */
import { expect, test, type Page } from '@playwright/test';

const PAGE = '/recipes/pages/console.html';
const theme = '[data-bd-display="theme"]';
const settings = '[data-bd-display="settings"]';
const contrast = '[data-bd-display="contrast"]';

async function open(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1380, height: 900 });
  await page.goto(PAGE);
  await page.evaluate(() => localStorage.removeItem('bd-display'));
  await page.reload();
  await page.waitForTimeout(300);
}

const attr = (page: Page, name: string) =>
  page.evaluate((n) => document.documentElement.getAttribute(n), name);

async function openSettings(page: Page): Promise<void> {
  await page.locator(`${settings} [data-part="trigger"]`).click();
  await expect(page.locator(`${settings} [data-part="panel"]`)).toBeVisible();
}

test('深浅色按钮：点一下切换，图标换成太阳，刷新后保持；主题设定里的配色跟着变', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await open(page);
  const btn = page.locator(theme);
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  expect(await attr(page, 'data-theme')).toBeNull();

  await btn.click();
  expect(await attr(page, 'data-theme')).toBe('dark');
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await expect(btn.locator('svg').nth(0)).toBeHidden();
  await expect(btn.locator('svg').nth(1)).toBeVisible();

  await page.reload();
  expect(await attr(page, 'data-theme')).toBe('dark');
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await openSettings(page);
  await expect(page.locator('[data-bd-display="scheme"] [aria-checked="true"]')).toHaveAttribute(
    'data-value',
    'dark',
  );

  // 选「跟随系统」：去掉 data-theme，深浅色按钮回到系统的浅色
  await page.locator('[data-bd-display="scheme"] [data-value="system"]').click();
  expect(await attr(page, 'data-theme')).toBeNull();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate(() => localStorage.getItem('bd-display'))).toBe('{}');
});

test('高对比模式：开关写 data-contrast 并记住；没选过时跟随系统的「增强对比度」', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', contrast: 'no-preference' });
  await open(page);
  await openSettings(page);
  const sw = page.locator(contrast);
  await expect(sw).toHaveAttribute('aria-checked', 'false');

  await sw.click();
  expect(await attr(page, 'data-contrast')).toBe('more');
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  // 高对比模式的颜色真的生效了：主色换成 4.5:1 的那一档
  expect(
    await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--bd-primary')
        .trim()
        .toLowerCase(),
    ),
  ).toBe('#ad6256');
  await page.reload();
  expect(await attr(page, 'data-contrast')).toBe('more');

  // 系统开着「增强对比度」、用户没选过：开关显示为打开；用户关掉后记住「关」
  await page.evaluate(() => localStorage.removeItem('bd-display'));
  await page.emulateMedia({ contrast: 'more' });
  await page.reload();
  expect(await attr(page, 'data-contrast')).toBeNull();
  await openSettings(page);
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await sw.click();
  expect(await attr(page, 'data-contrast')).toBe('normal');
  await page.reload();
  expect(await attr(page, 'data-contrast')).toBe('normal');
});

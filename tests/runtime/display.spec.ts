/** 深浅色切换按钮与「主题设定」（配色、主题色、高对比模式）：切换、记住选择、跟随系统、几处控件状态一致 */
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

  // 高对比模式只占一行：点「高对比模式」几个字也能切换
  await openSettings(page);
  await page.locator(`${settings} [data-part="row"]`).click({ position: { x: 12, y: 8 } });
  expect(await attr(page, 'data-contrast')).toBe('more');
  await expect(sw).toHaveAttribute('aria-checked', 'true');
});

test('主题色：色条写 data-accent 并记住；只换主色这一组，深色和高对比模式下也是这个主题色', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', contrast: 'no-preference' });
  await open(page);
  const v = (name: string) =>
    page.evaluate(
      (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim().toLowerCase(),
      name,
    );
  const set = (theme: string | null, contrastValue: string | null) =>
    page.evaluate(
      ([t, c]) => {
        const r = document.documentElement;
        if (t) r.dataset.theme = t;
        else delete r.dataset.theme;
        if (c) r.dataset.contrast = c;
        else delete r.dataset.contrast;
      },
      [theme, contrastValue],
    );
  const picker = page.locator('[data-bd-display="accent"]');
  const canvas = await v('--bd-canvas');
  const sand = await v('--bd-sand-solid');
  expect(await v('--bd-primary')).toBe('#cb7868');

  await openSettings(page);
  await expect(picker.locator('[aria-checked="true"]')).toHaveAttribute('data-value', 'blush');
  const bg = (value: string) =>
    picker.locator(`[data-value="${value}"]`).evaluate((e) => getComputedStyle(e).backgroundColor);
  const width = (value: string) =>
    picker.locator(`[data-value="${value}"]`).evaluate((e) => e.getBoundingClientRect().width);
  // 没选中的块是各个主题色自己的颜色，不跟着当前主题色变
  expect(await bg('teal')).toBe('rgb(0, 147, 147)');

  await picker.locator('[data-value="ocean"]').click();
  expect(await attr(page, 'data-accent')).toBe('ocean');
  await expect(picker.locator('[aria-checked="true"]')).toHaveAttribute('data-value', 'ocean');
  // 选中的块是当前的主按钮色，变宽
  expect(await bg('ocean')).toBe('rgb(0, 130, 192)');
  await expect.poll(async () => (await width('ocean')) / (await width('teal'))).toBeGreaterThan(2);
  // 键盘：只有选中的块能 Tab 进入，方向键选下一个
  await expect(picker.locator('[tabindex="0"]')).toHaveAttribute('data-value', 'ocean');
  await picker.locator('[data-value="ocean"]').focus();
  await page.keyboard.press('ArrowRight');
  expect(await attr(page, 'data-accent')).toBe('teal');
  await page.keyboard.press('ArrowLeft');
  expect(await attr(page, 'data-accent')).toBe('ocean');
  expect(await v('--bd-primary')).toBe('#0082c0');
  expect(await v('--bd-blush-soft')).toBe('#dfeffb');
  // 灰色和状态色不变
  expect(await v('--bd-canvas')).toBe(canvas);
  expect(await v('--bd-sand-solid')).toBe(sand);

  await page.reload();
  expect(await attr(page, 'data-accent')).toBe('ocean');
  // 深色、高对比、深色高对比：都是海蓝那一档，不会漏回雾粉
  await set('dark', null);
  expect(await v('--bd-primary')).toBe('#1a95d8');
  await set('light', 'more');
  expect(await v('--bd-primary')).toBe('#007bb5');
  await set('dark', 'more');
  expect(await v('--bd-primary')).toBe('#007bb5');
  expect(await v('--bd-blush-soft')).toBe('#1e2a33');
  await set(null, null);

  // 选回雾粉
  await openSettings(page);
  await picker.locator('[data-value="blush"]').click();
  expect(await attr(page, 'data-accent')).toBe('blush');
  expect(await v('--bd-primary')).toBe('#cb7868');
});

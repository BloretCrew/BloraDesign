/**
 * 视觉回归：示例整页（recipes/pages/）逐场景截图，和上一次确认过的截图（基准）比对。
 *
 * - 浅色：1380 / 1024 / 375 三档；深色、高对比浅色、高对比深色：1380
 * - 基准在 tests/__screens__/<平台>/。CI（Linux）的基准提交在仓库里；
 *   本机（macOS）的中文字体和 Linux 不同，基准只留在本机（.gitignore），第一次运行时生成
 * - 有意改了外观：本机 `pnpm screens:update` 更新本机基准；
 *   Linux 基准在 GitHub Actions 里手动运行「更新截图基准」，再 `pnpm screens:pull` 拉回来提交
 * - 失败时 test-results/ 里有 expected / actual / diff 三张图
 *
 * 只跑一页：pnpm exec playwright test tests/visual/screens.spec.ts -g "console"
 */
import { expect, test, type Page } from '@playwright/test';

// 截图时隐藏文字光标这类出现时机不定、与外观无关的东西
const QUIET = `* { caret-color: transparent !important; }`;

const scenes = (page: string, list: string[]) => list.map((scene) => ({ page, scene }));

const SCENES: { page: string; scene?: string }[] = [
  { page: 'home' },
  ...scenes('console', ['start', 'overview', 'list', 'detail', 'settings']),
  ...scenes('billing', ['plans', 'usage', 'invoices', 'payment']),
  ...scenes('team', ['board', 'inbox', 'schedule', 'profile']),
  ...scenes('docs', ['help', 'article', 'changelog', 'search']),
  { page: 'components' },
];

type Look = { name: string; width: number; dark: boolean; contrast: boolean };
const LOOKS: Look[] = [
  { name: '1380', width: 1380, dark: false, contrast: false },
  { name: '1024', width: 1024, dark: false, contrast: false },
  { name: '375', width: 375, dark: false, contrast: false },
  { name: '1380-dark', width: 1380, dark: true, contrast: false },
  { name: '1380-contrast', width: 1380, dark: false, contrast: true },
  { name: '1380-dark-contrast', width: 1380, dark: true, contrast: true },
];

async function open(page: Page, s: (typeof SCENES)[number], look: Look): Promise<void> {
  await page.setViewportSize({ width: look.width, height: 900 });
  await page.emulateMedia({
    colorScheme: look.dark ? 'dark' : 'light',
    contrast: look.contrast ? 'more' : 'no-preference',
  });
  // 页面里按今天显示的日期（日历、「x 天前」）固定下来
  await page.clock.setFixedTime(new Date('2026-11-18T10:00:00+08:00'));
  await page.goto(`/recipes/pages/${s.page}.html`);
  await page.addStyleTag({ content: QUIET });
  if (s.scene)
    await page.evaluate((n) => (window as unknown as { go: (n: string) => void }).go(n), s.scene);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  await page.mouse.move(0, 0);
}

for (const look of LOOKS) {
  for (const s of SCENES) {
    const name = `${s.page}${s.scene ? `-${s.scene}` : ''}@${look.name}`;
    test(`截图：${name}`, async ({ page }) => {
      test.setTimeout(60_000);
      await open(page, s, look);
      await expect(page).toHaveScreenshot(`${name}.png`, {
        fullPage: true,
        animations: 'disabled',
        caret: 'hide',
        // 同一个浏览器截两次，模糊投影、抗锯齿边缘会有极小的抖动（每个通道差一两个值，最多二十来个像素）。
        // threshold 0.02 + 60 个像素：放过这种抖动；主色深一档（约 2600 像素）会报出来，输入框圆角改 2px 在高对比截图里报出来
        // （默认外观的输入框和格子底色几乎一样，圆角差两像素肉眼也看不出）。
        // 默认的 0.2 太宽，主色深一两档也看不出来
        threshold: 0.02,
        maxDiffPixels: 60,
      });
    });
  }
}

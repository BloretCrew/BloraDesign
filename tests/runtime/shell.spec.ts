/** 构图层与运行时：圆角规则、编号、选中滑块、侧栏收起、滚动滑块、段落末尾不留孤字 */
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { expect, test, type Page } from '@playwright/test';
import { settled } from './animations';

const PAGE = '/recipes/patterns/console-overview.html';
const WIDTHS = [
  [1380, 900],
  [1024, 800],
  [375, 812],
] as const;

async function open(page: Page, width: number, height: number): Promise<void> {
  await page.setViewportSize({ width, height });
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
}

/**
 * CI 上的 Linux WebKit 负载高时会跳过动画的中间帧（本机的 WebKit 不会），
 * 逐帧采样「是否连续滑动」的断言在那里不做；起点、终点照样检查
 */
const dropsFrames = (browserName: string): boolean => !!process.env.CI && browserName === 'webkit';

/** 选中滑块与当前项的位置、尺寸、圆角是否完全重合 */
async function glideOffset(page: Page): Promise<number[]> {
  return page.evaluate(() => {
    const g = document.querySelector('.bd-rail > [data-part="glide"]')!.getBoundingClientRect();
    const a = document.querySelector('.bd-rail [aria-current="page"]')!.getBoundingClientRect();
    return [g.x - a.x, g.y - a.y, g.width - a.width, g.height - a.height].map(
      (v) => Math.round(v * 10) / 10,
    );
  });
}

for (const [width, height] of WIDTHS) {
  test.describe(`${width}px`, () => {
    test('格子圆角：两侧都没有相邻格子的角是外角 20，否则是缝角 6', async ({ page }) => {
      await open(page, width, height);
      const wrong = await page.evaluate(() => {
        const out: string[] = [];
        document.querySelectorAll('.bd-mosaic').forEach((mosaic, mi) => {
          const tiles = [
            ...mosaic.querySelectorAll(':scope > .bd-tile, :scope > .bd-stack > .bd-tile'),
          ];
          const boxes = tiles.map((t) => t.getBoundingClientRect());
          const near = (a: number, b: number) => Math.abs(a - b) <= 7;
          const overlapX = (a: DOMRect, b: DOMRect) =>
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1;
          const overlapY = (a: DOMRect, b: DOMRect) =>
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
          boxes.forEach((r, i) => {
            const others = boxes.filter((_, j) => j !== i);
            const left = others.some((o) => near(o.right, r.left) && overlapY(o, r));
            const right = others.some((o) => near(o.left, r.right) && overlapY(o, r));
            const above = others.some((o) => near(o.bottom, r.top) && overlapX(o, r));
            const below = others.some((o) => near(o.top, r.bottom) && overlapX(o, r));
            const expect = {
              TopLeft: !left && !above,
              TopRight: !right && !above,
              BottomRight: !right && !below,
              BottomLeft: !left && !below,
            };
            const cs = getComputedStyle(tiles[i]!);
            for (const [corner, outer] of Object.entries(expect)) {
              const actual = cs.getPropertyValue(
                `border-${corner
                  .replace(/([A-Z])/g, '-$1')
                  .toLowerCase()
                  .slice(1)}-radius`,
              );
              const want = outer ? '20px' : '6px';
              if (actual !== want)
                out.push(`第 ${mi + 1} 行第 ${i + 1} 格 ${corner}: ${actual}，应为 ${want}`);
            }
          });
        });
        return out;
      });
      expect(wrong).toEqual([]);
    });

    test('选中滑块与当前导航项完全重合', async ({ page }) => {
      await open(page, width, height);
      // 过渡结束后对齐；机器负载高时过渡可能晚一点结束，所以轮询等待
      await expect.poll(() => glideOffset(page), { timeout: 2000 }).toEqual([0, 0, 0, 0]);
    });
  });
}

test('编号：每行第一个有标题的格子 01、02，同一行其他格子 1B、2B', async ({ page }) => {
  await open(page, 1380, 900);
  const kinds = await page.evaluate(() =>
    [...document.querySelectorAll('.bd-head > h2')].map(
      (h) => getComputedStyle(h, '::before').content,
    ),
  );
  expect(kinds).toEqual([
    'counter(bd-row, decimal-leading-zero)',
    'counter(bd-row) counter(bd-cell, upper-alpha)',
    'counter(bd-row, decimal-leading-zero)',
    'counter(bd-row) counter(bd-cell, upper-alpha)',
  ]);
});

test('点击导航项：aria-current 移过去，选中滑块连续滑到新位置', async ({ page }) => {
  await open(page, 1380, 900);
  const events: string[] = [];
  await page.exposeFunction('logEvent', (t: string) => events.push(t));
  await page.evaluate(() =>
    document.addEventListener('bd-change', (e) =>
      (window as unknown as { logEvent: (t: string) => void }).logEvent(
        (e as CustomEvent).detail.item.textContent.trim(),
      ),
    ),
  );
  await page.locator('.bd-rail button:not([data-part])', { hasText: '实例' }).click();
  await expect(page.locator('.bd-rail [aria-current="page"]')).toHaveText(/实例/);
  // 过渡中：滑块还在路上
  const mid = await page.evaluate(
    () =>
      getComputedStyle(document.querySelector('.bd-rail > [data-part="glide"]')!)
        .transitionProperty,
  );
  expect(mid).toContain('transform');
  // 过渡结束后对齐；机器负载高时过渡可能晚一点结束，所以轮询等待
  await expect.poll(() => glideOffset(page), { timeout: 2000 }).toEqual([0, 0, 0, 0]);
  expect(events).toEqual(['实例24']);
});

test('收起侧栏：宽度连续变化，刷新后保持收起且不播放过渡', async ({ page }) => {
  await open(page, 1380, 900);
  const toggle = page.locator('.bd-rail [data-part="collapse"]');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  // 过渡在负载高的机器上（CI 的 Linux WebKit）会晚一点结束，轮询等待
  await expect
    .poll(() => page.locator('.bd-rail').evaluate((el) => el.getBoundingClientRect().width))
    .toBe(60);
  // 过渡结束后对齐；机器负载高时过渡可能晚一点结束，所以轮询等待
  await expect.poll(() => glideOffset(page), { timeout: 2000 }).toEqual([0, 0, 0, 0]);
  await page.reload();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(await page.locator('.bd-rail').evaluate((el) => el.getBoundingClientRect().width)).toBe(
    60,
  );
  await toggle.click();
  await expect
    .poll(() => page.locator('.bd-rail').evaluate((el) => el.getBoundingClientRect().width))
    .toBe(204);
});

test('≤900：侧栏变成顶栏下方的横向导航条', async ({ page }) => {
  await open(page, 375, 812);
  const order = await page.evaluate(() => {
    const top = document.querySelector('.bd-topbar')!.getBoundingClientRect();
    const rail = document.querySelector('.bd-rail')!.getBoundingClientRect();
    const head = document.querySelector('.bd-tile[data-variant="page"]')!.getBoundingClientRect();
    return [top.bottom + 6 === rail.top, rail.bottom + 6 === head.top, Math.round(rail.height)];
  });
  expect(order).toEqual([true, true, 42]);
});

test('页面滚动条：原生滚动条隐藏，Blora 滑块跟随滚动、可以拖动', async ({ page }) => {
  await open(page, 1024, 600);
  const thumb = page.locator('body > [data-part="scrollbar"][data-scope="page"]');
  await expect(thumb).toHaveCount(1);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollbarWidth)).toBe(
    'none',
  );
  // WebKit 里指针还在 (0, 0) 时滚轮常常不滚动页面：先把指针移到页面上
  await page.mouse.move(600, 300);
  await page.mouse.wheel(0, 300);
  await expect(thumb).toHaveAttribute('data-state', /visible/);
  // 滚轮滚动在 CI 的 WebKit 里可能还在动画中：等滚到 300、滑块位置稳定了再量，否则按下的位置已经不在滑块上
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(300);
  const top = () => thumb.evaluate((el) => el.getBoundingClientRect().top);
  let y1 = await top();
  await expect.poll(async () => y1 === (y1 = await top()) && y1).toBeGreaterThan(3);
  const box = (await thumb.boundingBox())!;
  await page.mouse.move(box.x + 2, box.y + 10);
  await page.mouse.down();
  await page.mouse.move(box.x + 2, box.y + 60, { steps: 5 });
  await page.mouse.up();
  // 拖动后的滚动在下一帧才生效，CI 上的 WebKit 偶尔读到拖动前的位置：轮询等它生效
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300);
});

test('段落末尾 5 个字连在一起，不留孤字', async ({ page }) => {
  await open(page, 1380, 900);
  const tail = await page
    .locator('.bd-tile[data-variant="page"] > h1 + p')
    .evaluate((p) => p.textContent);
  expect(tail).toContain('警\u2060待\u2060处\u2060理\u2060。');
});

/** 遮罩（选中样式的副本）当前的裁切区域顶边，相对侧栏 */
async function maskTop(page: Page): Promise<number> {
  return page.evaluate(() => {
    const m = document.querySelector<HTMLElement>('.bd-rail > [data-part="glide-mask"]');
    const clip = m ? getComputedStyle(m).clipPath : '';
    return Number(/inset\(([\d.]+)px/.exec(clip)?.[1] ?? NaN);
  });
}

test('选中滑块的遮罩：副本不在页面 DOM 里，静止时与当前项完全重合', async ({ page }) => {
  await open(page, 1380, 900);
  const info = await page.evaluate(() => {
    const rail = document.querySelector('.bd-rail')!;
    const mask = rail.querySelector<HTMLElement>(':scope > [data-part="glide-mask"]')!;
    const a = rail.querySelector('[aria-current="page"]')!.getBoundingClientRect();
    const r = rail.getBoundingClientRect();
    return {
      current: document.querySelectorAll('.bd-rail [aria-current="page"]').length,
      rails: document.querySelectorAll('.bd-rail').length,
      shadowHidden: mask.shadowRoot === null,
      clipTop: Number(/inset\(([\d.]+)px/.exec(getComputedStyle(mask).clipPath)?.[1] ?? NaN),
      expectTop: a.top - r.top,
    };
  });
  expect(info.current).toBe(1);
  expect(info.rails).toBe(1);
  expect(info.shadowHidden).toBe(true);
  expect(Math.abs(info.clipTop - info.expectTop)).toBeLessThan(0.1);
});

// 分区标题不是可选项：它变高时导航项被往下推、自己的尺寸不变。高度和只改内边距（内容盒不变）两种都要跟上
for (const [what, rule] of [
  ['变高', 'max-height: 60px; height: 60px'],
  ['只加内边距', 'padding-top: 24px'],
] as const) {
  test(`侧栏分区标题${what}：选中滑块跟着下移，停下后与当前项完全重合`, async ({ page }) => {
    await open(page, 1380, 900);
    await expect.poll(() => glideOffset(page), { timeout: 2000 }).toEqual([0, 0, 0, 0]);
    const section = page.locator('.bd-rail > [data-part="section"]').first();
    const before = (await section.boundingBox())!.height;
    await page.addStyleTag({ content: `.bd-rail > [data-part="section"] { ${rule} }` });
    await expect.poll(async () => (await section.boundingBox())!.height).toBeGreaterThan(before);
    await settled(section);
    await expect.poll(() => glideOffset(page), { timeout: 2000 }).toEqual([0, 0, 0, 0]);
  });
}

test('拖动选中滑块：滑块跟着指针走，松手停在最近的一项并选中它', async ({ page }) => {
  await open(page, 1380, 900);
  const items = page.locator('.bd-rail button:not([data-part])');
  const from = items.filter({ has: page.locator('[aria-current]') }).first();
  const cur = page.locator('.bd-rail [aria-current="page"]');
  const box = (await cur.boundingBox())!;
  const next = (await items.nth(2).boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 40, box.y + box.height / 2 + 20, { steps: 4 });
  const during = await maskTop(page);
  await page.mouse.move(box.x + 40, next.y + next.height / 2 + 3, { steps: 6 });
  await page.mouse.up();
  await page.waitForTimeout(500);
  void from;
  expect(during).toBeGreaterThan(0);
  expect(await items.nth(2).getAttribute('aria-current')).toBe('page');
});

// 多页面网站：导航项是链接，换页后选中底从上一页的位置滑到新的当前项（运行时交接位置）
test('多页面网站：换页后侧栏选中底从上一页的位置滑过来', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1380, height: 900 });
  // 记下新页面前几帧遮罩的位置
  await page.addInitScript(() => {
    const tops: number[] = [];
    (window as unknown as { tops: number[] }).tops = tops;
    const sample = (): void => {
      const m = document.querySelector<HTMLElement>('.bd-rail > [data-part="glide-mask"]');
      const top = m ? Number(/inset\(([\d.]+)px/.exec(getComputedStyle(m).clipPath)?.[1]) : NaN;
      if (!Number.isNaN(top)) tops.push(top);
      if (tops.length < 30) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  const mask = page.locator('.bd-rail > [data-part="glide-mask"]');
  await page.goto('/tests/fixtures/rail-a.html');
  // 不用固定等待：负载高时 300ms 后遮罩可能还没定位（读到 NaN），700ms 后滑动可能还没播完
  await expect.poll(() => maskTop(page)).not.toBeNaN();
  await settled(mask);
  const before = await maskTop(page);
  await page.click('.bd-rail a[href="rail-b.html"]');
  await page.waitForURL('**/rail-b.html');
  await expect.poll(() => maskTop(page), { timeout: 5000 }).toBeGreaterThan(before + 60);
  await settled(mask);
  const after = await maskTop(page);
  const tops = await page.evaluate(() => (window as unknown as { tops: number[] }).tops);
  expect(after).toBeGreaterThan(before + 60);
  // 新页面第一帧停在上一页的位置，之后逐帧滑到新位置
  expect(Math.abs((tops[0] ?? NaN) - before)).toBeLessThan(1);
  if (!dropsFrames(browserName)) {
    expect(tops.some((t) => t > before + 5 && t < after - 5)).toBe(true);
  }
});

// 文档站（pnpm build:site 生成）：站内换页不刷新，侧栏留在原地，选中底直接滑过去
test('文档站：站内换页不刷新页面，侧栏当前项跟着变', async ({ page }) => {
  await page.setViewportSize({ width: 1380, height: 900 });
  await page.goto('/site/dist/index.html');
  await page.waitForTimeout(300);
  await page.evaluate(() => ((window as unknown as { marker: number }).marker = 1));
  await page.click('.bd-rail a[href$="components/index.html"]');
  await page.waitForURL('**/components/index.html');
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => (window as unknown as { marker?: number }).marker)).toBe(1);
  expect(await page.title()).toContain('组件');
  expect((await page.locator('.bd-rail [aria-current="page"]').textContent())?.trim()).toBe('组件');
  await page.goBack();
  await page.waitForURL('**/index.html');
  expect(await page.evaluate(() => (window as unknown as { marker?: number }).marker)).toBe(1);
});

// 文档站：点本页目录里的锚点（浏览器也会发出 popstate）不能被当成换页，目录的选中底要连续滑过去
test('文档站：点本页目录，选中底连续滑动，不重新载入页面主体', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1380, height: 900 });
  await page.goto('/site/dist/components/rail.html');
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    const nav = document.querySelector('main .bd-nav[data-spy]')!;
    const mask = nav.querySelector<HTMLElement>(':scope > [data-part="glide-mask"]')!;
    const w = window as unknown as { tops: number[]; navEl: Element };
    w.navEl = nav;
    w.tops = [];
    const sample = (): void => {
      const top = Number(/inset\(([\d.]+)px/.exec(getComputedStyle(mask).clipPath)?.[1]);
      if (!Number.isNaN(top)) w.tops.push(top);
      if (w.tops.length < 40) requestAnimationFrame(sample);
    };
    // 从点击那一刻开始采样：负载高时 Playwright 的一次点击本身就可能超过 40 帧，提前开始会在滑动之前就采完
    nav.addEventListener('click', () => requestAnimationFrame(sample), {
      capture: true,
      once: true,
    });
  });
  await page.click('main .bd-nav[data-spy] a[href="#写法"]');
  await page.waitForFunction(() => (window as unknown as { tops: number[] }).tops.length >= 40);
  const r = await page.evaluate(() => {
    const w = window as unknown as { tops: number[]; navEl: Element };
    return {
      same: document.querySelector('main .bd-nav[data-spy]') === w.navEl,
      distinct: new Set(w.tops.map((t) => Math.round(t))).size,
    };
  });
  expect(r.same).toBe(true);
  if (!dropsFrames(browserName)) expect(r.distinct).toBeGreaterThan(4);
});

const LATE_MODES = {
  style: '注入的 <style>',
  insertRule: 'CSS-in-JS 的 insertRule',
  adopted: '构造样式表 adoptedStyleSheets',
} as const;

for (const [mode, label] of Object.entries(LATE_MODES))
  test(`页面后来加的样式（${label}）：选中滑块的遮罩副本跟着换上新样式，和一开始就有这段样式时完全一样`, async ({
    page,
    browser,
  }) => {
    // 按需加载的路由、Vue / React 注入的 <style>：页面已经跑起来之后才到
    const CSS = `
    .bd-app { --bd-rail-width: 200px; --bd-rail-collapsed: 56px; }
    .bd-rail { --bd-rail-icon: 16px; --bd-radius-rail: 28px; }
    .bd-rail :is(a, button):not([data-part]) { height: 36px; font-size: 13px; }`;

    await page.setViewportSize({ width: 1380, height: 900 });
    await page.addInitScript(
      ([css, m]) => {
        const w = window as unknown as { LATE_CSS: string; LATE_MODE: string };
        w.LATE_CSS = css;
        w.LATE_MODE = m;
      },
      [CSS, mode] as const,
    );
    await page.goto('/tests/fixtures/late-style.html');
    await page.waitForSelector('body[data-injected]', { state: 'attached' });
    await page.waitForTimeout(1200);
    const later = await page
      .frameLocator('iframe')
      .locator('.bd-rail')
      .screenshot({ animations: 'disabled' });

    // 对照：这段样式直接写在页面的 <head> 里，运行时启动之前就在
    const fresh = await browser.newPage({ viewport: { width: 1380, height: 900 } });
    const url = new URL('/recipes/pages/console.html', page.url()).href;
    await fresh.route(url, async (route) => {
      const res = await route.fetch();
      const html = (await res.text()).replace('</head>', `<style>${CSS}</style></head>`);
      await route.fulfill({ response: res, body: html });
    });
    await fresh.goto(url);
    await fresh.waitForTimeout(1200);
    const early = await fresh.locator('.bd-rail').screenshot({ animations: 'disabled' });
    await fresh.close();

    // 无头浏览器里 iframe 和顶层页面的抗锯齿可能差几个像素；出问题时整个选中项错位，差几百上千个像素
    const a = PNG.sync.read(later);
    const b = PNG.sync.read(early);
    expect([a.width, a.height]).toEqual([b.width, b.height]);
    const bad = pixelmatch(a.data, b.data, null, a.width, a.height, { threshold: 0.2 });
    expect(bad).toBeLessThan(120);
  });

/** 数据展示组件的交互：表格勾选与排序、批量栏、连贯列表、环形读数、进度条、复制代码、手风琴 */
import { expect, test } from '@playwright/test';

const DATA = '/recipes/components/data.html';

test('表格：点行勾选、全选半选、批量栏随选中数展开收起', async ({ page }) => {
  await page.goto(DATA);
  const rows = page.locator('#nodes tbody tr');
  const all = page.locator('#nodes thead .bd-checkbox');
  await expect(rows.nth(0)).toHaveAttribute('aria-selected', 'true');
  expect(await all.evaluate((el) => (el as HTMLInputElement).indeterminate)).toBe(true);
  await expect(page.locator('#bulk')).toBeVisible();
  await expect(page.locator('#bulk [data-part="count"]')).toHaveText('2');
  await rows.nth(2).locator('td').nth(1).click();
  await expect(rows.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#bulk [data-part="count"]')).toHaveText('3');
  await all.check();
  await expect(page.locator('#nodes tbody tr[aria-selected="true"]')).toHaveCount(4);
  await page.locator('#bulk [data-part="clear"]').click();
  await expect(page.locator('#nodes tbody tr[aria-selected="true"]')).toHaveCount(0);
  await expect(page.locator('#bulk')).toBeHidden();
});

test('表格：点表头排序，行连续移动到新位置', async ({ page }) => {
  await page.goto(DATA);
  await page.locator('#nodes th[aria-sort] > button').click();
  await expect(page.locator('#nodes th[aria-sort]')).toHaveAttribute('aria-sort', 'ascending');
  const moving = await page
    .locator('#nodes tbody tr')
    .evaluateAll((rs) => rs.filter((r) => r.getAnimations().length).length);
  expect(moving).toBe(0); // 已经是升序，行不需要移动
  await page.locator('#nodes th[aria-sort] > button').click();
  await expect(page.locator('#nodes th[aria-sort]')).toHaveAttribute('aria-sort', 'descending');
  const moved = await page
    .locator('#nodes tbody tr')
    .evaluateAll((rs) => rs.filter((r) => r.getAnimations().length).length);
  expect(moved).toBeGreaterThan(0);
  await expect(page.locator('#nodes tbody tr').first()).toContainText('web-edge-03');
});

test('连贯列表：点击切换选中', async ({ page }) => {
  await page.goto(DATA);
  const item = page.locator('#list > [role="option"]', { hasText: '身份认证中心' });
  await item.click();
  await expect(item).toHaveAttribute('aria-selected', 'true');
  await item.click();
  await expect(item).toHaveAttribute('aria-selected', 'false');
});

test('环形读数：按数值取色，数值变化时圆弧连续过渡', async ({ page }) => {
  await page.goto(DATA);
  await expect(page.locator('#ring')).toHaveAttribute('data-level', 'normal');
  await expect(page.locator('#ring-near')).toHaveAttribute('data-level', 'near');
  await expect(page.locator('#ring > b')).toHaveText('68');
  const animating = await page.evaluate(async () => {
    const ring = document.querySelector('#ring')!;
    ring.setAttribute('aria-valuenow', '112');
    await new Promise((r) => setTimeout(r, 30));
    return ring.querySelector('[data-part="arc"]')!.getAnimations().length;
  });
  expect(animating).toBe(1);
  await expect(page.locator('#ring')).toHaveAttribute('data-level', 'over');
  await expect(page.locator('#ring > b')).toHaveText('112');
  // 超过 100% 是满环
  expect(await page.locator('#ring [data-part="arc"]').getAttribute('stroke-dasharray')).toBe(
    '113.1 113.1',
  );
});

test('进度条：aria-valuenow 同步到宽度', async ({ page }) => {
  await page.goto(DATA);
  await expect(page.locator('#progress')).toHaveAttribute('role', 'progressbar');
  expect(
    await page
      .locator('#progress')
      .evaluate((el) => (el as HTMLElement).style.getPropertyValue('--bd-value')),
  ).toBe('68%');
});

test('代码块：复制时去掉命令提示符，按钮短暂显示「已复制」', async ({
  page,
  context,
  browserName,
}) => {
  // 剪贴板权限的名字各浏览器不同：WebKit 没有 clipboard-write，Firefox 不需要授权
  if (browserName === 'chromium')
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  if (browserName === 'webkit') await context.grantPermissions(['clipboard-read']);
  await page.goto(DATA);
  await page.locator('#code [data-part="copy"]').click();
  await expect(page.locator('#code [data-part="copy"] > span')).toHaveText('已复制');
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toBe('# 应该返回 edge.blora.app.\ndig +short app.example.com CNAME');
});

test('手风琴：展开、收起都有高度过渡', async ({ page }) => {
  await page.goto(DATA);
  const second = page.locator('#acc > details').nth(1);
  // 在运行时开始动画的那一刻记下来，不在点击之后再查 getAnimations()：
  // 高度动画只有 300–340ms，负载高时（WebKit、并行跑满）点击和查询的往返就可能更久，动画已经播完、查不到了
  await second.evaluate((el) => {
    const started: Animation[] = [];
    (window as unknown as { __started: Animation[] }).__started = started;
    const animate = el.animate;
    el.animate = function (this: Element, ...args: Parameters<Element['animate']>) {
      const anim = animate.apply(this, args);
      started.push(anim);
      return anim;
    };
  });
  // 取出上次之后开始的高度动画（只数高度动画，同时可能有底色渐变），带上起止高度和播放状态（没有被取消）
  const takeHeightAnims = () =>
    page.evaluate(() =>
      (window as unknown as { __started: Animation[] }).__started.splice(0).flatMap((a) => {
        const kf = (a.effect as KeyframeEffect | null)?.getKeyframes() ?? [];
        if (!kf.some((k) => 'height' in k)) return [];
        const px = (k: ComputedKeyframe | undefined): number => parseFloat(String(k?.height));
        return [{ from: px(kf[0]), to: px(kf[kf.length - 1]), state: a.playState }];
      }),
    );
  // 等动画播完（不靠固定等待时间）
  const settled = () =>
    second.evaluate(async (el) => {
      await Promise.all(el.getAnimations().map((a) => a.finished));
    });

  await second.locator('summary').click();
  await expect(second).toHaveAttribute('open', '');
  const opening = await takeHeightAnims();
  expect(opening).toHaveLength(1);
  expect(opening[0]!.to).toBeGreaterThan(opening[0]!.from);
  expect(['running', 'finished']).toContain(opening[0]!.state);
  await settled();

  await second.locator('summary').click();
  const closing = await takeHeightAnims();
  expect(closing).toHaveLength(1);
  expect(closing[0]!.to).toBeLessThan(closing[0]!.from);
  expect(['running', 'finished']).toContain(closing[0]!.state);
  await expect(second).not.toHaveAttribute('open', '');
});

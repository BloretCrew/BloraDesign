/** 不出现原生控件外观（DESIGN.md · Components · 不出现原生控件）：重置样式把原生外观全部去掉 */
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { expect, test } from '@playwright/test';

test('原生控件的 appearance 全部为 none，没有默认边框、焦点框和滚动条', async ({ page }) => {
  await page.goto('/tests/fixtures/native.html');
  const problems = await page.evaluate(() => {
    const out: string[] = [];
    document.querySelectorAll('input, select, textarea, button, progress, meter').forEach((el) => {
      const cs = getComputedStyle(el);
      const name = `${el.tagName.toLowerCase()}${el.getAttribute('type') ? `[${el.getAttribute('type')}]` : ''}`;
      // Firefox 的数字输入框要靠 textfield 才去掉加减按钮（reset.css），这一项另外用截图检查
      const ok =
        cs.appearance === 'none' || (name === 'input[number]' && cs.appearance === 'textfield');
      if (!ok) out.push(`${name} appearance=${cs.appearance}`);
      if (cs.borderTopStyle !== 'none' && parseFloat(cs.borderTopWidth) > 0)
        out.push(`${name} 有边框`);
    });
    document.querySelectorAll('*').forEach((el) => {
      if (getComputedStyle(el).scrollbarWidth !== 'none')
        out.push(`${el.tagName.toLowerCase()} 显示原生滚动条`);
    });
    const marker = getComputedStyle(document.querySelector('summary')!, '::marker').content;
    if (marker !== '""' && marker !== 'none') out.push(`summary 有默认三角 ${marker}`);
    return out;
  });
  expect(problems).toEqual([]);
  await page.locator('input[type="text"]').focus();
  expect(
    await page.locator('input[type="text"]').evaluate((el) => getComputedStyle(el).outlineStyle),
  ).toBe('none');
});

test('数字输入框没有原生加减按钮：和内容相同的文本输入框画出来一模一样', async ({ page }) => {
  await page.goto('/tests/fixtures/native.html');
  const shot = (sel: string) => page.locator(sel).first().screenshot();
  await page.evaluate(() => {
    document.body.innerHTML =
      '<input id="a" type="text" value="3"><input id="b" type="number" value="3">';
    for (const el of document.querySelectorAll('input')) el.style.width = '160px';
  });
  const [a, b] = [PNG.sync.read(await shot('#a')), PNG.sync.read(await shot('#b'))];
  expect([b.width, b.height]).toEqual([a.width, a.height]);
  expect(pixelmatch(a.data, b.data, null, a.width, a.height, { threshold: 0 })).toBe(0);
});

test('脚本聚焦的标题（tabindex="-1"）不画光晕；带 role 的游走焦点和按钮照常画', async ({
  page,
}) => {
  await page.goto('/tests/fixtures/native.html');
  await page.evaluate(() => {
    document.body.innerHTML =
      '<h2 id="h" tabindex="-1">标题</h2><div id="m" role="menuitem" tabindex="-1">菜单项</div><button id="b">按钮</button>';
  });
  const ring = async (sel: string) => {
    await page.keyboard.press('Shift'); // 让之后的聚焦按键盘操作算，:focus-visible 一定生效
    await page.locator(sel).focus();
    return page.locator(sel).evaluate((el) => ({
      visible: el.matches(':focus-visible'),
      shadow: getComputedStyle(el).boxShadow,
    }));
  };
  const h = await ring('#h');
  expect(h.visible).toBe(true);
  expect(h.shadow).toBe('none');
  expect((await ring('#m')).shadow).not.toBe('none');
  expect((await ring('#b')).shadow).not.toBe('none');
});

/**
 * 按下 / 选中的块：
 * - 开关按钮：bd-button 写 aria-pressed（表态、收藏、关注），点击切换；按钮里的 <data> 数量随之加一减一；
 * - 选择块：横排托盘（bd-tray data-flow="wrap"）里的 <button aria-pressed> 是多选的筛选块，点击切换；
 *   托盘写 role="radiogroup"、块写 role="radio" 时是单选（时间段），选中整块本身，不画滑块。
 * 切换前发出可取消的 bd-change；按钮或托盘上写 data-bd-controlled 时只发事件、不改状态。
 */
import { choice } from './choice';
import { define } from './core';
import type { Cleanup } from './core';

const numberFormat = (): Intl.NumberFormat =>
  new Intl.NumberFormat(document.documentElement.lang || undefined);

const valueOf = (el: HTMLElement): string =>
  el.dataset.value ??
  el.querySelector(':scope > span:not([data-part])')?.textContent?.trim() ??
  el.textContent?.trim() ??
  '';

const pressed = (el: Element): boolean => el.getAttribute('aria-pressed') === 'true';

/** 切换一个 aria-pressed 的元素；group 是多选托盘（事件里带上切换后全部按下的值） */
function toggle(el: HTMLElement, group?: HTMLElement): void {
  if (el.matches(':disabled, [aria-disabled="true"]')) return;
  const next = !pressed(el);
  const tally = el.querySelector<HTMLDataElement>(':scope > data');
  const before = tally ? Number(tally.value || tally.textContent?.replace(/[^\d.-]/g, '')) : NaN;
  const count = Number.isFinite(before) ? Math.max(0, before + (next ? 1 : -1)) : undefined;
  const detail: Record<string, unknown> = { pressed: next, value: valueOf(el), item: el };
  if (count !== undefined) detail.count = count;
  if (group) {
    detail.values = [...group.querySelectorAll<HTMLElement>(':scope > button[aria-pressed]')]
      .filter((b) => (b === el ? next : pressed(b)))
      .map(valueOf);
  }
  const proceed = el.dispatchEvent(
    new CustomEvent('bd-change', { bubbles: true, cancelable: true, detail }),
  );
  if (
    !proceed ||
    el.hasAttribute('data-bd-controlled') ||
    group?.hasAttribute('data-bd-controlled')
  )
    return;
  el.setAttribute('aria-pressed', String(next));
  if (tally && count !== undefined) {
    tally.value = String(count);
    tally.textContent = numberFormat().format(count);
  }
}

function pressButton(el: HTMLElement): Cleanup {
  // 横排托盘里的块由托盘统一处理
  if (el.parentElement?.matches('.bd-tray[data-flow="wrap"]')) return () => {};
  const onClick = (): void => toggle(el);
  el.addEventListener('click', onClick);
  return () => el.removeEventListener('click', onClick);
}

function chips(tray: HTMLElement): Cleanup {
  const onClick = (e: MouseEvent): void => {
    const target = e.target as Element | null;
    const item = target?.closest<HTMLElement>('button[aria-pressed]');
    if (item?.parentElement === tray) toggle(item, tray);
  };
  tray.addEventListener('click', onClick);
  const offChoice =
    tray.getAttribute('role') === 'radiogroup'
      ? choice(tray, { items: ':scope > [role="radio"]', glide: false })
      : () => {};
  return () => {
    tray.removeEventListener('click', onClick);
    offChoice();
  };
}

export function registerPress(): void {
  // 深浅色切换按钮也写 aria-pressed，它由 display.ts 负责
  define('.bd-button[aria-pressed]:not([data-bd-display])', pressButton);
  define('.bd-tray[data-flow="wrap"]', chips);
}

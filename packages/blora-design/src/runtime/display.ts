/**
 * 深浅色与高对比模式（DESIGN.md · Components · 顶栏、Colors · 对比度）
 *   [data-bd-display="theme"]     顶栏上的深浅色切换按钮：aria-pressed 表示现在是深色，点一下切换
 *   [data-bd-display="scheme"]    「主题设定」里的配色分段（bd-segmented）：system / light / dark
 *   [data-bd-display="contrast"]  「主题设定」里的高对比模式开关（bd-switch）
 *
 * 用户的选择记在 localStorage 的 bd-display 里（{ theme?: 'light' | 'dark', contrast?: 'more' | 'normal' }），
 * 写到 <html> 的 data-theme / data-contrast 上，颜色变量随之切换；没选过的跟随系统（也尊重页面自己写的属性）。
 * 页面上同时有几个这样的控件时，状态始终一致。
 */
import { define } from './core';

type Prefs = { theme?: 'light' | 'dark'; contrast?: 'more' | 'normal' };

const KEY = 'bd-display';
// 用到时才取：服务端渲染、Node 里 import 运行时不能碰 document
const root = (): HTMLElement => document.documentElement;
const systemDark = (): MediaQueryList => matchMedia('(prefers-color-scheme: dark)');
const systemMore = (): MediaQueryList => matchMedia('(prefers-contrast: more)');

function read(): Prefs {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, unknown>;
    return {
      ...(p.theme === 'light' || p.theme === 'dark' ? { theme: p.theme } : {}),
      ...(p.contrast === 'more' || p.contrast === 'normal' ? { contrast: p.contrast } : {}),
    };
  } catch {
    return {};
  }
}

let prefs: Prefs = {};

const isDark = (): boolean =>
  root().dataset.theme ? root().dataset.theme === 'dark' : systemDark().matches;
const isMore = (): boolean =>
  root().dataset.contrast ? root().dataset.contrast === 'more' : systemMore().matches;

/** 把记住的选择写到 <html> 上；没选过的不动（跟随系统或页面自己写的属性） */
function apply(): void {
  if (prefs.theme) root().dataset.theme = prefs.theme;
  if (prefs.contrast) root().dataset.contrast = prefs.contrast;
}

/** 让页面上所有控件显示当前状态 */
function sync(): void {
  const dark = isDark();
  const more = isMore();
  const scheme = root().dataset.theme ?? 'system';
  document.querySelectorAll<HTMLElement>('[data-bd-display="theme"]').forEach((el) => {
    el.setAttribute('aria-pressed', String(dark));
  });
  document.querySelectorAll<HTMLElement>('[data-bd-display="scheme"]').forEach((el) => {
    el.querySelectorAll<HTMLElement>('[data-value]').forEach((b) => {
      b.setAttribute('aria-checked', String(b.dataset.value === scheme));
    });
  });
  document.querySelectorAll<HTMLElement>('[data-bd-display="contrast"]').forEach((el) => {
    el.setAttribute('aria-checked', String(more));
  });
}

function save(next: Prefs): void {
  prefs = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    /* 隐私模式等不能写 localStorage：这一页照样切换，只是不记住 */
  }
  apply();
  sync();
}

let watching = false;
function watch(): void {
  if (watching) return;
  watching = true;
  systemDark().addEventListener('change', sync);
  systemMore().addEventListener('change', sync);
  // 页面脚本自己改了 data-theme / data-contrast，控件也跟着显示
  new MutationObserver(sync).observe(root(), {
    attributes: true,
    attributeFilter: ['data-theme', 'data-contrast'],
  });
}

function themeButton(el: HTMLElement): () => void {
  watch();
  sync();
  const onClick = (): void => save({ ...prefs, theme: isDark() ? 'light' : 'dark' });
  el.addEventListener('click', onClick);
  return () => el.removeEventListener('click', onClick);
}

function schemePicker(el: HTMLElement): () => void {
  watch();
  sync();
  const onChange = (e: Event): void => {
    const value = (e as CustomEvent<{ value?: string }>).detail?.value;
    if (value === 'light' || value === 'dark') {
      save({ ...prefs, theme: value });
    } else if (value === 'system') {
      const rest = { ...prefs };
      delete rest.theme;
      delete root().dataset.theme;
      save(rest);
    }
  };
  el.addEventListener('bd-change', onChange);
  return () => el.removeEventListener('bd-change', onChange);
}

function contrastSwitch(el: HTMLElement): () => void {
  watch();
  sync();
  const onChange = (e: Event): void => {
    const on = (e as CustomEvent<{ value?: boolean }>).detail?.value;
    if (typeof on === 'boolean') save({ ...prefs, contrast: on ? 'more' : 'normal' });
  };
  el.addEventListener('bd-change', onChange);
  return () => el.removeEventListener('bd-change', onChange);
}

export function registerDisplay(): void {
  // 尽早写上记住的选择：引入运行时的脚本写 blocking="render" 时，第一帧就是用户选的配色
  prefs = read();
  apply();
  define('[data-bd-display="theme"]', themeButton);
  define('[data-bd-display="scheme"]', schemePicker);
  define('[data-bd-display="contrast"]', contrastSwitch);
}

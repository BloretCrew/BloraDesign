// 文档站：深色模式切换（记在 localStorage 里）
const KEY = 'bd-site-theme';
const html = document.documentElement;
const saved = localStorage.getItem(KEY);
if (saved) html.dataset.theme = saved;

document.addEventListener('click', (e) => {
  const btn = e.target instanceof Element && e.target.closest('[data-site="theme"]');
  if (!btn) return;
  const dark =
    html.dataset.theme === 'dark' ||
    (!html.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  html.dataset.theme = dark ? 'light' : 'dark';
  localStorage.setItem(KEY, html.dataset.theme);
});

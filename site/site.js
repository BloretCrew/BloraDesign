// 文档站自己的两件事：深色模式切换（记在 localStorage 里）；站内换页不刷新（只换页面主体，侧栏留在原地，选中底直接滑过去）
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

/* ---------------- 站内换页 ---------------- */

// <head> 里的相对地址按第一次打开的页面解析；换页后地址变了，站点图标这类会重新请求的要先改成绝对地址
document.querySelectorAll('link[rel~="icon"]').forEach((l) => l.setAttribute('href', l.href));

// 站点根目录：侧栏品牌链接指向首页
const brand = document.querySelector('.bd-rail [data-part="brand"]');
const ROOT = brand ? new URL('.', brand.href).pathname : '/';
const rail = () => document.querySelector('.bd-rail:not([data-bd-mask])');
let seq = 0;

/** 站内、由文档站自己生成的页面（示例页面是独立的整页应用，照常跳转） */
function ours(url) {
  if (url.origin !== location.origin || !url.pathname.startsWith(ROOT)) return false;
  const path = url.pathname.slice(ROOT.length);
  if (!/(^|\/)$|\.html$/.test(path)) return false;
  return !path.startsWith('pages/') || path === 'pages/index.html';
}

async function go(href, push) {
  const id = ++seq;
  let doc;
  try {
    const res = await fetch(href);
    if (!res.ok) throw new Error(String(res.status));
    doc = new DOMParser().parseFromString(await res.text(), 'text/html');
  } catch {
    location.href = href;
    return;
  }
  if (id !== seq) return;
  const next = doc.querySelector('main.bd-page');
  const main = document.querySelector('main.bd-page');
  if (!next || !main) {
    location.href = href;
    return;
  }
  // 先改地址：新内容里的相对链接按新地址解析
  if (push) history.pushState({}, '', href);
  shown = new URL(href, location.href).pathname;
  document.title = doc.title;

  // 图标 sprite 每页按需生成，跟着换
  const sprite = doc.querySelector('body > svg[hidden]');
  const current = document.querySelector('body > svg[hidden]');
  if (sprite && current) current.replaceWith(document.importNode(sprite, true));

  // 侧栏不换：只更新各项的链接（页面深度不同，相对路径不同）和当前项，选中底自己滑过去
  const now = [...(rail()?.querySelectorAll('a[href]') ?? [])];
  const then = [...doc.querySelectorAll('.bd-rail a[href]')];
  now.forEach((a, i) => {
    const b = then[i];
    if (!b) return;
    a.setAttribute('href', b.getAttribute('href'));
    if (b.hasAttribute('aria-current'))
      a.setAttribute('aria-current', b.getAttribute('aria-current'));
    else a.removeAttribute('aria-current');
  });

  const fresh = document.importNode(next, true);
  main.replaceWith(fresh);
  // 换进来的 <script> 不会自己运行，重新建一份
  fresh.querySelectorAll('script').forEach((old) => {
    const s = document.createElement('script');
    for (const attr of old.attributes) s.setAttribute(attr.name, attr.value);
    s.textContent = old.textContent;
    old.replaceWith(s);
  });

  const hash = new URL(href, location.href).hash;
  const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (target) target.scrollIntoView();
  else scrollTo(0, 0);
}

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return;
  const a = e.target instanceof Element && e.target.closest('a[href]');
  if (!a || a.target || a.hasAttribute('download') || a.closest('[data-site="preview"]')) return;
  const url = new URL(a.href, location.href);
  if (!ours(url)) return;
  // 同一页里的锚点照常滚动
  if (url.pathname === location.pathname && url.hash) return;
  e.preventDefault();
  go(url.href, true);
});

// 前进后退：只有换了页面才重新取内容；同一页里的锚点跳转（也会触发 popstate）交给浏览器自己滚动
let shown = location.pathname;
addEventListener('popstate', () => {
  if (location.pathname === shown) return;
  go(location.href, false);
});

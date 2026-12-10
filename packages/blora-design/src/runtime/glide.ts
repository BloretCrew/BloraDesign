/**
 * 选中滑块：单选组（侧栏、分段控件、页签、分页、导航、目录树）的选中底是一块独立的滑块，
 * 选中项变化时连续滑过去，而不是在两个按钮之间跳（DESIGN.md · Motion · 单选组的选中底必须连续滑动）。
 *
 * 遮罩：滑块上面盖着一份「整组都是选中样式」的副本（data-bd-mask），按滑块的形状裁切。
 * 所以滑块里面是选中样式、外面是普通样式；滑到两项之间时，一项被切成两半，各显示各的样式。
 *
 * 拖拽：用鼠标按住当前项拖动，滑块跟着指针走；松手时停在最近的一项上，并选中它（等于点击）。
 *
 * 换页（多页面网站的侧栏）：离开页面时记下滑块的位置，新页面从那里滑到新的选中项。
 *
 * 业务只改 aria-current / aria-selected；滑块监听这些属性和组内重绘，自动跟随。
 * 组的尺寸变化（展开折叠、换行、窗口缩放）时即时跟随，不加过渡。
 * 选中项被折叠区裁掉、或整组不可见时，滑块隐藏。
 */
import type { Cleanup } from './core';
import { reducedMotion } from './motion';

export interface GlideOptions {
  /** 组内的可选项 */
  items: string;
  /** 当前选中项 */
  active: string;
  /** 托盘：整组一块凹槽底，托盘圆角 = 选中项圆角 + 内缩 */
  tray?: number;
  /** 选中样式的遮罩副本（默认开） */
  mask?: boolean;
  /** 拖动滑块选择（默认开） */
  drag?: boolean;
  /** 换页时交接滑块位置用的 sessionStorage 键（侧栏） */
  handoff?: string;
}

const WATCHED = ['aria-current', 'aria-selected', 'aria-checked', 'class', 'hidden'];
/** 表示「选中」的属性：遮罩副本里每一项都写上和当前项一样的值 */
const SELECTED = ['aria-current', 'aria-selected', 'aria-checked', 'aria-pressed'];

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  radius: string;
}

/**
 * 页面的样式表，给遮罩副本的 shadow root 共用。同源的样式表复制成可共享的 CSSStyleSheet（同步生效）；
 * 跨源（CDN）读不到规则的，在 shadow root 里放同一个地址的 <link>（走缓存，加载完之前遮罩先不显示）。
 * 页面直接采用的构造样式表（document.adoptedStyleSheets，Lit 等用）原样共用，它们改了副本里也跟着变。
 * 样式的「指纹」（样式表列表 + 页面内样式表的规则数）变了才重新整理。
 */
let styleCache: { key: string; sheets: CSSStyleSheet[]; links: string[] } | null = null;

/** 样式的指纹：CSS-in-JS 用 insertRule 往 <style> 里加规则时 DOM 不变，规则数会变 */
function styleKey(): string {
  const inline = (s: CSSStyleSheet): string => {
    try {
      return `inline:${s.cssRules.length}`;
    } catch {
      return 'inline:?';
    }
  };
  const doc = [...document.styleSheets].map((s) => s.href ?? inline(s));
  const adopted = (document.adoptedStyleSheets ?? []).length;
  return `${doc.join('|')}#${adopted}`;
}

function documentStyles(): { key: string; sheets: CSSStyleSheet[]; links: string[] } {
  const list = [...document.styleSheets];
  const key = styleKey();
  if (styleCache?.key === key) return styleCache;
  const sheets: CSSStyleSheet[] = [];
  const links: string[] = [];
  for (const s of list) {
    try {
      // 字体已经由页面加载，副本里不用再声明一遍
      const text = [...s.cssRules]
        .filter((r) => !(r instanceof CSSFontFaceRule))
        .map((r) => r.cssText)
        .join('\n');
      // 复制出来的样式表默认以页面地址为基准，样式表里的相对 url() 会解析错（Safari 会去请求不存在的地址）：
      // 用原样式表自己的地址做基准
      const c = new CSSStyleSheet({ baseURL: s.href ?? document.baseURI });
      c.replaceSync(text);
      sheets.push(c);
    } catch {
      if (s.href) links.push(s.href);
    }
  }
  sheets.push(...(document.adoptedStyleSheets ?? []));
  styleCache = { key, sheets, links };
  return styleCache;
}

/**
 * 页面后来加载、删掉或改写了样式（按需加载的路由、Vue / React 注入的 <style>、晚到的 <link>），
 * 遮罩副本要换上新的样式表，否则副本的尺寸和真实各项对不上。所有滑块共用一个监听。
 * 直接用 CSSOM insertRule 改样式的（CSS-in-JS）不会触发 DOM 变化：滑块每次定位前比对样式指纹（styleKey），
 * 变了就重建副本。这类改动让各项变大变小时，各项的尺寸监听会触发定位，副本随即更新；
 * 只改颜色、不改尺寸的，到下一次定位（切换选中项、窗口变化）时更新。
 */
const styleListeners = new Set<() => void>();
let styleWatch: MutationObserver | null = null;

const isStyleNode = (n: Node): boolean =>
  n instanceof HTMLStyleElement || (n instanceof HTMLLinkElement && /\bstylesheet\b/i.test(n.rel));

function stylesChanged(): void {
  styleCache = null;
  styleListeners.forEach((fn) => fn());
}

function watchStyles(fn: () => void): () => void {
  styleListeners.add(fn);
  if (!styleWatch) {
    styleWatch = new MutationObserver((records) => {
      for (const m of records) {
        const t = m.target instanceof Element ? m.target : m.target.parentElement;
        if (
          t instanceof HTMLStyleElement ||
          [...m.addedNodes, ...m.removedNodes].some(isStyleNode)
        ) {
          stylesChanged();
          return;
        }
      }
    });
    styleWatch.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    // <link> 加载完才读得到规则
    document.addEventListener(
      'load',
      (e) => {
        if (e.target instanceof Node && isStyleNode(e.target)) stylesChanged();
      },
      true,
    );
  }
  return () => {
    styleListeners.delete(fn);
  };
}

/** 组本身透明时，遮罩副本要垫上真正露出来的底色（往上找第一个不透明的背景） */
function backdrop(el: Element): string {
  for (let e: Element | null = el; e; e = e.parentElement) {
    const bg = getComputedStyle(e).backgroundColor;
    if (bg && bg !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(bg)) return bg;
  }
  return getComputedStyle(document.body).backgroundColor;
}

export function glide(host: HTMLElement, opt: GlideOptions): Cleanup {
  const pill = document.createElement('span');
  pill.setAttribute('data-part', 'glide');
  pill.setAttribute('aria-hidden', 'true');
  const useMask = opt.mask !== false;
  let mask: HTMLElement | null = null;
  let placed = false;
  let raf = 0;
  let instantNext = false;
  let current: Box | null = null;
  let dragging = false;

  /** 组里真正的元素（不含遮罩副本） */
  const own = (sel: string): HTMLElement | null =>
    [...host.querySelectorAll<HTMLElement>(sel)].find((el) => !el.closest('[data-bd-mask]')) ??
    null;

  const clipped = (el: Element, r: DOMRect): boolean => {
    for (let p = el.parentElement; p && p !== host; p = p.parentElement) {
      if (getComputedStyle(p).overflow === 'visible') continue;
      const c = p.getBoundingClientRect();
      if (c.height < 1 || r.bottom > c.bottom + 1 || r.top < c.top - 1) return true;
    }
    return false;
  };

  /* ---------- 遮罩副本 ----------
   * 组里放一个 <span data-part="glide-mask">，它的封闭 shadow root 里是整组的一份副本（data-bd-mask），
   * 每一项都是选中样式。副本不在页面的 DOM 里：querySelector、测试工具、页面脚本都看不到它。
   * shadow root 里共用页面的样式表，并按组的祖先链补上同样的外层（display: contents），
   * 「侧栏收起时」「页头里的页签」这类依赖外层的样式也照样生效。 */
  let shadow: ShadowRoot | null = null;
  let copy: HTMLElement | null = null;

  let builtKey = '';
  const buildMask = (): void => {
    if (!useMask) return;
    if (!mask) {
      mask = document.createElement('span');
      mask.setAttribute('data-part', 'glide-mask');
      mask.setAttribute('aria-hidden', 'true');
      shadow = mask.attachShadow({ mode: 'closed' });
    }
    if (!mask.isConnected) host.append(mask);
    const root = shadow;
    if (!root) return;
    const styles = documentStyles();
    builtKey = styles.key;
    root.adoptedStyleSheets = styles.sheets;
    let pending = 0;
    const links = styles.links.map((href) => {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = href;
      pending++;
      const done = (): void => {
        if (--pending === 0) mask?.removeAttribute('data-loading');
      };
      l.addEventListener('load', done);
      l.addEventListener('error', done);
      return l;
    });
    if (pending) mask.setAttribute('data-loading', '');

    // 外层：从页面往下到组的父元素，同样的标签、类名和属性，只是不占盒子
    let outer: Element | null = null;
    let inner: Element | null = null;
    for (
      let a = host.parentElement;
      a && a !== document.body && a !== document.documentElement;
      a = a.parentElement
    ) {
      const w = document.createElement(a.localName);
      for (const at of a.attributes) if (at.name !== 'id') w.setAttribute(at.name, at.value);
      w.setAttribute('style', `${a.getAttribute('style') ?? ''};display:contents !important`);
      if (outer) w.append(outer);
      else inner = w;
      outer = w;
    }

    const c = host.cloneNode(true) as HTMLElement;
    c.removeAttribute('id');
    c.querySelectorAll(
      '[data-part="glide"], [data-part="glide-mask"], [data-part="scrollbar"], [popover], dialog, script',
    ).forEach((e) => e.remove());
    c.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
    c.setAttribute('data-bd-mask', '');
    c.removeAttribute('role');
    c.removeAttribute('aria-label');
    c.inert = true;
    const active = own(opt.active);
    const attrs = active
      ? SELECTED.filter((x) => active.hasAttribute(x) && active.getAttribute(x) !== 'false')
      : [];
    c.querySelectorAll<HTMLElement>(opt.items).forEach((el) => {
      for (const x of attrs) el.setAttribute(x, active?.getAttribute(x) ?? 'true');
      el.setAttribute('data-glide-on', '');
    });
    (inner ?? root).append(c);
    // <use href="#图标"> 只在同一棵树里找：把副本引用到的 sprite 图标复制一份进 shadow root
    const ids = new Set(
      [...c.querySelectorAll('use')]
        .map((u) => u.getAttribute('href') ?? u.getAttribute('xlink:href') ?? '')
        .filter((h) => h.startsWith('#'))
        .map((h) => h.slice(1)),
    );
    const sprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sprite.setAttribute('hidden', '');
    for (const id of ids) {
      const sym = document.getElementById(id);
      if (sym) sprite.append(sym.cloneNode(true));
    }
    root.replaceChildren(...links, ...(ids.size ? [sprite] : []), outer ?? c);
    copy = c;
    if (current) paint(current, true);
    syncScroll();
  };

  // 组能滚动时（窄屏的横向侧栏、页签条）：遮罩钉在可见区域上，副本自己滚到同样的位置
  const syncScroll = (): void => {
    if (!mask || !copy) return;
    mask.style.translate = `${host.scrollLeft}px ${host.scrollTop}px`;
    copy.scrollLeft = host.scrollLeft;
    copy.scrollTop = host.scrollTop;
  };

  /* ---------- 画出滑块和遮罩 ---------- */
  const paint = (b: Box, instant: boolean): void => {
    const jump = instant || !placed || reducedMotion();
    const els = mask ? [pill, mask] : [pill];
    if (jump) for (const e of els) e.style.transition = 'none';
    pill.style.width = `${b.w}px`;
    pill.style.height = `${b.h}px`;
    pill.style.borderRadius = b.radius;
    pill.style.transform = `translate(${b.x + host.scrollLeft}px, ${b.y + host.scrollTop}px)`;
    pill.style.opacity = '1';
    if (mask) {
      const right = host.clientWidth + host.clientLeft - b.x - b.w;
      const bottom = host.clientHeight + host.clientTop - b.y - b.h;
      mask.style.clipPath = `inset(${b.y}px ${right}px ${bottom}px ${b.x}px round ${b.radius})`;
      mask.style.setProperty('--bd-mask-backdrop', backdrop(host));
      mask.style.opacity = '1';
    }
    if (jump) {
      void pill.offsetWidth;
      for (const e of els) e.style.transition = '';
    }
    current = b;
    placed = true;
  };

  const hide = (): void => {
    pill.style.opacity = '0';
    if (mask) mask.style.opacity = '0';
    placed = false;
    current = null;
  };

  /** 元素相对组的可见区域（不含滚动）的位置 */
  const boxOf = (el: HTMLElement): Box => {
    const r = el.getBoundingClientRect();
    const hr = host.getBoundingClientRect();
    return {
      x: r.left - hr.left - host.clientLeft,
      y: r.top - hr.top - host.clientTop,
      w: r.width,
      h: r.height,
      radius: getComputedStyle(el).borderRadius,
    };
  };

  const place = (instant: boolean): void => {
    if (dragging) return;
    if (!pill.isConnected) host.prepend(pill);
    if (useMask && (!mask?.isConnected || builtKey !== styleKey())) buildMask();
    const active = own(opt.active);
    host.querySelectorAll(':scope [data-glide-on]').forEach((el) => {
      if (el !== active && !el.closest('[data-bd-mask]')) el.removeAttribute('data-glide-on');
    });
    const r = active?.getBoundingClientRect();
    if (!active || !r || !host.offsetParent || !r.width || clipped(active, r)) {
      active?.removeAttribute('data-glide-on');
      hide();
      return;
    }
    if (!active.hasAttribute('data-glide-on')) active.setAttribute('data-glide-on', '');
    const b = boxOf(active);
    paint(b, instant);
    if (opt.tray !== undefined) host.style.borderRadius = `calc(${b.radius} + ${opt.tray}px)`;
  };

  // 换页交接的滑动进行中：首次布局、字体加载引起的「立即跟随」不能把它打断
  let settleUntil = 0;
  const schedule = (instant: boolean): void => {
    instantNext ||= instant && performance.now() > settleUntil;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const i = instantNext;
      instantNext = false;
      place(i);
    });
  };

  /* ---------- 监听 ---------- */
  let rebuild = false;
  const mo = new MutationObserver((records) => {
    let relevant = false;
    for (const m of records) {
      const t = m.target instanceof Element ? m.target : m.target.parentElement;
      if (m.target === pill || m.target === mask) continue;
      if (m.type === 'childList') {
        const ours = [...m.addedNodes, ...m.removedNodes].every((n) => n === pill || n === mask);
        if (ours) continue;
      }
      if (m.type === 'attributes' && m.attributeName === 'data-glide-on') continue;
      if (m.type === 'attributes' && m.attributeName === 'style' && t === host) continue;
      relevant = true;
      // 选中状态变了不用重建副本（副本里每一项本来就是选中样式），内容和其他属性变了才重建
      if (!(m.type === 'attributes' && SELECTED.includes(m.attributeName ?? ''))) rebuild = true;
    }
    if (!relevant) return;
    if (rebuild && useMask) {
      rebuild = false;
      buildMask();
    }
    schedule(false);
  });
  mo.observe(host, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...WATCHED, ...SELECTED, 'aria-expanded', 'disabled', 'data-count', 'style'],
  });

  const ro = new ResizeObserver(() => schedule(true));
  ro.observe(host);
  // 可选项和组里的其他元素看边框盒：只改 padding 时内容盒不变，默认的内容盒监听收不到
  const box: ResizeObserverOptions = { box: 'border-box' };
  host.querySelectorAll(opt.items).forEach((el) => ro.observe(el, box));
  // 组里不是可选项的元素（侧栏的分区标题、Logo）变高变矮时，各项被推上推下、自己的尺寸却不变，也要跟随：
  // 例如跨过 1280 时分区标题的 max-height 过渡，最后一点高度变化晚于各项宽度的变化
  for (const el of host.children) if (el !== pill && el !== mask) ro.observe(el, box);
  const onResize = (): void => schedule(true);
  window.addEventListener('resize', onResize);
  const onScroll = (): void => syncScroll();
  host.addEventListener('scroll', onScroll, { passive: true });
  // 深色模式切换时，透明组的垫底色要重新取
  const themeMo = new MutationObserver(() => schedule(true));
  themeMo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme', 'data-contrast'],
  });
  const scheme = matchMedia('(prefers-color-scheme: dark)');
  scheme.addEventListener('change', onResize);
  const contrast = matchMedia('(prefers-contrast: more)');
  contrast.addEventListener('change', onResize);
  // 页面样式变了：遮罩副本换上新样式表，滑块按新尺寸重新定位
  const unwatchStyles = watchStyles(() => {
    if (useMask) buildMask();
    schedule(true);
  });

  /* ---------- 拖拽 ---------- */
  let press: {
    id: number;
    x: number;
    y: number;
    base: Box;
    axis: 'x' | 'y';
    min: number;
    max: number;
  } | null = null;
  let swallowClick = false;

  const items = (): HTMLElement[] =>
    [...host.querySelectorAll<HTMLElement>(opt.items)].filter(
      (el) => !el.closest('[data-bd-mask]') && el.getClientRects().length > 0,
    );

  const onPointerDown = (e: PointerEvent): void => {
    if (opt.drag === false || e.button !== 0 || e.pointerType === 'touch' || reducedMotion())
      return;
    const active = own(opt.active);
    const target = e.target instanceof Element ? e.target : null;
    if (!active || !current || !target || !active.contains(target)) return;
    if (target.closest('[data-part="close"], input, textarea')) return;
    const list = items().map(boxOf);
    if (list.length < 2) return;
    const spreadX = Math.max(...list.map((b) => b.x)) - Math.min(...list.map((b) => b.x));
    const spreadY = Math.max(...list.map((b) => b.y)) - Math.min(...list.map((b) => b.y));
    const axis = spreadY > spreadX ? 'y' : 'x';
    const start = (b: Box): number => (axis === 'x' ? b.x : b.y);
    const end = (b: Box): number => (axis === 'x' ? b.x + b.w : b.y + b.h);
    const base = current;
    press = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      base,
      axis,
      min: Math.min(...list.map(start)) - start(base),
      max: Math.max(...list.map(end)) - end(base),
    };
  };

  const onPointerMove = (e: PointerEvent): void => {
    if (!press || e.pointerId !== press.id) return;
    const d = press.axis === 'x' ? e.clientX - press.x : e.clientY - press.y;
    if (!dragging) {
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < 5) return;
      dragging = true;
      host.setPointerCapture(e.pointerId);
      host.setAttribute('data-glide-dragging', '');
    }
    const off = Math.max(press.min, Math.min(press.max, d));
    const b = press.base;
    paint(press.axis === 'x' ? { ...b, x: b.x + off } : { ...b, y: b.y + off }, true);
  };

  const onPointerUp = (e: PointerEvent): void => {
    if (!press || e.pointerId !== press.id) return;
    const wasDragging = dragging;
    const axis = press.axis;
    press = null;
    if (!wasDragging) return;
    dragging = false;
    host.removeAttribute('data-glide-dragging');
    if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId);
    swallowClick = true;
    setTimeout(() => (swallowClick = false), 0);
    const now = current;
    if (!now) return;
    const mid = axis === 'x' ? now.x + now.w / 2 : now.y + now.h / 2;
    let best: HTMLElement | null = null;
    let dist = Infinity;
    for (const el of items()) {
      const b = boxOf(el);
      const d = Math.abs((axis === 'x' ? b.x + b.w / 2 : b.y + b.h / 2) - mid);
      if (d < dist) {
        dist = d;
        best = el;
      }
    }
    const active = own(opt.active);
    // 先滑到最近的一项；是别的项时再「点击」它，交给原有的选中逻辑（链接会跳转）
    if (best) paint(boxOf(best), false);
    if (best && best !== active) setTimeout(() => best?.click(), 0);
    else schedule(false);
  };

  const onClickCapture = (e: MouseEvent): void => {
    if (!swallowClick) return;
    swallowClick = false;
    e.preventDefault();
    e.stopPropagation();
  };
  // 链接默认可以被拖出去（浏览器的拖放），在组里按住拖动时不要触发
  const onDragStart = (e: DragEvent): void => {
    if (press) e.preventDefault();
  };

  host.addEventListener('pointerdown', onPointerDown);
  host.addEventListener('pointermove', onPointerMove);
  host.addEventListener('pointerup', onPointerUp);
  host.addEventListener('pointercancel', onPointerUp);
  host.addEventListener('click', onClickCapture, true);
  host.addEventListener('dragstart', onDragStart);

  /* ---------- 换页交接（多页面网站） ---------- */
  const onLeave = (): void => {
    if (!opt.handoff || !current) return;
    try {
      sessionStorage.setItem(
        opt.handoff,
        JSON.stringify({ ...current, t: Date.now(), path: location.pathname }),
      );
    } catch {
      /* 存不了就不交接 */
    }
  };
  let handedOff: Box | null = null;
  if (opt.handoff) {
    try {
      const raw = sessionStorage.getItem(opt.handoff);
      sessionStorage.removeItem(opt.handoff);
      const saved = raw ? (JSON.parse(raw) as Box & { t: number; path: string }) : null;
      if (saved && Date.now() - saved.t < 4000 && saved.path !== location.pathname)
        handedOff = saved;
    } catch {
      handedOff = null;
    }
    window.addEventListener('pagehide', onLeave);
  }

  /* ---------- 首次定位 ---------- */
  place(true);
  if (handedOff && placed && !reducedMotion()) {
    // 先停在上一页的位置，下一帧起滑到这一页的选中项
    const target = current;
    settleUntil = performance.now() + 800;
    paint(handedOff, true);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const active = own(opt.active);
        if (target && active) paint(boxOf(active), false);
      }),
    );
  } else {
    document.fonts?.ready.then(() => schedule(true));
  }

  return () => {
    cancelAnimationFrame(raf);
    mo.disconnect();
    ro.disconnect();
    themeMo.disconnect();
    scheme.removeEventListener('change', onResize);
    contrast.removeEventListener('change', onResize);
    unwatchStyles();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pagehide', onLeave);
    host.removeEventListener('scroll', onScroll);
    host.removeEventListener('pointerdown', onPointerDown);
    host.removeEventListener('pointermove', onPointerMove);
    host.removeEventListener('pointerup', onPointerUp);
    host.removeEventListener('pointercancel', onPointerUp);
    host.removeEventListener('click', onClickCapture, true);
    host.removeEventListener('dragstart', onDragStart);
    host.querySelectorAll('[data-glide-on]').forEach((el) => el.removeAttribute('data-glide-on'));
    pill.remove();
    mask?.remove();
    if (opt.tray !== undefined) host.style.borderRadius = '';
  };
}

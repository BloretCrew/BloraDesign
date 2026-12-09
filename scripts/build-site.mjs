#!/usr/bin/env node
/**
 * 生成文档站 site/dist/（发布到 GitHub Pages），同时生成给 AI 用的 llms.txt、llms-full.txt。
 *
 *   node scripts/build-site.mjs
 *
 * 来源：
 *   site/guides/*.md       指南（首页、构图、写法、页面模式、给 AI 用）
 *   site/components/*.md   每个组件一页（写法见 site/README.md）
 *   DESIGN.md              组件页底部「规范」一节按 frontmatter 的 design 取对应章节
 *   recipes/pages/         示例页面，原样复制
 *   docs/decisions/        设计决策的对比页（当时的样稿），原样复制，不做 blora check
 *
 * 文档站本身也只用 Blora Design 写，pnpm check:site 会用 blora check 检查全部页面（实时示例也在里面）。
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(root, 'site');
// SITE_OUT 换输出目录；SITE_ONLY=tray,item 只生成这几个组件页（写文档时边写边检查用）
const OUT = process.env.SITE_OUT ?? join(SITE, 'dist');
const ONLY = process.env.SITE_ONLY ? new Set(process.env.SITE_ONLY.split(',')) : null;
const DIST = join(root, 'packages/blora-design/dist');
const PKG = JSON.parse(readFileSync(join(root, 'packages/blora-design/package.json'), 'utf8'));
/** 发布地址（llms.txt 里的绝对链接用） */
export const SITE_URL = (
  process.env.SITE_URL ?? 'https://bloretcrew.github.io/BloraDesign/'
).replace(/\/?$/, '/');
const REPO = 'https://github.com/BloretCrew/BloraDesign';

/* ------------------------------------------------------------------ 目录 */

/** 组件分组和顺序（test/site.test.ts 核对它覆盖了全部组件） */
/** 组件页标题里的写法：默认 bd-<文件名>；不是独立类名的（选择块、选项卡片）在 frontmatter 里写 code */
const codeOf = (name, meta) => meta?.code ?? `bd-${name}`;

export const GROUPS = [
  [
    '外壳与构图',
    [
      'app',
      'rail',
      'topbar',
      'page',
      'mosaic',
      'tile',
      'head',
      'stack',
      'layout',
      'toolbar',
      'scroll',
      'featured',
    ],
  ],
  ['托盘与列表', ['tray', 'chips', 'cards', 'item', 'list', 'table']],
  ['数据展示', ['stats', 'spec', 'ring', 'progress', 'chart', 'legend']],
  ['按钮与小块', ['button', 'group', 'split', 'pill', 'tag', 'avatar', 'kbd']],
  [
    '输入',
    [
      'form',
      'field',
      'input',
      'input-group',
      'textarea',
      'select',
      'date',
      'stepper',
      'slider',
      'switch',
      'checkbox',
      'radio',
      'dropzone',
      'segmented',
    ],
  ],
  ['导航', ['nav', 'tabs', 'breadcrumb', 'pager', 'steps', 'tree']],
  ['内容', ['prose', 'code', 'accordion', 'skeleton', 'empty']],
  [
    '反馈与浮层',
    [
      'alert',
      'toast',
      'savebar',
      'bulk',
      'tooltip',
      'popover',
      'popconfirm',
      'menu',
      'context',
      'modal',
      'drawer',
      'command',
    ],
  ],
];

/** 示例页面（recipes/pages，原样复制） */
export const PAGES = [
  ['home', '官网首页', '产品官网：首屏、功能页签、模板、价格与费用估算、客户评价、预约演示'],
  ['console', '控制台', '开始使用、总览、实例列表、详情、设置'],
  ['billing', '账单', '套餐、用量、发票、支付方式'],
  ['team', '协作', '看板、收件箱、日程、成员资料'],
  ['docs', '文档', '帮助中心、文章、更新日志、搜索'],
];

/** 组件全集：也原样复制，但不列进示例页面，只从示例页面目录页右上角的按钮进去 */
export const SHOWCASE = ['components', '组件全集', '全部组件放在一页上'];

/** 设计决策：docs/decisions 里的对比页 → 标题、日期、结论 */
export const DECISIONS = [
  [
    'canvas',
    '画布颜色',
    '2026-12',
    '从原来的 slate-55 往白色走了四档，选 B：浅色模式的画布换成 slate-30 #F3F4F9，全站一起换，深色模式不变',
  ],
  [
    'site-layout',
    '官网类页面的宽度与留白',
    '2026-12',
    '四个方案对比，选 B：最宽 1280、居中，段与段之间空 48，每段的标题直接放在画布上；段内仍然拼在一起，控制台类页面仍然铺满',
  ],
  [
    'accent-picker',
    '主题色选择器',
    '2026-12',
    '五种写法对比（色点、双色圆片、色条、列表、只放色点），选 C：色条。一排圆角色块，选中的那块变宽、用主按钮色写上对勾和名字',
  ],
  [
    'scheme',
    '主题色与强调样式',
    '2026-12',
    '强调样式选 D：强调格（领头标记换成主色实底），取代角落弧线。主题色：灰色不动、只换主色一组；二十个方案里留下雾粉（默认）、玫瑰、海蓝、青碧、墨黑，放进主题设定（data-accent）',
  ],
  [
    'theme-menu',
    '深浅色按钮与主题设定',
    '2026-12',
    '深浅色切换按钮放在顶栏上，配色和高对比模式收进「主题设定」浮层',
  ],
  [
    'rail-size',
    '侧栏尺寸',
    '2026-12',
    '三档对比，选 B：导航项 40、图标 18、宽 204、收起 60、外圆角 30',
  ],
  [
    'contrast',
    '主按钮对比度与无障碍标准',
    '2026-12',
    '五轮方案。WCAG 2 AA 为主、APCA 为辅；默认主色 #CB7868，高对比模式完全达标',
  ],
  [
    'phase-1',
    '第 ① 阶段：主按钮对比度、字体',
    '2026-11',
    '主按钮暂不改；打包 Inter + JetBrains Mono',
  ],
];

/** 指南：文件名 → 侧栏图标 */
export const GUIDES = [
  ['index', 'house'],
  ['writing', 'code'],
  ['layout', 'layout-grid'],
  ['patterns', 'puzzle'],
  ['ai', 'sparkles'],
];

/* ------------------------------------------------------------------ 读文件 */

/** 读 markdown：开头 --- 之间是 key: value 的 frontmatter */
export function readDoc(file) {
  const src = readFileSync(file, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  if (m) {
    for (const line of m[1].split('\n')) {
      const i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return { meta, body: m ? src.slice(m[0].length) : src, source: src };
}

/** DESIGN.md 里某一节（### 或 ## 标题）的正文，到下一个同级或更高标题为止 */
export function designSection(title) {
  const md = readFileSync(join(root, 'DESIGN.md'), 'utf8');
  const lines = md.split('\n');
  const start = lines.findIndex(
    (l) => /^#{2,3} /.test(l) && l.replace(/^#+ /, '').trim() === title,
  );
  if (start < 0) throw new Error(`DESIGN.md 里没有「${title}」这一节`);
  const level = lines[start].match(/^#+/)[0].length;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const h = lines[i].match(/^(#+) /);
    if (h && h[1].length <= level) {
      end = i;
      break;
    }
  }
  return lines
    .slice(start + 1, end)
    .join('\n')
    .trim();
}

/** 从示例页面里收集 Lucide 图标（<symbol id="i-…">），文档站按需放进每页的 sprite */
function collectIcons() {
  const icons = new Map();
  const dirs = [join(root, 'recipes/pages'), join(SITE, 'icons')];
  for (const dir of dirs) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((n) => /\.(html|svg)$/.test(n))) {
      const src = readFileSync(join(dir, f), 'utf8');
      for (const m of src.matchAll(/<symbol id="(i-[\w-]+)"[\s\S]*?<\/symbol>/g)) {
        if (!icons.has(m[1])) icons.set(m[1], m[0].replace(/\n\s*/g, ' '));
      }
    }
  }
  return icons;
}

/* ------------------------------------------------------------------ 小工具 */

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const icon = (name, size = 15) =>
  `<svg data-icon width="${size}" height="${size}" aria-hidden="true"><use href="#i-${name}" /></svg>`;
/** 顶栏右边：深浅色切换按钮 + 主题设定（配色、主题色、一行高对比模式），写法见 site/components/topbar.md */
const DISPLAY = `<button type="button" class="bd-button" data-shape="icon" data-bd-display="theme" aria-label="深色模式" data-tip="深色模式">${icon('moon')}${icon('sun')}</button>
            <div class="bd-popover" data-bd-display="settings">
              <button type="button" class="bd-button" data-shape="icon" data-part="trigger" aria-label="主题设定" data-tip="主题设定">${icon('palette')}</button>
              <div data-part="panel" popover>
                <span data-part="label">配色</span>
                <div class="bd-segmented" role="radiogroup" aria-label="配色" data-bd-display="scheme">
                  <button type="button" role="radio" aria-checked="true" data-value="system">${icon('monitor', 14)}跟随系统</button>
                  <button type="button" role="radio" aria-checked="false" data-value="light">${icon('sun', 14)}浅色</button>
                  <button type="button" role="radio" aria-checked="false" data-value="dark">${icon('moon', 14)}深色</button>
                </div>
                <span data-part="label">主题色</span>
                <div role="radiogroup" aria-label="主题色" data-bd-display="accent">
                  <button type="button" role="radio" aria-checked="true" data-value="blush" data-tip="雾粉">雾粉</button>
                  <button type="button" role="radio" aria-checked="false" data-value="ruby" data-tip="玫瑰">玫瑰</button>
                  <button type="button" role="radio" aria-checked="false" data-value="ocean" data-tip="海蓝">海蓝</button>
                  <button type="button" role="radio" aria-checked="false" data-value="teal" data-tip="青碧">青碧</button>
                  <button type="button" role="radio" aria-checked="false" data-value="graphite" data-tip="墨黑">墨黑</button>
                </div>
                <label data-part="row">高对比模式<button type="button" class="bd-switch" role="switch" aria-checked="false" aria-label="高对比模式" data-bd-display="contrast"></button></label>
              </div>
            </div>`;
const slug = (s, used) => {
  let base =
    s
      .toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/[^\w一-龥-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 's';
  let id = base;
  for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
  used.add(id);
  return id;
};
const inline = (text) => marked.parseInline(text);
/** 一句话说明（summary）：只认行内 Markdown，反引号外面的 <标签> 当文字显示，不当成 HTML */
const inlineSummary = (text) =>
  inline(
    text
      .split(/(`[^`]*`)/)
      .map((part, i) => (i % 2 ? part : part.replace(/</g, '&lt;').replace(/>/g, '&gt;')))
      .join(''),
  );

/* ------------------------------------------------------------------ 表格 */

/** 估算一段文字的显示宽度（px）：中文 13、英文 7.2、等宽代码 7.3 */
function textWidth(text, code = false) {
  let w = 0;
  for (const ch of text)
    w += /[\u2E80-\u9FFF\uFF00-\uFFEF\u3000-\u303F]/.test(ch) ? 13 : code ? 7.3 : 7.2;
  return w;
}

/** 单元格：总宽度，以及不能断开的最长一段（行内代码整段、或者短标签整段） */
function measureCell(raw) {
  const plain = raw.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|__/g, '');
  // 行内代码在空格处可以换行（属性之间），一段里最长的「词」不能断开
  const codes = [...plain.matchAll(/`([^`]+)`/g)].flatMap((m) =>
    m[1].split(' ').map((w) => textWidth(w, true)),
  );
  const words = plain
    .replace(/`[^`]+`/g, ' ')
    .split(/[\s，、；。：,;]+/)
    .filter(Boolean)
    .map((t) => (/^[\x21-\x7E]+$/.test(t) ? textWidth(t) : 0));
  const total = textWidth(plain.replace(/`/g, ''));
  // 很短的内容（「2 × 2」「默认 1」）整段不断开
  return { total, unit: total <= 90 ? total : Math.max(0, ...codes, ...words) };
}

/**
 * Markdown 表格 → 托盘表格（bd-table data-variant="tray"）：每行一个白色小格。
 * 列宽按内容估算：每列至少放得下最长的一段不能断开的内容（行内代码、英文词；第一列是整段标签），
 * 其余空间按各列文字量分配。整张表放不下时（手机）在 bd-scroll 里横向滚动，不把字挤成竖排。
 */
marked.use({
  renderer: {
    table(token) {
      const rows = [token.header, ...token.rows];
      const cols = token.header.map((_, c) => {
        const cells = rows.map((r) => measureCell(r[c]?.text ?? ''));
        const first = c === 0;
        const min =
          Math.ceil(
            Math.max(
              ...cells.map((m) => (first ? Math.min(m.total, 180) : Math.min(m.unit, 260))),
              28,
            ),
          ) + 26;
        // 比例只看正文各行（表头只决定最小宽度）
        const body = cells.slice(1);
        const weight = Math.max(1, Math.round(Math.max(...body.map((m) => m.total)) / 40));
        return { min, weight: Math.min(weight, 12) };
      });
      const template = cols.map((c) => `minmax(${c.min}px, ${c.weight}fr)`).join(' ');
      const minWidth = cols.reduce((n, c) => n + c.min, 0) + 10;
      const cell = (tag, c) => {
        const align = c.align ? ` data-align="${c.align === 'right' ? 'end' : c.align}"` : '';
        // 代码在空格处换行、词里面不断开（不在 data- 这样的连字符后面断）
        const body = this.parser
          .parseInline(c.tokens)
          .replace(/<code>([\s\S]*?)<\/code>/g, (_, code) =>
            code.includes(' ')
              ? `<code data-site="wrap">${code
                  .split(' ')
                  .map((w) => `<span>${w}</span>`)
                  .join(' ')}</code>`
              : `<code>${code}</code>`,
          );
        return `<${tag}${align}>${body}</${tag}>`;
      };
      return `<div class="bd-scroll" data-site="table"><table class="bd-table" data-variant="tray" style="--bd-table-columns: ${template}; min-width: ${minWidth}px">
<thead><tr>${token.header.map((c) => cell('th', c)).join('')}</tr></thead>
<tbody>${token.rows.map((r) => `<tr>${r.map((c) => cell('td', c)).join('')}</tr>`).join('\n')}</tbody>
</table></div>\n`;
    },
  },
});

/** 代码块：bd-code，右上角复制 */
function codeBlock(text, lang = 'html', caption = lang) {
  return `<figure class="bd-code">
  <figcaption><span>${esc(caption)}</span><button type="button" class="bd-button" data-variant="ghost" data-size="sm" data-part="copy">${icon('copy', 13)}<span>复制</span></button></figcaption>
  <pre><code>${highlight(text, lang)}</code></pre>
</figure>`;
}

/** 只给注释上色：HTML 的 <!-- -->，JS / CSS / shell 的 // 和 # 行注释 */
function highlight(text, lang) {
  const e = esc(text.replace(/\n$/, ''));
  if (lang === 'html')
    return e.replace(/&lt;!--[\s\S]*?--&gt;/g, (c) => `<span data-tone="comment">${c}</span>`);
  if (lang === 'bash' || lang === 'sh')
    return e.replace(/^(\s*#.*)$/gm, '<span data-tone="comment">$1</span>');
  return e.replace(/(^|\s)(\/\/.*)$/gm, '$1<span data-tone="comment">$2</span>');
}

/** marked 直接输出的 <pre><code> 换成 bd-code（长文里的代码块要能横向滚动、能复制） */
function proseCode(html) {
  return html.replace(
    /<pre><code(?: class="language-([\w-]+)")?>([\s\S]*?)<\/code><\/pre>/g,
    (_, lang = 'text', code) => `<figure class="bd-code">
  <figcaption><span>${lang}</span><button type="button" class="bd-button" data-variant="ghost" data-size="sm" data-part="copy">${icon('copy', 13)}<span>复制</span></button></figcaption>
  <pre><code>${code.replace(/\n$/, '')}</code></pre>
</figure>`,
  );
}

/* ------------------------------------------------------------------ markdown → 页面 */

/**
 * 正文：每个 ## 是一个格子（标题 + 紧跟的第一段做格子说明），格子里：
 *   ```html preview   实时预览 + 代码
 *   ```html canvas    预览直接放在页面画布上（构图类组件：拼图、格子、外壳），代码放进格子
 *   ```html do / dont 对照：「这样写」「不要这样写」两栏，只显示代码，不渲染
 *   其他代码块        普通代码块
 *   其余内容          bd-prose
 */
function renderBody(body, ids) {
  const tokens = marked.lexer(body);
  const sections = [];
  let cur = null;
  const intro = [];
  for (const t of tokens) {
    if (t.type === 'heading' && t.depth === 2) {
      cur = { title: t.text, tokens: [] };
      sections.push(cur);
    } else if (cur) cur.tokens.push(t);
    else if (t.type !== 'space') intro.push(t);
  }
  const toc = [];
  let html = '';
  if (intro.length) {
    html += `<article class="bd-tile"><div class="bd-prose">${marked.parser(intro)}</div></article>`;
  }
  for (const s of sections) {
    const id = slug(s.title, ids);
    toc.push([id, s.title]);
    const toks = s.tokens.filter((t) => t.type !== 'space');
    let lead = '';
    if (toks[0]?.type === 'paragraph') lead = `<p>${inline(toks.shift().text)}</p>`;
    let inner = '';
    let canvas = '';
    let prose = [];
    let compare = [];
    const flushProse = () => {
      if (prose.length) inner += `<div class="bd-prose">${marked.parser(prose)}</div>`;
      prose = [];
    };
    const flushCompare = () => {
      if (!compare.length) return;
      inner += `<div data-site="compare">${compare
        .map(
          ({ kind, text }) =>
            `<div><span class="bd-pill" data-tone="${kind === 'do' ? 'sand' : 'rose'}">${kind === 'do' ? '这样写' : '不要这样写'}</span>${codeBlock(text)}</div>`,
        )
        .join('')}</div>`;
      compare = [];
    };
    for (const t of toks) {
      if (t.type === 'code') {
        const [lang = '', mode = ''] = (t.lang ?? '').split(/\s+/);
        if (mode === 'do' || mode === 'dont') {
          flushProse();
          compare.push({ kind: mode, text: t.text });
          continue;
        }
        flushCompare();
        flushProse();
        if (mode === 'preview') {
          inner += `<div data-site="preview">\n${t.text}\n</div>${codeBlock(t.text, lang)}`;
        } else if (mode === 'canvas') {
          canvas += `\n${t.text}\n`;
          inner += codeBlock(t.text, lang);
        } else inner += codeBlock(t.text, lang || 'text');
        continue;
      }
      flushCompare();
      prose.push(t);
    }
    flushCompare();
    flushProse();
    // 格子直接放在主栏里（编号、圆角由 bd-layout 负责）；画布预览放在格子前面
    html += `${canvas}<article class="bd-tile" id="${id}">
  <header class="bd-head"><h2>${inline(s.title)}</h2>${lead}</header>
  ${inner}
</article>\n`;
  }
  return { html, toc };
}

/**
 * 文档里的站内链接写成相对站点根目录的 .md 路径（guides/layout.md、components/tray.md），
 * 这样 llms-full.txt 里也能用；生成网页时改成当前页面能用的 .html 相对路径
 */
function fixLinks(html, depth) {
  const up = '../'.repeat(depth);
  return html.replace(
    /href="((?:guides|components)\/[\w-]+\.md|pages\/[\w-]+\.(?:md|html)|index\.md|DESIGN\.md)(#[^"]*)?"/g,
    (_, path, hash = '') =>
      `href="${up}${path === 'DESIGN.md' ? path : path.replace(/\.md$/, '.html')}${hash}"`,
  );
}

/* ------------------------------------------------------------------ 外壳 */

function rail(depth, active) {
  const up = '../'.repeat(depth);
  const item = (href, ico, text, key) =>
    `<a href="${up}${href}"${active === key ? ' aria-current="page"' : ''}>${icon(ico, 19)}<span>${text}</span></a>`;
  return `<nav class="bd-rail" aria-label="文档导航">
  <a data-part="brand" href="${up}index.html"><span data-part="logo">${LOGO}</span><span>Blora Design</span></a>
  <p data-part="section">开始</p>
  ${item('index.html', 'house', '介绍', 'index')}
  ${item('guides/writing.html', 'code', '写法', 'writing')}
  ${item('guides/layout.html', 'layout-grid', '构图', 'layout')}
  <p data-part="section">参考</p>
  ${item('components/index.html', 'box', '组件', 'components')}
  ${item('guides/patterns.html', 'puzzle', '页面模式', 'patterns')}
  ${item('pages/index.html', 'app-window', '示例页面', 'pages')}
  ${item('guides/ai.html', 'sparkles', '给 AI 用', 'ai')}
  ${item('decisions/index.html', 'history', '设计决策', 'decisions')}
  <div data-part="foot">
    <button type="button" data-part="collapse" aria-expanded="true" aria-label="收起侧栏">${icon('panel-left-close', 19)}<span>收起侧栏</span></button>
  </div>
</nav>`;
}

// 和示例页面同一个 Logo：虚线圆环 + 中心圆点 + 缺口处的小圆点
const LOGO = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.8" stroke-dasharray="34.98 9" stroke-linecap="round" transform="rotate(-4 10 10)" /><circle cx="10" cy="10" r="2.6" fill="currentColor" /><circle cx="15.5" cy="5.2" r="1.8" fill="currentColor" /></svg>`;

function shell({ title, depth, active, crumbs, body, description }) {
  const up = '../'.repeat(depth);
  const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(title)} · Blora Design</title>
    <meta name="description" content="${esc(description ?? '')}" />
    <link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="${up}assets/blora.css" />
    <link rel="stylesheet" href="${up}assets/site.css" />
    <script type="importmap">{ "imports": { "@bloret-crew/blora-design": "${up || './'}assets/blora.js" } }</script>
    <!-- blocking="render"：首帧之前运行时已经就位，换页时侧栏的选中底能从上一页的位置滑过来 -->
    <script type="module" src="${up}assets/blora.js" blocking="render"></script>
    <script type="module" src="${up}assets/site.js"></script>
  </head>
  <body>
    __SPRITE__
    <div class="bd-app">
      ${rail(depth, active)}
      <main class="bd-page">
        <header class="bd-topbar">
          <nav class="bd-breadcrumb" aria-label="位置">
            ${crumbs.map(([text, href], i) => (i === crumbs.length - 1 ? `<span aria-current="page">${esc(text)}</span>` : `<a href="${up}${href}">${esc(text)}</a>`)).join('\n            ')}
          </nav>
          <div data-part="end">
            ${DISPLAY}
            <a class="bd-button" data-shape="icon" href="${REPO}" aria-label="GitHub 仓库">${icon('github')}</a>
          </div>
        </header>
        ${body}
      </main>
    </div>
  </body>
</html>
`;
  const used = new Set([...html.matchAll(/#(i-[\w-]+)/g)].map((m) => m[1]));
  const missing = [...used].filter((n) => !ICONS.has(n));
  if (missing.length)
    throw new Error(
      `「${title}」用到的图标没有 symbol：${missing.join('、')}（放进 site/icons/*.svg）`,
    );
  const sprite = `<!-- Lucide 图标（ISC License · lucide.dev） -->\n    <svg hidden>${[...used].map((n) => ICONS.get(n)).join('')}</svg>`;
  return html.replace('__SPRITE__', sprite);
}

/** 页首格子 */
function pageHead({ eyebrow, title, summary, end = '' }) {
  return `<header class="bd-tile" data-variant="page">
          ${eyebrow ? `<p data-part="eyebrow">${eyebrow}</p>` : ''}
          <h1>${title}</h1>
          <p>${summary}</p>
          ${end ? `<div data-part="end">${end}</div>` : ''}
        </header>`;
}

/** 左边目录 + 正文 */
function withToc(toc, main) {
  if (!toc.length) return `<div data-site="main">${main}</div>`;
  return `<div class="bd-layout" style="--bd-columns: 208px minmax(0, 1fr)">
          <nav class="bd-nav" data-orientation="vertical" data-density="compact" data-spy aria-label="本页目录">
            <p data-part="label">本页</p>
            ${toc.map(([id, t], i) => `<a href="#${id}"${i === 0 ? ' aria-current="location"' : ''}>${inline(t).replace(/<[^>]+>/g, '')}</a>`).join('\n            ')}
          </nav>
          <div data-part="main">${main}</div>
        </div>`;
}

/* ------------------------------------------------------------------ 生成 */

let ICONS;

export function loadComponents() {
  const dir = join(SITE, 'components');
  const docs = new Map();
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    if (ONLY && !ONLY.has(f.replace(/\.md$/, ''))) continue;
    const doc = readDoc(join(dir, f));
    docs.set(f.replace(/\.md$/, ''), doc);
  }
  return docs;
}

export function build() {
  ICONS = collectIcons();
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(join(OUT, 'assets'), { recursive: true });
  mkdirSync(join(OUT, 'components'), { recursive: true });
  mkdirSync(join(OUT, 'guides'), { recursive: true });

  // 框架产物与站点自己的样式、脚本
  for (const f of ['blora.css', 'blora.js', 'patterns.css'])
    cpSync(join(DIST, f), join(OUT, 'assets', f));
  if (existsSync(join(DIST, 'fonts')))
    cpSync(join(DIST, 'fonts'), join(OUT, 'assets/fonts'), { recursive: true });
  for (const f of ['site.css', 'site.js', 'favicon.svg'])
    cpSync(join(SITE, f), join(OUT, 'assets', f));

  const docs = loadComponents();
  const order = GROUPS.flatMap(([, names]) => names).filter((n) => docs.has(n));

  /* 指南 */
  for (const [name] of GUIDES) {
    const doc = readDoc(join(SITE, 'guides', `${name}.md`));
    const depth = name === 'index' ? 0 : 1;
    const ids = new Set();
    const { html, toc } = renderBody(doc.body, ids);
    const page = shell({
      title: doc.meta.title,
      description: doc.meta.summary,
      depth,
      active: name,
      crumbs:
        name === 'index'
          ? [['Blora Design', 'index.html']]
          : [['Blora Design', 'index.html'], [doc.meta.title]],
      body:
        pageHead({
          eyebrow: (doc.meta.eyebrow ?? '').replace('__VERSION__', `v${PKG.version}`),
          title: esc(doc.meta.title),
          summary: inlineSummary(doc.meta.summary ?? ''),
        }) + withToc(toc, fixLinks(html, depth)),
    });
    writeFileSync(join(OUT, name === 'index' ? 'index.html' : `guides/${name}.html`), page);
    writeFileSync(join(OUT, name === 'index' ? 'index.md' : `guides/${name}.md`), doc.source);
  }

  /* 组件页 */
  order.forEach((name, i) => {
    const doc = docs.get(name);
    const { meta } = doc;
    const ids = new Set();
    const { html, toc } = renderBody(doc.body, ids);
    let rules = '';
    if (meta.design) {
      const sec = designSection(meta.design);
      const id = slug('规范', ids);
      toc.push([id, '规范']);
      rules = `<article class="bd-tile" id="${id}">
  <header class="bd-head"><h2>规范</h2><p>DESIGN.md · ${esc(meta.design)}</p></header>
  <div class="bd-prose">${proseCode(marked.parse(sec.replace(/^#{3,6} /gm, '#### ')))}</div>
</article>`;
    }
    const prev = order[i - 1];
    const next = order[i + 1];
    const pager = `<nav class="bd-mosaic" data-cols="2" data-index="none" aria-label="上一个和下一个组件">
  ${prev ? `<a class="bd-tile" href="${prev}.html"><p data-part="eyebrow">上一个</p><h2>${esc(docs.get(prev).meta.title)} <code>${esc(codeOf(prev, docs.get(prev).meta))}</code></h2></a>` : '<span></span>'}
  ${next ? `<a class="bd-tile" href="${next}.html"><p data-part="eyebrow">下一个</p><h2>${esc(docs.get(next).meta.title)} <code>${esc(codeOf(next, docs.get(next).meta))}</code></h2></a>` : '<span></span>'}
</nav>`;
    const group = GROUPS.find(([, n]) => n.includes(name))?.[0] ?? '';
    const page = shell({
      title: `${meta.title} ${codeOf(name, meta)}`,
      description: meta.summary,
      depth: 1,
      active: 'components',
      crumbs: [['Blora Design', 'index.html'], ['组件', 'components/index.html'], [meta.title]],
      body:
        pageHead({
          eyebrow: esc(group),
          title: `${esc(meta.title)} <code>${esc(codeOf(name, meta))}</code>`,
          summary: inlineSummary(meta.summary ?? ''),
          end: `<a class="bd-button" data-variant="ghost" href="${name}.md">${icon('file-text', 14)}<span>Markdown</span></a>`,
        }) + withToc(toc, fixLinks(html + rules, 1) + pager),
    });
    writeFileSync(join(OUT, 'components', `${name}.html`), page);
    writeFileSync(join(OUT, 'components', `${name}.md`), doc.source);
  });

  /* 组件索引：每组一个格子，托盘里一行一个组件。
     两列瀑布流：每列上下叠放（bd-stack），格子保持自己的高度；按估算高度把各组分到两列，让两列尽量一样高
     （每列里保持分组原来的先后）。窄屏变成一列时先左列、后右列 */
  // 估算高度：每行一个组件、行高基本一致；标题约占两行
  const weight = ([, names]) => 2 + names.filter((n) => docs.has(n)).length;
  const weights = GROUPS.map(weight);
  const total = weights.reduce((a, b) => a + b, 0);
  let left = 1;
  let best = Infinity;
  // 分组不多（< 16），逐个试所有分法；第一组固定在左列
  for (let mask = 1; mask < 1 << GROUPS.length; mask += 2) {
    const sum = weights.reduce((acc, w, i) => (mask & (1 << i) ? acc + w : acc), 0);
    const gap = Math.abs(total - 2 * sum);
    if (gap < best) [best, left] = [gap, mask];
  }
  const tiles = GROUPS.map(([g, names]) => {
    const rows = names
      .filter((n) => docs.has(n))
      .map(
        (n) =>
          `<a class="bd-item" href="${n}.html"><div><span>${esc(docs.get(n).meta.title)} <code>${esc(codeOf(n, docs.get(n).meta))}</code></span><small>${inlineSummary(docs.get(n).meta.summary ?? '').replace(/<\/?p>/g, '')}</small></div><span data-part="go">${icon('chevron-right', 14)}</span></a>`,
      )
      .join('\n');
    return `<article class="bd-tile"><header class="bd-head"><h2>${esc(g)}</h2><p>${names.length} 个组件</p></header><nav class="bd-tray" aria-label="${esc(g)}">${rows}</nav></article>`;
  });
  writeFileSync(
    join(OUT, 'components/index.html'),
    shell({
      title: '组件',
      description: '全部组件',
      depth: 1,
      active: 'components',
      crumbs: [['Blora Design', 'index.html'], ['组件']],
      body:
        pageHead({
          eyebrow: 'Reference',
          title: '组件',
          summary: `${order.length} 个组件。每个组件一页：实时示例、可复制的 HTML、写法、对照和规范。`,
        }) +
        `<section class="bd-mosaic" data-cols="2" data-align="start"><div class="bd-stack">${tiles.filter((_, i) => left & (1 << i)).join('\n')}</div><div class="bd-stack">${tiles.filter((_, i) => !(left & (1 << i))).join('\n')}</div></section>`,
    }),
  );

  /* 示例页面：原样复制，改资源路径 */
  mkdirSync(join(OUT, 'pages'), { recursive: true });
  copyPages(join(OUT, 'pages'), '../assets/');
  writeFileSync(
    join(OUT, 'pages/index.html'),
    shell({
      title: '示例页面',
      description: '只用 Blora Design 写的整页示例',
      depth: 1,
      active: 'pages',
      crumbs: [['Blora Design', 'index.html'], ['示例页面']],
      body:
        pageHead({
          eyebrow: 'Examples',
          title: '示例页面',
          summary: '只用框架写的整页，没有一行页面自己的样式。可以直接打开源码照着写。',
          end: `<a class="bd-button" href="${SHOWCASE[0]}.html">${icon('layout-grid', 14)}${SHOWCASE[1]}</a>`,
        }) +
        `<section class="bd-mosaic" data-cols="1"><article class="bd-tile"><header class="bd-head"><h2>五个整页</h2><p>官网首页是一整页，其余四页用左侧导航切换场景</p></header><nav class="bd-tray" aria-label="示例页面">${PAGES.map(
          ([p, t, d]) =>
            `<a class="bd-item" href="${p}.html"><div><span>${t} <code>${p}.html</code></span><small>${d}</small></div><span data-part="go">${icon('chevron-right', 14)}</span></a>`,
        ).join('\n')}</nav></article></section>`,
    }),
  );

  /* 设计决策：对比页原样复制（当时的样稿，可以直接点着试），加一个目录页 */
  copyDecisions(join(OUT, 'decisions'));
  writeFileSync(
    join(OUT, 'decisions/index.html'),
    shell({
      title: '设计决策',
      description: 'Blora Design 3.0 做取舍时的对比页',
      depth: 1,
      active: 'decisions',
      crumbs: [['Blora Design', 'index.html'], ['设计决策']],
      body:
        pageHead({
          eyebrow: 'Decisions',
          title: '设计决策',
          summary:
            '拿不准的地方先做几个方案放在一起比，选定后写进 DESIGN.md。这里留着当时的对比页，页面用的是现在的框架，只有页面自己写的那部分保持原样。',
        }) +
        `<section class="bd-mosaic" data-cols="1"><article class="bd-tile"><header class="bd-head"><h2>对比页</h2><p>新的在前</p></header><nav class="bd-tray" aria-label="设计决策">${DECISIONS.map(
          ([p, t, d, r]) =>
            `<a class="bd-item" href="${p}.html"><div><span>${t}</span><small>${d} · ${r}</small></div><span data-part="go">${icon('chevron-right', 14)}</span></a>`,
        ).join('\n')}</nav></article></section>`,
    }),
  );

  /* 规范原文、Markdown 目录、给 AI 的入口 */
  cpSync(join(root, 'DESIGN.md'), join(OUT, 'DESIGN.md'));
  writeFileSync(join(OUT, 'components/index.md'), componentIndexMd(docs));
  writeFileSync(join(OUT, 'pages/index.md'), pagesIndexMd());
  const llms = buildLlms(docs, order, { base: SITE_URL, design: `${SITE_URL}DESIGN.md` });
  writeFileSync(join(OUT, 'llms.txt'), llms.index);
  writeFileSync(join(OUT, 'llms-full.txt'), llms.full);

  // 完整构建时，同一份文档也放进 npm 包（写文档时用 SITE_OUT / SITE_ONLY 局部构建，不动包）
  if (!ONLY && !process.env.SITE_OUT) packageDocs(docs, order);
  return { pages: order.length + GUIDES.length + 3, components: order.length };
}

/** 示例页面复制到 dir，资源路径改成 assets */
function copyPages(dir, assets) {
  mkdirSync(dir, { recursive: true });
  for (const [p] of [...PAGES, SHOWCASE]) {
    const src = readFileSync(join(root, 'recipes/pages', `${p}.html`), 'utf8').replaceAll(
      '../../packages/blora-design/dist/',
      assets,
    );
    writeFileSync(join(dir, `${p}.html`), src);
  }
}

/** 设计决策的对比页复制到 dir，资源路径改成文档站里的位置 */
function copyDecisions(dir) {
  mkdirSync(dir, { recursive: true });
  for (const [p] of DECISIONS) {
    const src = readFileSync(join(root, 'docs/decisions', `${p}.html`), 'utf8')
      .replaceAll('../../packages/blora-design/dist/', '../assets/')
      .replaceAll('../../recipes/pages/', '../pages/');
    writeFileSync(join(dir, `${p}.html`), src);
  }
}

function componentIndexMd(docs) {
  return [
    '# 组件',
    '',
    ...GROUPS.flatMap(([g, names]) => [
      `## ${g}`,
      '',
      ...names
        .filter((n) => docs.has(n))
        .map(
          (n) =>
            `- [${docs.get(n).meta.title} ${codeOf(n, docs.get(n).meta)}](${n}.md)：${docs.get(n).meta.summary}`,
        ),
      '',
    ]),
  ].join('\n');
}

function pagesIndexMd() {
  return [
    '# 示例页面',
    '',
    '只用 Blora Design 写的整页，没有一行页面自己的样式。官网首页是一整页；其余几页有多个场景（`location.hash` 切换）。直接读 HTML 源码照着写。',
    '',
    '页面末尾的脚本是示例页自己的：场景切换、`data-toast`（点击后调用 `toast()`）由它实现，不是框架的功能；照着写时把需要的那几行一起抄过去。顶栏的深浅色按钮和「主题设定」是框架的（`data-bd-display`，见顶栏组件）。',
    '',
    ...PAGES.map(([p, t, d]) => `- [${t}](${p}.html)：${d}`),
    '',
    `另有 [${SHOWCASE[1]}](${SHOWCASE[0]}.html)：${SHOWCASE[2]}。`,
    '',
  ].join('\n');
}

/**
 * npm 包里的 AI 入口（packages/blora-design，已加入 .gitignore，发布前由 prepack 生成）：
 *   DESIGN.md、llms.txt、llms-full.txt、docs/（指南、组件文档、示例页面）
 */
function packageDocs(docs, order) {
  const pkg = join(root, 'packages/blora-design');
  const dir = join(pkg, 'docs');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'guides'), { recursive: true });
  mkdirSync(join(dir, 'components'), { recursive: true });
  cpSync(join(root, 'DESIGN.md'), join(pkg, 'DESIGN.md'));
  for (const [name] of GUIDES) {
    cpSync(
      join(SITE, 'guides', `${name}.md`),
      join(dir, name === 'index' ? 'index.md' : `guides/${name}.md`),
    );
  }
  for (const n of order) writeFileSync(join(dir, 'components', `${n}.md`), docs.get(n).source);
  writeFileSync(join(dir, 'components/index.md'), componentIndexMd(docs));
  copyPages(join(dir, 'pages'), '../../dist/');
  writeFileSync(join(dir, 'pages/index.md'), pagesIndexMd());
  // 文档里写的是相对站点根目录的路径（guides/x.md）；包里 docs/ 就是这个根，DESIGN.md 在上一级
  for (const f of readdirSync(dir, { recursive: true }).filter((n) => String(n).endsWith('.md'))) {
    const file = join(dir, String(f));
    const depth = String(f).split('/').length - 1;
    const up = '../'.repeat(depth);
    const src = readFileSync(file, 'utf8').replace(
      /\]\(((?:guides|components|pages)\/[\w-]+\.(?:md|html)|index\.md|DESIGN\.md)(#[^)]*)?\)/g,
      (_, path, hash = '') => `](${path === 'DESIGN.md' ? `${up}../DESIGN.md` : up + path}${hash})`,
    );
    writeFileSync(file, src);
  }
  const llms = buildLlms(docs, order, { base: './docs/', design: './DESIGN.md' });
  writeFileSync(join(pkg, 'llms.txt'), llms.index);
  writeFileSync(join(pkg, 'llms-full.txt'), llms.full);
}

/* ------------------------------------------------------------------ llms.txt */

/**
 * llms.txt：一句话介绍、硬规则、指南和组件的链接（链到 .md 原文）。
 * llms-full.txt：DESIGN.md 正文 + 全部指南和组件文档，一次读完。
 * base 是文档的链接前缀、design 是 DESIGN.md 的地址：文档站用发布地址，npm 包里用相对路径
 */
export function buildLlms(docs, all, { base, design }) {
  const order = all.filter((n) => docs.has(n));
  const guide = (name) => readDoc(join(SITE, 'guides', `${name}.md`));
  const lines = [
    '# Blora Design',
    '',
    `> ${PKG.description}。写普通 HTML：一个元素一个 bd- 类名，变体用 data-*，状态用 ARIA；引入 blora.css 和自动接管的 blora.js，不需要初始化。`,
    '',
    '写页面之前先读 DESIGN.md（唯一规范）和「写法」「构图」两篇指南；写完用 `npx blora check <页面>` 自查，有问题就按报告改到通过。',
    '',
    '硬规则：',
    '- 零描边：不画 border、outline、分隔线；不用渐变、不用大色块。',
    '- 不写死颜色：只用 --bd-* 变量。',
    '- 不出现原生控件外观：不用 <select>、<progress>、title 属性、alert()、原生日期框。',
    '- 一个元素最多一个 bd- 类；变体用 data-*；状态只用 ARIA / 原生状态，不加 .active。',
    '- 格子（bd-tile）里最大的一段竖向空白不超过 40px：空了就改构图，不要加填充物。',
    '',
    '## 规范与指南',
    '',
    `- [DESIGN.md](${design})：设计语言、设计变量、构图规则、全部组件的视觉规范`,
    ...GUIDES.map(([name]) => {
      const d = guide(name);
      return `- [${d.meta.title}](${base}${name === 'index' ? 'index.md' : `guides/${name}.md`})：${d.meta.summary}`;
    }),
    '',
    ...GROUPS.flatMap(([g, names]) => [
      `## ${g}`,
      '',
      ...names
        .filter((n) => docs.has(n))
        .map(
          (n) =>
            `- [${docs.get(n).meta.title} ${codeOf(n, docs.get(n).meta)}](${base}components/${n}.md)：${docs.get(n).meta.summary}`,
        ),
      '',
    ]),
    '## Optional',
    '',
    `- [llms-full.txt](${design.replace(/DESIGN\.md$/, 'llms-full.txt')})：DESIGN.md 加上全部指南和组件文档，一个文件`,
    ...PAGES.map(
      ([p, t, d]) =>
        `- [示例页面 · ${t}](${base}pages/${p}.html)：${d}（HTML 源码${p === 'home' ? '' : '，多个场景'}）`,
    ),
    `- [${SHOWCASE[1]}](${base}pages/${SHOWCASE[0]}.html)：${SHOWCASE[2]}（HTML 源码）`,
    '',
  ];
  const strip = (src) => src.replace(/^---\n[\s\S]*?\n---\n/, '');
  const designText = readFileSync(join(root, 'DESIGN.md'), 'utf8').replace(
    /^---\n[\s\S]*?\n---\n/,
    '',
  );
  const full = [
    '# Blora Design（完整文档）',
    '',
    '依次是：DESIGN.md、指南、全部组件文档。',
    '',
    '---',
    '',
    designText.trim(),
    ...GUIDES.flatMap(([name]) => [
      '',
      '---',
      '',
      `<!-- ${name === 'index' ? 'index.md' : `guides/${name}.md`} -->`,
      '',
      `# ${guide(name).meta.title}`,
      '',
      strip(guide(name).source).trim(),
    ]),
    ...order.flatMap((n) => [
      '',
      '---',
      '',
      `<!-- components/${n}.md -->`,
      '',
      `# ${docs.get(n).meta.title} ${codeOf(n, docs.get(n).meta)}`,
      '',
      `> ${docs.get(n).meta.summary}`,
      '',
      strip(docs.get(n).source).trim(),
    ]),
    '',
  ].join('\n');
  return { index: lines.join('\n'), full };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = build();
  console.log(`文档站：${OUT.replace(root + '/', '')}（${r.pages} 页，${r.components} 个组件）`);
}

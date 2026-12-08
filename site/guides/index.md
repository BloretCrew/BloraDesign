---
title: Blora Design
eyebrow: Bloret 的设计系统 · __VERSION__
summary: 写普通 HTML，引入一份 CSS 和一个自动接管的脚本。柔和、零描边、靠格子拼图构图。
---

## 安装

用 npm 安装后引入样式和运行时。运行时会自动接管页面上的 `bd-` 组件，不需要初始化，也不需要销毁。

```bash
npm install @bloret-crew/blora-design
```

```js
// 入口文件
import '@bloret-crew/blora-design/blora.css';
import '@bloret-crew/blora-design';
// 用到看板、日程、套餐卡这类页面模式时再引入
import '@bloret-crew/blora-design/patterns.css';
```

不用打包工具时，直接用 `<link>` 和 `<script type="module">` 引入 `dist/` 里的文件：

```html
<link rel="stylesheet" href="/node_modules/@bloret-crew/blora-design/dist/blora.css" />
<script
  type="module"
  src="/node_modules/@bloret-crew/blora-design/dist/blora.js"
  blocking="render"
></script>
```

`blocking="render"` 让运行时在页面第一帧之前就位：多页面网站换页时，侧栏的选中底能从上一页的位置滑过来（见 [bd-rail](components/rail.md)）。

页面脚本要调用 `toast()`、`confirm()` 这些函数时，再加一段 import map，组件文档里的 `import … from '@bloret-crew/blora-design'` 就能原样使用（见[写法 · 运行时](guides/writing.md)）。

`blora.js` 是 ES 模块，浏览器不允许从 `file://` 加载：直接双击打开 HTML 时样式在、行为全都没有。开发时用任意一个本地静态服务打开页面（`npx vite`、`npx serve`、`python3 -m http.server`）。

## 第一个页面

页面是一个外壳 `bd-app`（侧栏 + 页面），页面里一行一行的「拼图」`bd-mosaic`，每行若干「格子」`bd-tile`。下面就是一个完整、能直接打开的页面。

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>总览</title>
    <link rel="stylesheet" href="/node_modules/@bloret-crew/blora-design/dist/blora.css" />
    <script
      type="module"
      src="/node_modules/@bloret-crew/blora-design/dist/blora.js"
      blocking="render"
    ></script>
  </head>
  <body>
    <div class="bd-app">
      <nav class="bd-rail" aria-label="主导航">
        <a data-part="brand" href="/"><span>Blora Cloud</span></a>
        <a href="/" aria-current="page"><span>总览</span></a>
        <a href="/instances"><span>实例</span></a>
      </nav>
      <main class="bd-page">
        <header class="bd-tile" data-variant="page">
          <h1>总览</h1>
          <p>过去 7 天所有服务运行平稳。</p>
        </header>
        <section class="bd-mosaic" data-cols="2">
          <article class="bd-tile">
            <header class="bd-head">
              <h2>实例</h2>
              <p>近 24 小时的运行状态</p>
            </header>
            <ul class="bd-tray">
              <li class="bd-item">
                <div><span>web-edge-03</span><small>ap-sg-02</small></div>
                <span class="bd-pill" data-tone="sand">运行中</span>
              </li>
              <li class="bd-item">
                <div><span>api-gateway</span><small>ap-hk-01</small></div>
                <span class="bd-pill" data-tone="sand">运行中</span>
              </li>
            </ul>
          </article>
          <article class="bd-tile">
            <header class="bd-head">
              <h2>区域</h2>
              <p>实例数量</p>
            </header>
            <ul class="bd-tray">
              <li class="bd-item">
                <div><span>亚太 · 香港</span><small>ap-hk-01</small></div>
                <span data-part="end">12</span>
              </li>
              <li class="bd-item">
                <div><span>亚太 · 新加坡</span><small>ap-sg-02</small></div>
                <span data-part="end">8</span>
              </li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  </body>
</html>
```

## 五条硬规则

违反任何一条，`blora check` 都会报错。

- **零描边**：不画 border、outline、分隔线。层次靠底色（画布、白格子、凹槽）和投影。
- **不用渐变、不用大色块**；颜色只用 `--bd-*` 变量，不写死。
- **不出现原生控件外观**：不用 `<select>`、`<progress>`、`title` 属性、`alert()`、原生日期框和滚动条，全部有对应的组件。
- **一套写法**：一个元素最多一个 `bd-` 类；变体用 `data-*`；状态用 ARIA，不加 `.active`。详见[写法](guides/writing.md)。
- **满而不挤**：格子里最大的一段竖向空白不超过 40px。空了就改构图，详见[构图](guides/layout.md)。

## 接下来

- [写法](guides/writing.md)：类名、`data-*`、ARIA 状态、事件、图标。
- [构图](guides/layout.md)：外壳、拼图、格子、空白预算，以及窄屏怎么排。
- [组件](components/index.md)：每个组件的实时示例和可复制的 HTML。
- [示例页面](pages/index.md)：官网首页、控制台、账单、协作、文档五个整页，另有一页组件全集。
- [给 AI 用](guides/ai.md)：`llms.txt`、agent skill 和 `blora check`。
- 规范原文：[DESIGN.md](DESIGN.md)。规则冲突时以它为准。

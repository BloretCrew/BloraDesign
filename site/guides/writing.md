---
title: 写法
eyebrow: Guide
summary: 一个元素一个 bd- 类名；变体用 data-*；状态用 ARIA；事件叫 `bd-<动作>`。图标、运行时接口、静态页面怎么导入（import map），以及在 Vue / React 里怎么用。
---

## 类名和属性

页面是普通 HTML。`bd-` 类名只说明「这个元素是什么组件」，其余一律写成属性。

| 东西     | 写法                                           | 例子                                                         |
| -------- | ---------------------------------------------- | ------------------------------------------------------------ |
| 组件     | `class="bd-<组件>"`，一个元素最多一个          | `bd-tile`、`bd-button`                                       |
| 内部部件 | 优先语义元素和 role；不够时用 `data-part`      | `<header class="bd-head">`、`<div data-part="end">`          |
| 变体     | `data-<维度>`                                  | `data-variant="ghost"`、`data-tone="rose"`、`data-size="sm"` |
| 布局参数 | `data-<参数>`，比例用 `style` 里的 `--bd-*`    | `data-cols="3"`、`style="--bd-columns: 2fr 1fr"`             |
| 密度     | `data-density="compact"`，写在任意容器上       |                                                              |
| 状态     | ARIA 和原生状态，不加 `.active` 一类的类名     | `aria-selected`、`aria-current`、`aria-expanded`、`disabled` |
| 事件     | `bd-<动作>`                                    | `bd-change`、`bd-open`、`bd-close`                           |
| 受控     | `data-bd-controlled`：运行时只发事件、不改状态 | Vue / React 自己管 `aria-selected`                           |

```html do
<button type="button" class="bd-button" data-variant="ghost" data-size="sm">取消</button>
<div class="bd-segmented" role="tablist" aria-label="视图">
  <button type="button" role="tab" aria-selected="true">列表</button>
  <button type="button" role="tab" aria-selected="false">网格</button>
</div>
```

```html dont
<button class="bd-button bd-button-ghost small">取消</button>
<div class="bd-segmented">
  <button class="active">列表</button>
  <button>网格</button>
</div>
```

## 页面里不写样式

颜色、间距、圆角、投影都由组件决定。页面里的 `style=""` 只用来传布局和数据参数：`--bd-columns`（列宽比例）、`--bd-value`（进度）、`--bd-table-columns`（表格列宽）这一类。确实需要自己写 CSS 时，只用 `--bd-*` 变量，并用 `@bloret-crew/stylelint-config-blora/strict` 检查。

```html do
<section class="bd-mosaic" data-cols="2" style="--bd-columns: minmax(0, 1.75fr) minmax(0, 1fr)">
  …
</section>
```

```html dont
<section class="bd-mosaic" style="display: grid; gap: 8px; border: 1px solid #eee">…</section>
```

## 不出现原生控件

浏览器和系统自带的界面一律换成 Blora 组件。`blora check` 会拦下这些写法。

| 不要用                                          | 改用                                                                   |
| ----------------------------------------------- | ---------------------------------------------------------------------- |
| `<select>`、`<datalist>`                        | [bd-select](components/select.md)                                      |
| `<input type="date">` 一类日期时间框            | [bd-date](components/date.md)                                          |
| `<input type="range">`、`<input type="number">` | [bd-slider](components/slider.md)、[bd-stepper](components/stepper.md) |
| `<input type="file">` 的按钮                    | [bd-dropzone](components/dropzone.md)                                  |
| `<progress>`、`<meter>`                         | [bd-progress](components/progress.md)、[bd-ring](components/ring.md)   |
| `title` 属性                                    | `data-tip`，见 [bd-tooltip](components/tooltip.md)                     |
| `alert()`、`confirm()`、`prompt()`              | `toast()`、`confirm()`、[bd-modal](components/modal.md)                |
| 原生滚动条（固定高度的滚动区域）                | [bd-scroll](components/scroll.md)                                      |

复选框、单选框、文本框照常写原生 `<input>`，外观由 Blora 重画。

## 图标

图标用 [Lucide](https://lucide.dev)，写成内联 `<svg data-icon>`：线宽、颜色、尺寸由 Blora 统一。装饰性图标加 `aria-hidden="true"`；只有图标的按钮在按钮上写 `aria-label`。常用尺寸：按钮里 14–15，导航项 19，标签里 12。

```html preview
<button type="button" class="bd-button">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
  <span>新建实例</span>
</button>
<button type="button" class="bd-button" data-shape="icon" aria-label="刷新">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
  </svg>
</button>
```

同一个图标用很多次时，可以在页面开头放一个隐藏的 sprite，再用 `<use>` 引用：

```html
<svg hidden>
  <symbol id="i-plus" viewBox="0 0 24 24">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </symbol>
</svg>
<button type="button" class="bd-button">
  <svg data-icon width="14" height="14" aria-hidden="true"><use href="#i-plus" /></svg>
  <span>新建实例</span>
</button>
```

## 运行时

引入 `blora.js` 后，页面上出现的组件会被自动接管（包括之后由 Vue / React 渲染出来的），离开页面时自动清理。需要从脚本里调用的只有几个函数：

```js
import { toast, confirm, openCommand, enhance } from '@bloret-crew/blora-design';

// 右下角的提示条；tone: 'blush'（默认）| 'sand' | 'rose'
toast('已保存');
toast('部署失败', { tone: 'rose', duration: 4000 });

// Blora 样式的确认弹窗，代替浏览器的 confirm()，返回 Promise<boolean>
if (
  await confirm({
    title: '删除实例？',
    description: '删除后不能恢复。',
    confirmText: '删除',
    tone: 'rose',
  })
) {
  // …
}

// 打开命令面板（bd-command）；不传 id 时打开页面上第一个
openCommand();

// 手动接管某个子树（一般不需要：运行时会监听 DOM 变化）
enhance(document.querySelector('#panel'));
```

不用打包工具的静态页面，浏览器不认识 `'@bloret-crew/blora-design'` 这个包名，组件文档里的 `import … from '@bloret-crew/blora-design'` 直接照抄会报错。在 `<head>` 里、所有 `<script type="module">` 之前加一段 import map，把包名指到引入运行时的同一个文件，组件文档里的代码就能原样使用：

```html
<head>
  <link rel="stylesheet" href="/node_modules/@bloret-crew/blora-design/dist/blora.css" />
  <script type="importmap">
    {
      "imports": {
        "@bloret-crew/blora-design": "/node_modules/@bloret-crew/blora-design/dist/blora.js"
      }
    }
  </script>
  <script type="module" src="/node_modules/@bloret-crew/blora-design/dist/blora.js"></script>
</head>
<body>
  …
  <script type="module">
    import { toast } from '@bloret-crew/blora-design';
    toast('已保存');
  </script>
</body>
```

import map 里的地址和 `<script src>` 必须是同一个文件，运行时才只加载一份。不想写 import map 时，也可以直接用相对路径导入同一个文件：`import { toast } from '../node_modules/@bloret-crew/blora-design/dist/blora.js'`。

组件的状态变化都会发出冒泡的 `bd-<动作>` 事件，`event.detail` 里带着新的值。每个组件页的「运行时」一节列出它会发出的事件。

```js
document.querySelector('#view').addEventListener('bd-change', (e) => {
  console.log(e.detail);
});
```

## 深色模式、主题色和高对比模式

默认跟随系统。要让用户自己选，在顶栏右边放深浅色切换按钮和「主题设定」（写法见 [bd-topbar](components/topbar.md) · 深浅色和主题设定）：深浅色一键切换，主题色、高对比模式和「跟随系统」在主题设定里。运行时负责切换、记住选择（`localStorage` 键名 `bd-display`）并写到 `<html>` 的 `data-theme` / `data-accent` / `data-contrast` 上，页面不写脚本。

```html
<button
  type="button"
  class="bd-button"
  data-shape="icon"
  data-bd-display="theme"
  aria-label="深色模式"
  data-tip="深色模式"
>
  <svg data-icon width="15" height="15" aria-hidden="true"><use href="#i-moon" /></svg>
  <svg data-icon width="15" height="15" aria-hidden="true"><use href="#i-sun" /></svg>
</button>
```

页面自己决定配色时，直接在 `<html>` 上写 `data-theme="dark"` 或 `"light"`；所有颜色变量随之切换。

**主题色**：默认主色是雾粉，另有玫瑰 `ruby`、海蓝 `ocean`、青碧 `teal`、墨黑 `graphite`。换的只是主色这一组（主按钮、开关、复选、进度、选中、编号、雾粉标签），灰色和状态色不变；组件里照常写 `data-tone="blush"`、`var(--bd-blush-soft)`，换了主题色会跟着变。产品想用别的主色做默认，在 `<html>` 上写 `data-accent="ocean"` 这样的值；用户在主题设定里选过的优先。细节见 DESIGN.md · Colors · 主题色。

**高对比模式**：默认外观有三处有意低于 WCAG 2 的 4.5:1：主按钮的白字、标签（tertiary）、单位和占位（quaternary）。用户在系统里打开「增强对比度」，或在主题设定里打开高对比模式时，页面切换到高对比模式：主色更深一档，这些灰字加深到 4.5:1，输入框、勾选框、开关加上边界，选中底加外圈，焦点改成实色框。产品必须通过 WCAG 2 AA 审核时，在 `<html>` 上写 `data-contrast="more"`，让所有用户默认就是高对比模式。细节见 DESIGN.md · Colors · 对比度。

## 在 Vue / React 里用

直接写同样的标记即可，不需要包装组件。状态由框架管理时，在组件上加 `data-bd-controlled`：运行时不再自己改 `aria-selected` 这类状态，只发出 `bd-change`，由你更新状态后重新渲染。

```html
<!-- Vue -->
<div
  class="bd-segmented"
  role="tablist"
  aria-label="视图"
  data-bd-controlled
  @bd-change="view = $event.detail.value"
>
  <button type="button" role="tab" :aria-selected="view === 'list'" value="list">列表</button>
  <button type="button" role="tab" :aria-selected="view === 'grid'" value="grid">网格</button>
</div>
```

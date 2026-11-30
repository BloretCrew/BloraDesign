---
name: blora-design
description: 用 Blora Design（bd- 类名，npm 包 @bloret-crew/blora-design）写或修改网页界面。项目依赖 @bloret-crew/blora-design 时，凡是涉及 HTML、Vue / React 模板或 CSS 的任务都用它；要求「按 Blora 风格」做页面、表单、看板、设置页时也用它。
---

# Blora Design

Blora Design 是用普通 HTML 写的设计系统：每个元素最多一个 `bd-` 类名，说明它是什么组件；变体写 `data-*`，状态写 ARIA，运行时 `blora.js` 自动接管行为。规则很严，而且有工具检查，所以照文档写，不要自己发明。

下面提到的文件都在 `node_modules/@bloret-crew/blora-design/` 里，也发布在文档站 https://bloretcrew.github.io/BloraDesign/ 。

## 1. 先读

1. `llms.txt`：硬规则，加上每篇指南、每个组件文档的链接。每次都先读它。
2. `docs/guides/writing.md`（写法）和 `docs/guides/layout.md`（构图：一行行格子、40px 空白预算）。写第一个页面之前两篇都读完。
3. 用到的每个组件读 `docs/components/<组件>.md`。标记从示例里照抄，文档里没写的部件、变体、类名不要用。
4. `DESIGN.md` 是规范，冲突时以它为准。想一次读完可以读 `llms-full.txt`。
5. `docs/pages/*.html` 是完整的示例页面（控制台、账单、协作、文档）。做类似的画面时，先打开最接近的一页，照它的结构写。

## 2. 写

- 页面骨架：`bd-app` > `bd-rail` + `main.bd-page` > `bd-topbar`、页头格 `bd-tile data-variant="page"`、一行行 `bd-mosaic` 里放 `bd-tile`。完整页面见 `docs/index.md`。
- 一个元素最多一个 `bd-` 类；变体用 `data-*`；状态用 ARIA 和原生状态（`aria-selected`、`aria-current`、`aria-expanded`、`disabled`），不加 `.active` 这类类名。
- 页面里不写外观样式：`style=""` 和 `<style>` 里不写颜色、描边、投影、圆角、间距。`style` 只传布局和数据参数，如 `--bd-columns`、`--bd-value`、`--bd-table-columns`。确实需要自定义 CSS 时，只用 `--bd-*` 变量，挂在 `[data-pattern]` 上（见 `docs/guides/patterns.md`）。
- 不出现原生控件：不用 `<select>`、`<progress>`、`<meter>`、日期 / 数字 / 滑块 / 颜色输入框、`title` 属性、`alert()` / `confirm()` / `prompt()`。改用 `bd-select`、`bd-progress`、`bd-ring`、`bd-date`、`bd-stepper`、`bd-slider`、`data-tip`，以及从 `@bloret-crew/blora-design` 导入的 `toast()` / `confirm()`。
- 图标：内联 Lucide SVG，`<svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">…</svg>`；只有图标的按钮写 `aria-label`。
- 构图：同一行的格子装分量相当的内容；任何格子里都不能有超过 40px 的竖向空白。格子太空时改构图：统一结构、改列数、用 `bd-stack` 叠两个矮格子、加有意义的收束行 `data-part="foot"`，或把格子换到别的行。不要用装饰性的东西去填。
- 事件、日志、动态这类条数由数据决定的列表，单独成行、用 `data-align="start"` 的行，或放进 `bd-scroll`；不要和内容固定的格子并排凑高度。并排前按 `docs/guides/layout.md` 里的估算先算一下两个格子的高度。
- 表格主列（`<strong>名称</strong><small>ID</small>`）会截断成省略号；其余列要短，手机上不重要的列写 `data-hide="sm"`。
- 状态词从 `docs/components/pill.md` 的表里选，分类（严重程度、更新类型）用方角标签 `bd-tag data-shape="square"`。
- 文案写这个产品真实、具体的内容，不写占位文字。
- 在 Vue / React 里写同样的标记；状态由框架管理时加 `data-bd-controlled`，监听 `bd-change`。

## 3. 检查，改到通过

页面要通过本地静态服务打开（`blora.js` 是 ES 模块，`file://` 下不加载）；引入它的 `<script type="module">` 写 `blocking="render"`。没有打包工具的静态页面，脚本里用相对路径导入：`import { toast } from '../node_modules/@bloret-crew/blora-design/dist/blora.js'`。

新写或改过的每个页面都跑一遍检查，把报出的问题全部改掉，再跑，直到通过：

```bash
npx blora check path/to/page.html          # 也可以是开发服务器上的网址
```

它在 1380、1024、375 三个宽度、浅色和深色下打开页面（再在高对比模式下各查一轮文字对比度），每个问题都指出是哪个格子、哪个元素、违反了 DESIGN.md 的哪一节。没装 `@bloret-crew/blora-check` 时先装（`npm install -D @bloret-crew/blora-check`，再 `npx playwright install chromium`；或者加 `--channel chrome` 用本机的 Chrome）。

默认外观里有意低于 4.5:1 的几处（主按钮白字、标签、单位和占位）会作为提醒列出，不算失败。不要用 `data-bd-allow` 压掉报错，除非用户同意这是有意的例外；通常的改法是改构图或换成文档里的组件。

最后把 `blora check` 的结果告诉用户。

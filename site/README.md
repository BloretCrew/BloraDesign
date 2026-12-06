# site

文档站的来源。`pnpm build:site` 生成 `site/dist/`（发布到 GitHub Pages），`pnpm check:site` 用 `blora check` 检查全部页面。

| 路径              | 内容                                                           |
| ----------------- | -------------------------------------------------------------- |
| `guides/*.md`     | 指南：首页（index）、写法、构图、页面模式、给 AI 用            |
| `components/*.md` | 每个组件一页，文件名是组件名去掉 `bd-`（`input-group.md`）     |
| `site.css`        | 文档站自己的两处排版（实时预览、对照两栏），只用 `--bd-*` 变量 |
| `site.js`         | 深色模式切换                                                   |
| `icons/*.svg`     | 示例页面里没有的 Lucide 图标（`<symbol id="i-…">`）            |

同一份 Markdown 也原样发布：文档站上的 `components/<组件>.md`、`llms-full.txt`，以及 npm 包里的 `docs/`。**AI 只读这些文件就要能写对页面**，所以示例必须完整、可直接复制，不写省略号（对照里的「不要这样写」除外）。

## 组件页的写法

````md
---
title: 按钮                       中文名
design: 按钮                      DESIGN.md 里对应的 ### 标题（原文会放在页面底部「规范」一节）；没有就不写
code: bd-tray data-flow="wrap"   可选：标题里显示的写法，默认是 bd-<文件名>；不是独立类名的写法（选择块、选项卡片）才写
summary: 一句话说明它是什么、什么时候用。
---

## 第一个示例的标题

第一段是格子的说明（一两句）。

```html preview
<button type="button" class="bd-button">取消</button>
```

## 写法

| 写在哪 | 写法 |
| ------ | ---- |
| …      |

## 运行时

会发出的事件、可以调用的接口（没有就不写这一节）。

## 对照

```html do
正确写法
```

```html dont
常见错误写法
```

一句话说明错在哪。
````

- 每个 `##` 生成一个格子，紧跟标题的第一段是格子说明。
- 代码块的写法：
  - ` ```html preview `：实时预览 + 代码。预览放在格子里，一排元素自动换行，块级组件占满一行。
  - ` ```html canvas `：预览直接放在页面画布上，用于本身就是格子、拼图、外壳的组件；代码放进格子。
  - ` ```html do ` / ` ```html dont `：对照，只显示代码，不渲染。`dont` 里写的是真实会犯的错（拼类名、`.active`、`title`、`<select>`、写死颜色…）。
  - 其他代码块（` ```js `、` ```bash `）只显示代码。
- 站内链接写相对站点根目录的 `.md` 路径：`[bd-tray](components/tray.md)`、`[构图](guides/layout.md)`、`[DESIGN.md](DESIGN.md)`。
- 示例里不写 `id`（同一页会有多个示例，`id` 会重复）；需要脚本时写 `<script type="module">`，从 `'@bloret-crew/blora-design'` 导入（文档站有 import map），用 `document.currentScript` 拿不到模块脚本，改用就近的 `data-*` 选择器。
- 图标写内联 `<svg data-icon … viewBox="0 0 24 24">` 加 Lucide 的 path，不依赖页面 sprite。
- 文案写真实的业务内容（实例、部署、账单、成员），不写「示例文字」「Lorem」。
- 所有页面都要通过 `blora check`：预览会按 1380 / 1024 / 375、浅色 / 深色检查，格子空白、原生控件、写死颜色都会报出来。

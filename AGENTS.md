# AGENTS.md

给在本仓库里工作的 AI 和开发者看的说明。

## 这是什么

Blora Design 3.0：Bloret 的设计系统。业务页面写普通 HTML + `bd-` 类名，引入一份 `blora.css` 和一个自动接管的 `blora.js`；看板、日程、套餐卡这类页面模式另有可选的 `patterns.css`（`data-pattern` 挂样式）。3.0 是从零开始的重写，与 2.0 没有任何关系，不要参考、引用或兼容 2.0。

## 先读

1. `DESIGN.md`：唯一的规范。YAML 是设计变量的来源，正文规定视觉和写法。改任何视觉之前先读它，规则冲突时以它为准。
2. `docs/roadmap.md`：3.0 的方案和分阶段计划，当前做到哪一阶段。
3. `reference/`：3.0 起步时的视觉参考（组件全集和 4 个 demo，旧类名）。框架已经按它重写完，测试不再和它比对；现在的视觉基准是 `tests/__screens__/` 里自己的截图。

## 不能违反的规则

- **零描边**：不画 border、outline、分隔线（拖放区的 SVG 虚线是唯一例外）。
- **不用渐变、不用大色块**。
- **不写死颜色**：只用 `--bd-*` 变量；不直接用 `--cortado-*`；半透明用 `color-mix()`。
- **不出现任何原生控件外观**：不用 `<select>`、`<progress>`、`title` 属性、`alert()`，原生滚动条和日期面板也不行。完整清单见 DESIGN.md · Components · 不出现原生控件。
- **一套写法**：一个元素最多一个 `bd-` 类；变体用 `data-*`；状态只用 ARIA / 原生状态，不加 `.active`；事件名 `bd-<动作>`。
- **新组件先设计**：没写进 DESIGN.md、没经过确认的组件不要实现。只在一张页面上出现的画面放进 `src/css/patterns/`，不做成组件。
- **组件的写法改了，文档一起改**：`site/components/<组件>.md` 是给人和 AI 照抄的范本，必须与代码一致。
- **页面里不写样式**：`recipes/pages/` 的页面不能有 `<style>`，`style=""` 只用于 `--bd-columns`、`--bd-value` 这类布局或数据参数。

## 目录

| 路径                        | 内容                                                                                                             |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `DESIGN.md`                 | 规范 + 设计变量来源                                                                                              |
| `packages/blora-design`     | 主包 `@bloret-crew/blora-design`：`dist/blora.css`、`dist/blora.js`、`dist/patterns.css`                         |
| `packages/stylelint-config` | `@bloret-crew/stylelint-config-blora`：本仓库自己的 CSS 也用它检查                                               |
| `recipes/`                  | 每个组件的 HTML 示例；`recipes/pages/` 是只用框架写的整页（截图比对的对象）                                      |
| `reference/`                | 3.0 起步时的视觉参考（旧类名，历史）                                                                             |
| `site/`                     | 文档站来源：指南和每个组件一页的 Markdown（写法见 `site/README.md`），也是 `llms.txt` 和 npm 包里 `docs/` 的来源 |
| `docs/`                     | 方案与计划                                                                                                       |

## 命令

需要 Node ≥ 24、pnpm（版本见 `package.json` 的 `packageManager`）。

```bash
pnpm install
pnpm build        # 构建全部包
pnpm test         # 测试（依赖构建产物，先 build）
pnpm lint         # ESLint、stylelint、DESIGN.md lint、Prettier
pnpm check:pages  # 用 blora check 检查 recipes/pages 的全部场景
pnpm build:site   # 生成文档站 site/dist、llms.txt，以及 npm 包里的 DESIGN.md / llms.txt / docs/
pnpm check:site   # 用 blora check 检查文档站全部页面（组件的实时示例都在里面）
pnpm verify       # CI 跑的全套：build → 文档站 → lint → typecheck → test → 浏览器测试 → blora check（示例页和文档站）
```

提交前跑 `pnpm verify`。视觉回归是 `recipes/pages/` 各场景的整页截图（浅色三档宽度，深色、高对比浅色 / 深色各一档），和 `tests/__screens__/<平台>/` 里的基准比对：CI 用仓库里的 Linux 基准；本机的基准不提交，第一次运行时生成。有意改了外观：本机 `pnpm screens:update`；Linux 基准在 GitHub Actions 里手动运行「更新截图基准」，再 `pnpm screens:pull` 拉回来，看过差异后和改动一起提交。浏览器测试的运行时部分在 Chromium、Firefox、WebKit 里各跑一遍；Firefox 本机默认不跑（设 `PW_FIREFOX=1` 才跑），CI 上一定跑。第一次运行前装浏览器：`pnpm exec playwright install chromium firefox webkit`。改 DESIGN.md 后，`pnpm lint:design` 允许出现 orphaned-tokens 警告和主按钮对比度警告（默认外观的主按钮白字有意低于 4.5:1，高对比模式才完全达到 WCAG 2 AA，见 DESIGN.md · Colors · 对比度），不允许出现错误。

## 发布

用 Changesets：`pnpm changeset` 记录变更，版本和发布由维护者执行。包名统一 `@bloret-crew/*`，Blora Design 用 Apache-2.0，Cortado 是 MIT。

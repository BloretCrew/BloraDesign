---
title: 给 AI 用
eyebrow: Guide
summary: 让 AI 照着 Blora Design 写页面：先读 llms.txt 和 DESIGN.md，照组件文档拼，写完用 blora check 自查，报错就改到通过。
---

## 入口

| 文件            | 内容                                                               |
| --------------- | ------------------------------------------------------------------ |
| `llms.txt`      | 硬规则，加上全部指南和组件文档的链接（每个组件一个 Markdown 文件） |
| `llms-full.txt` | DESIGN.md 加上全部指南和组件文档，一个文件读完                     |
| `DESIGN.md`     | 唯一的规范：设计变量、构图规则、全部组件的视觉规范                 |
| `docs/`         | 指南和组件文档的 Markdown 原文（`docs/components/<组件>.md`）      |
| `skill/`        | agent skill（`SKILL.md`），告诉 AI 怎么读文档、怎么写、怎么自查    |

这些文件都在 npm 包 `@bloret-crew/blora-design` 里（`node_modules/@bloret-crew/blora-design/`），也发布在文档站根目录。

## agent skill

把包里的 skill 复制到项目里，支持 skill 的 AI 工具（Claude Code 等）写页面时会自动用上：

```bash
mkdir -p .claude/skills
cp -r node_modules/@bloret-crew/blora-design/skill .claude/skills/blora-design
```

不支持 skill 的工具，把下面这段放进给 AI 的说明（`AGENTS.md`、`CLAUDE.md`、系统提示）里：

```text
这个项目的界面用 Blora Design。写页面之前先读
node_modules/@bloret-crew/blora-design/llms.txt，再按需读其中链接的 DESIGN.md 和组件文档；
只照文档里的写法拼，不自己发明类名和样式。写完运行 npx blora check <页面>，
有问题就按报告改，直到全部通过。
```

## 自查

`blora check` 用无头浏览器在 1380 / 1024 / 375 三个宽度、浅色和深色下打开页面，量出违反 DESIGN.md 的地方，并读 HTML 源码检查写法。每个问题都指出是哪个格子、哪个元素、违反了哪一节。

```bash
npm install -D @bloret-crew/blora-check
npx playwright install chromium
npx blora check src/pages/settings.html
npx blora check http://localhost:5173/settings
```

规则的完整列表见 `npx blora rules`。最常见的几类问题和改法：

| 规则                               | 改法                                                                        |
| ---------------------------------- | --------------------------------------------------------------------------- |
| `whitespace`                       | 格子里空白超过 40px：按[构图](guides/layout.md)里的顺序改组合，不要加填充物 |
| `html/native-element`、`native-ui` | 换成对应组件，见[写法 · 不出现原生控件](guides/writing.md#不出现原生控件)   |
| `html/title-attr`                  | `title` 改成 `data-tip`                                                     |
| `hard-color`、`html/inline-color`  | 颜色改成 `--bd-*` 变量；多数时候是组件已经有 `data-tone`                    |
| `border`                           | 去掉描边，用底色或投影区分层次                                              |
| `squeezed`                         | 固定高度的容器里子元素被压扁：给它 `flex-shrink: 0`，或改用 `bd-scroll`     |
| `contrast`                         | 文字颜色太浅：正文用默认墨色，辅助文字用 `<small>`                          |

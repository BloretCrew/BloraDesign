# @bloret-crew/blora-design

Blora Design 3.0 主包：一份 CSS（`blora.css`）加一个自动接管页面的运行时（`blora.js`）。

> `3.0.0-alpha`：开发中，接口会变。规范、写法和进度见 [BloretCrew/BloraDesign](https://github.com/BloretCrew/BloraDesign)。

```bash
npm install @bloret-crew/blora-design
```

```js
import '@bloret-crew/blora-design/blora.css';
import '@bloret-crew/blora-design';
```

文档站：https://bloretcrew.github.io/BloraDesign/

## 给 AI 用

包里附带让 AI 照着写页面的全部材料：

| 文件            | 内容                                                         |
| --------------- | ------------------------------------------------------------ |
| `llms.txt`      | 硬规则，加上每篇指南、每个组件文档的链接                     |
| `llms-full.txt` | DESIGN.md 加上全部指南和组件文档，一个文件                   |
| `DESIGN.md`     | 唯一的规范                                                   |
| `docs/`         | 指南、组件文档（Markdown）和示例页面（HTML）                 |
| `skill/`        | agent skill：先读文档、照示例写、用 `blora check` 自查到通过 |

```bash
# Claude Code 等支持 skill 的工具
mkdir -p .claude/skills && cp -r node_modules/@bloret-crew/blora-design/skill .claude/skills/blora-design
```

Apache-2.0。颜色来自 [@bloret-crew/cortado](https://www.npmjs.com/package/@bloret-crew/cortado)（MIT）。

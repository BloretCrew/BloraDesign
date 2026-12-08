---
title: 页面模式
eyebrow: Guide
summary: 看板、日程、套餐卡、文档阅读页这类画面是由组件拼成的模式，不是组件。组件拼不出来的那一小部分放在可选的 patterns.css 里。
---

## 什么时候用

先用组件拼。只有组件拼不出来的画面（日程的周视图网格、看板卡片、套餐价格排版、卡面预览……）才用 `patterns.css`。它在 `blora.css` 之后引入，用 `data-pattern="…"` 挂样式，只用 `--bd-*` 变量。

```html
<link rel="stylesheet" href="/node_modules/@bloret-crew/blora-design/dist/blora.css" />
<link rel="stylesheet" href="/node_modules/@bloret-crew/blora-design/dist/patterns.css" />
```

```html do
<article class="bd-tile" data-pattern="plan-card">…</article>
```

```html dont
<article class="bd-tile plan-card" style="padding: 24px">…</article>
```

模式的写法可以随版本调整，不像组件那样承诺稳定。每个模式的完整标记写在 `patterns.css` 源码的注释里，示例页面里有用法。

## 有哪些

| 示例页面                          | 模式                                                                                                                                                                           |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [官网首页](pages/home.html)       | `brand` `site-nav` `nav-toggle` `site-cta` `hero` `feature-panel` `estimate` `match-row` `site-footer`                                                                         |
| [账单](pages/billing.html)        | `plan-grid` `plan-card` `plan-compare` `plan-faq` `quota` `usage-summary` `daily-cost` `cost-breakdown` `cost-rank` `invoice-table` `invoice-summary` `card-list` `add-card`   |
| [协作](pages/team.html)           | `kanban` `kanban-card` `board-metrics` `inbox` `message-list` `reader` `schedule` `week-grid` `agenda` `next-event` `profile-head` `skill-cloud` `activity-feed` `permissions` |
| [文档](pages/docs.html)           | `help-search` `category-card` `popular` `uptime` `support-options` `article-meta` `dns-records` `faq` `toc-progress` `release` `change-list` `search-results` `type-filter`    |
| [组件全集](pages/components.html) | `control-rows` `well-panel` `status-preview` `context-zone` `file-meta` `command-snippet` `alert-stack`                                                                        |

## 新的画面

自己的项目里出现组件拼不出来的画面时，照同样的办法写：在自己的 CSS 里用 `[data-pattern='…']` 挂样式，只用 `--bd-*` 变量，用 `@bloret-crew/stylelint-config-blora/strict` 检查。不要新造 `bd-` 类名，也不要覆盖组件本身的样式。

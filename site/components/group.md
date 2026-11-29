---
title: 按钮组
design: 按钮
summary: 一块凹槽里放几个小号按钮，做成一组耦合的工具操作（重连 / 刷新、放大 / 缩小）。不是「一组里选一个」。
---

## 工具组

`bd-group` 是一块胶囊形的凹槽，里面的 [bd-button](components/button.md) 自动变成 29 高、12.5 号字，按钮之间留 2px。凹槽底上的按钮用 `elevated`（白底浮起）表示常用的那一个，其余用 `ghost`。

```html preview
<div class="bd-group">
  <button type="button" class="bd-button" data-variant="elevated">重连</button>
  <button type="button" class="bd-button" data-variant="ghost">刷新</button>
</div>
<div class="bd-group">
  <button type="button" class="bd-button" data-variant="elevated">导出 CSV</button>
  <button type="button" class="bd-button" data-variant="ghost">导出 JSON</button>
  <button type="button" class="bd-button" data-variant="ghost">复制链接</button>
</div>
```

## 只有图标

只有图标的按钮照常写 `data-shape="icon"` 和 `aria-label`，在组里是 31 × 29 的小胶囊。适合图表、日志查看器上方的一排工具：放大、缩小、暂停滚动。

```html preview
<div class="bd-group">
  <button type="button" class="bd-button" data-variant="ghost" data-shape="icon" aria-label="放大">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M11 8v6" />
      <path d="M8 11h6" />
    </svg>
  </button>
  <button type="button" class="bd-button" data-variant="ghost" data-shape="icon" aria-label="缩小">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M8 11h6" />
    </svg>
  </button>
  <button
    type="button"
    class="bd-button"
    data-variant="ghost"
    data-shape="icon"
    aria-label="重新加载日志"
  >
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
  </button>
</div>
<div class="bd-group">
  <button type="button" class="bd-button" data-variant="elevated">
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="14" y="4" width="4" height="16" rx="1" />
      <rect x="6" y="4" width="4" height="16" rx="1" />
    </svg>
    <span>暂停滚动</span>
  </button>
  <button type="button" class="bd-button" data-variant="ghost">清空</button>
</div>
```

## 写法

| 写在哪   | 写法                                                                          |
| -------- | ----------------------------------------------------------------------------- |
| 外壳     | `<div class="bd-group">`                                                      |
| 里面     | 两到三个 `bd-button`；高度、内边距、字号由组统一（29 高），不用写 `data-size` |
| 按钮变体 | 常用的那个 `elevated`，其余 `ghost`；不放 `primary`                           |
| 只有图标 | `data-shape="icon"` + `aria-label`，31 × 29                                   |

按钮组常放在格子标题右侧的槽位 `<div data-part="end">` 里，和标题对齐。按钮组里的每颗按钮都是独立的动作，没有「选中」状态。要在几项里选一个（列表 / 网格视图、时间范围）用 [bd-segmented](components/segmented.md)；主操作带一组备选做法（立即发布 / 蓝绿切流）用 [bd-split](components/split.md)。

## 对照

```html do
<div class="bd-group">
  <button type="button" class="bd-button" data-variant="elevated">重连</button>
  <button type="button" class="bd-button" data-variant="ghost">刷新</button>
</div>
```

```html dont
<div class="bd-group">
  <button type="button" class="bd-button" data-size="sm" aria-pressed="true">列表</button>
  <button type="button" class="bd-button" data-size="sm">网格</button>
</div>
```

按钮组不是单选：用 `aria-pressed` 模拟「当前视图」的应该换成 [bd-segmented](components/segmented.md)；组里的按钮也不用再写 `data-size="sm"`。

---
title: 悬浮提示
design: 浮层与反馈
summary: 指针停留或键盘聚焦时出现的一行浅色说明。任何元素写 data-tip 就有，不用 title。
---

## data-tip

在任何元素上写 `data-tip="文字"`。指针停留 120 毫秒、或用键盘聚焦到它时，上方出现一个浅色浮层；离开、失焦或页面滚动时收起。只有图标的按钮仍然要写 `aria-label`——`data-tip` 是给看得见的人的补充说明，不是按钮的名字。

```html preview
<button
  type="button"
  class="bd-button"
  data-shape="icon"
  aria-label="重启实例"
  data-tip="重启实例，约 20 秒不可用"
>
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
  </svg>
</button>
<button
  type="button"
  class="bd-button"
  data-shape="icon"
  aria-label="复制 SSH 命令"
  data-tip="复制 ssh deploy@10.0.4.12"
>
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
</button>
<span class="bd-pill" data-tone="sand" data-tip="已用 8.5 / 10 GB，3 天后重置">接近上限</span>
```

## 放在下方

默认放在元素上方；上方放不下（离窗口顶部太近）时自动翻到下方。写 `data-tip-placement="bottom"` 固定放在下方，比如顶栏里的按钮。浮层的水平位置以元素为中心，左右不会超出窗口。

```html preview
<button
  type="button"
  class="bd-button"
  data-tip="团队版 · 本月用量 68%"
  data-tip-placement="bottom"
>
  用量
</button>
<button
  type="button"
  class="bd-button"
  data-variant="ghost"
  data-tip="下一张发票：12 月 1 日，¥1,280"
  data-tip-placement="bottom"
>
  账单
</button>
```

## 截断文字的全文

名称太长被省略号截断时，把全文写进 `data-tip`，悬停就能看到完整的名称。

```html preview
<div class="bd-tray">
  <div class="bd-item">
    <span data-part="icon" data-tone="blush">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" />
      </svg>
    </span>
    <div>
      <strong data-tip="media-transcoder-batch-worker-replica-02">
        media-transcoder-batch-worker-replica-02
      </strong>
      <small>ap-sg-02 · 4 vCPU</small>
    </div>
    <span data-part="end">¥312.40</span>
  </div>
</div>
```

## 写法

| 写在哪               | 写法                                                       |
| -------------------- | ---------------------------------------------------------- |
| 任何元素             | `data-tip="一句话"`                                        |
| `data-tip-placement` | `bottom`：固定放在下方；不写时放在上方，放不下自动翻到下方 |
| 只有图标的按钮       | 同时写 `aria-label`（名字）和 `data-tip`（说明）           |
| 浮层                 | `bd-tooltip`，由运行时生成，不手写                         |

提示只放一行短文字（不换行，手机上也要放得下），不放链接、按钮或多段内容；需要可交互的内容用 [bd-popover](components/popover.md)。

## 运行时

- 页面上所有 `data-tip` 共用一个浮层：`<div class="bd-tooltip" popover="manual" role="tooltip" id="bd-tooltip">`，第一次显示时放进 `<body>`；
- 显示时在元素上写 `aria-describedby="bd-tooltip"`，屏幕阅读器会读出提示，收起时去掉；
- 指针进入后 120 毫秒显示，键盘聚焦立即显示；指针离开、失焦、任何滚动都会收起；
- 漏写成 `title` 的元素，悬停时运行时会把 `title` 改成 `data-tip`，避免露出浏览器原生的提示框——但 `blora check` 仍会报错，源码里要改掉。

动态生成的元素同样只要写 `data-tip`，不需要注册。

## 对照

```html do
<button
  type="button"
  class="bd-button"
  data-shape="icon"
  aria-label="删除实例"
  data-tip="删除后快照保留 72 小时"
>
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</button>
```

```html dont
<button type="button" class="bd-button" data-shape="icon" title="删除实例">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</button>
```

`title` 会露出浏览器原生的提示框，也不是可靠的无障碍名称；名字写 `aria-label`，说明写 `data-tip`。

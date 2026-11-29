---
title: 进度条
design: 指标格（Metric）
summary: 5px 高的胶囊进度条，宽度由运行时按 `aria-valuenow` 同步。用在指标格脚注、条目右侧和表格的用量列里。
---

## 色调

写一个空的 `<div class="bd-progress">`，加 `aria-valuenow`（`aria-valuemax` 不写是 100）和 `aria-label`，`role="progressbar"` 自动补上。默认雾粉；`data-tone="sand"` 表示接近上限，`"rose"` 表示超限。

```html preview
<div class="bd-progress" aria-label="构建分钟" aria-valuenow="41"></div>
<div class="bd-progress" data-tone="sand" aria-label="出网流量" aria-valuenow="88"></div>
<div class="bd-progress" data-tone="rose" aria-label="日志存储" aria-valuenow="100"></div>
```

## 尺寸

`data-size="lg"` 是 7px 高；`data-size="xs"` 是 4 × 26 的迷你条，跟在一行元信息里（清单完成度）。

```html preview
<div
  class="bd-progress"
  data-size="lg"
  aria-label="迁移进度"
  aria-valuenow="62"
  aria-valuemax="100"
></div>
<p>
  上线检查清单
  <span
    class="bd-progress"
    data-size="xs"
    aria-label="清单完成度"
    aria-valuenow="3"
    aria-valuemax="5"
  ></span>
  3 / 5
</p>
```

## 条目和表格里

在 [bd-item](components/item.md) 的右边，进度条是 96 宽，后面跟一个 `data-part="end"` 百分比，各行自动对齐；在 [bd-table](components/table.md) 里写成 `<span data-part="meter">`，进度条 56 宽。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <div><strong>构建分钟</strong><small>412 / 1,000</small></div>
    <span class="bd-progress" aria-label="构建分钟" aria-valuenow="41"></span>
    <span data-part="end">41%</span>
  </li>
  <li class="bd-item">
    <div><strong>出网流量</strong><small>176 / 200 GB</small></div>
    <span class="bd-progress" data-tone="sand" aria-label="出网流量" aria-valuenow="88"></span>
    <span data-part="end">88%</span>
  </li>
  <li class="bd-item">
    <div><strong>日志存储</strong><small>10.4 / 10 GB</small></div>
    <span class="bd-progress" data-tone="rose" aria-label="日志存储" aria-valuenow="104"></span>
    <span data-part="end">104%</span>
  </li>
</ul>
```

## 指标格脚注

指标格 `bd-tile data-variant="metric"` 的脚注里放进度条时，脚注自动上下排列：进度条在上、说明在下。

```html canvas
<section class="bd-mosaic" data-cols="3">
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">本月费用</p>
    <div class="bd-ring" aria-label="预算使用率" aria-valuenow="68" aria-valuemax="100"></div>
    <p data-part="value">¥3,420</p>
    <div data-part="foot">
      <div class="bd-progress" aria-label="预算使用率" aria-valuenow="68"></div>
      <span>预算 ¥5,000 · 已用 68%</span>
    </div>
  </article>
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">出网流量</p>
    <div class="bd-ring" aria-label="出网流量使用率" aria-valuenow="176" aria-valuemax="200"></div>
    <p data-part="value">176<small>GB</small></p>
    <div data-part="foot">
      <div
        class="bd-progress"
        data-tone="sand"
        aria-label="出网流量使用率"
        aria-valuenow="88"
      ></div>
      <span>额度 200 GB · 接近上限</span>
    </div>
  </article>
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">日志存储</p>
    <div class="bd-ring" aria-label="日志存储使用率" aria-valuenow="10.4" aria-valuemax="10"></div>
    <p data-part="value">10.4<small>GB</small></p>
    <div data-part="foot">
      <div
        class="bd-progress"
        data-tone="rose"
        aria-label="日志存储使用率"
        aria-valuenow="104"
      ></div>
      <span>额度 10 GB · 超出部分按量计费</span>
    </div>
  </article>
</section>
```

## 写法

| 写在哪          | 写法                                                                    |
| --------------- | ----------------------------------------------------------------------- |
| 元素            | `<div class="bd-progress" aria-label>`（行内写 `<span>`），里面不写东西 |
| `aria-valuenow` | 当前值；`aria-valuemax` 上限，不写是 100；超过上限时画满                |
| `data-tone`     | `sand` 接近上限、`rose` 超限；不写是雾粉                                |
| `data-size`     | `lg`（7 高）`xs`（4 × 26 迷你条）                                       |

色调要业务按数值自己写（[bd-ring](components/ring.md) 是自动取色的）。宽度由 `--bd-value` 控制，运行时根据 `aria-valuenow` 写上，不要手写宽度。

## 运行时

改 `aria-valuenow` 或 `aria-valuemax` 时自动同步宽度，宽度变化有 0.8s 的过渡。

```js
document.querySelector('.bd-progress[aria-label="迁移进度"]').setAttribute('aria-valuenow', '75');
```

## 对照

```html do
<div
  class="bd-progress"
  data-tone="sand"
  aria-label="出网流量"
  aria-valuenow="176"
  aria-valuemax="200"
></div>
```

```html dont
<progress value="176" max="200"></progress>
<div class="bd-progress" style="width: 88%; background: orange"></div>
```

不用原生 `<progress>`；宽度写 `aria-valuenow`，不改元素本身的 `width`，颜色用 `data-tone`。

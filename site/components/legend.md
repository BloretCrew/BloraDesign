---
title: 图例
design: 指标格（Metric）
summary: 折线图的图例：一排短色条加名称，放在格子标题的右侧槽位，颜色和图里的线一一对应。
---

## 基本用法

`<ul class="bd-legend">` 里每一项是 `<li data-tone>`，前面自动画一条 10 × 3 的短色条。`data-tone` 和 [bd-chart](components/chart.md) 里对应那条线的 `data-tone` 写成一样：`blush` `sand` `rose`，不写是雾粉。

```html preview
<ul class="bd-legend">
  <li data-tone="blush">本期</li>
  <li data-tone="sand">上期</li>
  <li data-tone="rose">去年同期</li>
</ul>
```

## 放在格子标题右侧

图例写在 `bd-head` 的 `<div data-part="end">` 里；窄屏时右侧槽位自动换到标题下方。

```html canvas
<section class="bd-mosaic" data-cols="1">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>出网流量</h2>
      <p>过去 7 天 · 每日汇总</p>
      <div data-part="end">
        <ul class="bd-legend">
          <li data-tone="blush">本期</li>
          <li data-tone="sand">上期</li>
        </ul>
      </div>
    </header>
    <figure
      class="bd-chart"
      aria-label="出网流量折线图"
      data-unit="GB"
      data-labels="周一,周二,周三,周四,周五,周六,周日"
    >
      <data data-tone="blush" data-label="本期" value="24,27,25,31,36,22,19"></data>
      <data data-tone="sand" data-label="上期" value="21,23,24,26,29,20,18"></data>
    </figure>
  </article>
</section>
```

## 圆点图例

图例不是折线（日程分类、费用构成、熟练度）时，用 8px 实心色点 `<span data-part="swatch" data-tone>`，写在条目或任意一行文字前面；三项以上放进 [bd-tray](components/tray.md)。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span data-part="swatch" data-tone="blush"></span>
    <div><strong>计算实例</strong></div>
    <span data-part="end">68.2%</span>
  </li>
  <li class="bd-item">
    <span data-part="swatch" data-tone="sand"></span>
    <div><strong>构建</strong></div>
    <span data-part="end">12.8%</span>
  </li>
  <li class="bd-item">
    <span data-part="swatch" data-tone="rose"></span>
    <div><strong>出网流量</strong></div>
    <span data-part="end">8.8%</span>
  </li>
  <li class="bd-item">
    <span data-part="swatch"></span>
    <div><strong>存储与备份</strong></div>
    <span data-part="end">10.2%</span>
  </li>
</ul>
```

## 写法

| 写在哪      | 写法                                                             |
| ----------- | ---------------------------------------------------------------- |
| 容器        | `<ul class="bd-legend">`，放在 `bd-head` 的 `data-part="end"` 里 |
| 一项        | `<li data-tone>名称</li>`                                        |
| `data-tone` | `blush` `sand` `rose`；不写是雾粉；和图里对应的线一致            |
| 实心色点    | `<span data-part="swatch" data-tone>`：8px，不写色调是中性灰     |

格子标题的右侧槽位只放一种东西：有图例就不再放按钮或等宽标签。

## 对照

```html do
<div data-part="end">
  <ul class="bd-legend">
    <li data-tone="blush">本期</li>
    <li data-tone="sand">上期</li>
  </ul>
</div>
```

```html dont
<div class="bd-legend">
  <span><i style="background: #e7a3b0"></i>本期</span>
  <span><i style="background: #d9b38c"></i>上期</span>
</div>
```

图例用 `<ul>` / `<li>` 写，色条由 `data-tone` 画；不手写色块，也不写死颜色。

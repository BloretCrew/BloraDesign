---
title: 读数组
design: 指标格（Metric）
summary: 格子底部并排的几格对比读数（实例总数、平均延迟、最慢区域）：托盘底色小格，上面标签、下面等宽值。常用来给矮格子收底。
---

## 基本用法

`<dl class="bd-stats">` 里每一格是 `<div><dt>标签</dt><dd>值</dd></div>`，几格等宽并排。单位写在 `<dd>` 里的 `<small>`，用无衬线小字。

```html preview
<dl class="bd-stats">
  <div>
    <dt>文档</dt>
    <dd>142<small>篇</small></dd>
  </div>
  <div>
    <dt>API 接口</dt>
    <dd>41<small>个</small></dd>
  </div>
  <div>
    <dt>本周更新</dt>
    <dd>9<small>篇</small></dd>
  </div>
</dl>
```

## 坏的数值

变坏的数值（费用上涨、错误率升高）在 `<dd>` 上写 `data-tone="rose"`，只改文字颜色，不加底色。

```html preview
<dl class="bd-stats">
  <div>
    <dt>较上期同期</dt>
    <dd data-tone="rose">+12.4%</dd>
  </div>
  <div>
    <dt>预测本期</dt>
    <dd>¥2,140</dd>
  </div>
  <div>
    <dt>日均</dt>
    <dd>¥98.9</dd>
  </div>
</dl>
```

## 给格子收底

读数组最常见的位置是格子底部：写成 `data-part="foot"`，在同一行的格子被拉高时固定贴底，给矮格子一个有信息的结尾，而不是留白。

```html canvas
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>费用构成</h2>
      <p>本期至今 · 11 月 1 日起</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <span data-part="swatch" data-tone="blush"></span>
        <div><strong>计算实例</strong><small>24 台 · 按小时计费</small></div>
        <span data-part="end">¥1,842.60</span>
      </li>
      <li class="bd-item">
        <span data-part="swatch" data-tone="sand"></span>
        <div><strong>构建</strong><small>412 分钟</small></div>
        <span data-part="end">¥164.60</span>
      </li>
      <li class="bd-item">
        <span data-part="swatch"></span>
        <div><strong>存储与备份</strong><small>320 GB · 每日快照</small></div>
        <span data-part="end">¥137.80</span>
      </li>
    </ul>
    <dl class="bd-stats" data-part="foot">
      <div>
        <dt>较上期同期</dt>
        <dd data-tone="rose">+12.4%</dd>
      </div>
      <div>
        <dt>预测本期</dt>
        <dd>¥2,140</dd>
      </div>
      <div>
        <dt>日均</dt>
        <dd>¥98.9</dd>
      </div>
    </dl>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>区域延迟</h2>
      <p>过去 24 小时 · P95</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><strong>ap-hk-01</strong><small>亚太 · 香港</small></div>
        <span data-part="end">11 ms</span>
      </li>
      <li class="bd-item">
        <div><strong>ap-sg-02</strong><small>亚太 · 新加坡</small></div>
        <span data-part="end">38 ms</span>
      </li>
      <li class="bd-item">
        <div><strong>ap-tyo-02</strong><small>亚太 · 东京</small></div>
        <span data-part="end">52 ms</span>
      </li>
    </ul>
    <dl class="bd-stats" data-part="foot">
      <div>
        <dt>实例总数</dt>
        <dd>24<small>台</small></dd>
      </div>
      <div>
        <dt>平均延迟</dt>
        <dd>11.8<small>ms</small></dd>
      </div>
      <div>
        <dt>最慢区域</dt>
        <dd>ap-tyo-02</dd>
      </div>
    </dl>
  </article>
</section>
```

## 写法

| 写在哪    | 写法                                                         |
| --------- | ------------------------------------------------------------ |
| 容器      | `<dl class="bd-stats">`；放在格子底部时加 `data-part="foot"` |
| 一格      | `<div><dt>标签</dt><dd>等宽值</dd></div>`，几格等宽并排      |
| 单位      | `<dd>12<small>台</small></dd>`                               |
| `<dd>` 上 | `data-tone="rose"`：变坏的数值                               |

一般两到四格。单个大号指标用指标格 `bd-tile data-variant="metric"`；一列「标签 — 值」用 [bd-spec](components/spec.md)。

## 对照

```html do
<dl class="bd-stats" data-part="foot">
  <div>
    <dt>实例总数</dt>
    <dd>24<small>台</small></dd>
  </div>
  <div>
    <dt>平均延迟</dt>
    <dd>11.8<small>ms</small></dd>
  </div>
  <div>
    <dt>错误率</dt>
    <dd data-tone="rose">0.42%</dd>
  </div>
</dl>
```

```html dont
<div class="bd-stats" style="flex: 1">
  <div><b>24 台</b><br />实例总数</div>
  <div><b>11.8ms</b><br />平均延迟</div>
  <div><b style="color: red">0.42%</b><br />错误率</div>
</div>
```

标签在上、值在下，用 `<dl>` / `<dt>` / `<dd>` 写；读数组是收底的真实信息，不拉伸去填空白；坏的数值写 `data-tone="rose"`，不写死颜色。

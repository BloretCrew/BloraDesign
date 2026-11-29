---
title: 折线图
design: 指标格（Metric）
summary: 数据写在标记里、由运行时画成的平滑折线图（纯 SVG，跟随格子宽度）。线只描不填，悬停时显示参考线、圆点和读数。
---

## 单条线

`<figure class="bd-chart">` 里放一个 `<data value="…">`，`value` 是逗号分隔的数字。`data-labels` 是横轴标签（逗号分隔，均匀排开，不必和数据点一一对应），`data-unit` 是纵轴和读数的单位。纵轴三档：最大值（数据最大值的 1.15 倍向上取整到 10）、一半、0。

```html preview
<figure class="bd-chart" aria-label="CPU 使用率折线图" data-unit="%" data-labels="00,06,12,18,24">
  <data data-tone="blush" data-label="CPU" value="22,18,16,20,34,52,61,58,47,40,36,30,28"></data>
</figure>
```

## 对比线和图例

每条线一个 `<data>`：第一条是主线（实线 3.2），其余是对比线（细一点的虚线），画在主线下面。`data-tone` 选颜色（`blush` `sand` `rose`，不写是雾粉），`data-label` 是悬停读数里的名称。图例 [bd-legend](components/legend.md) 放在格子标题的右侧槽位。写 `data-grow` 时图表随格子长高（至少 200），否则固定 200 高。

```html canvas
<section class="bd-mosaic" data-cols="2" style="--bd-columns: minmax(0, 1.75fr) minmax(0, 1fr)">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>请求量</h2>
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
      data-grow
      aria-label="请求量折线图"
      data-unit="k"
      data-labels="周一,周二,周三,周四,周五,周六,周日"
    >
      <data data-tone="blush" data-label="本期" value="152,168,161,190,214,186,209"></data>
      <data data-tone="sand" data-label="上期" value="140,151,158,166,182,170,176"></data>
    </figure>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>请求最多的接口</h2>
      <p>过去 7 天 · 按请求数</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <span data-part="index">01</span>
        <div><strong>GET /v1/instances</strong><small>api-gateway-01</small></div>
        <span data-part="end">412k</span>
      </li>
      <li class="bd-item">
        <span data-part="index">02</span>
        <div><strong>POST /v1/deploys</strong><small>api-gateway-01</small></div>
        <span data-part="end">286k</span>
      </li>
      <li class="bd-item">
        <span data-part="index">03</span>
        <div><strong>GET /v1/logs</strong><small>log-stream-02</small></div>
        <span data-part="end">231k</span>
      </li>
      <li class="bd-item">
        <span data-part="index">04</span>
        <div><strong>GET /v1/metrics</strong><small>metrics-01</small></div>
        <span data-part="end">174k</span>
      </li>
      <li class="bd-item">
        <span data-part="index">05</span>
        <div><strong>POST /v1/auth/token</strong><small>auth-service-04</small></div>
        <span data-part="end">98k</span>
      </li>
    </ul>
  </article>
</section>
```

## 写法

| 写在哪        | 写法                                                                    |
| ------------- | ----------------------------------------------------------------------- |
| 容器          | `<figure class="bd-chart" aria-label>`；`role="img"` 自动补上           |
| `data-labels` | 横轴标签，逗号分隔                                                      |
| `data-unit`   | 单位，跟在纵轴刻度和悬停读数后面（`k`、`%`、`ms`）                      |
| `data-grow`   | 随格子长高（至少 200）；不写是 200 高                                   |
| 一条线        | `<data data-tone data-label value="1,2,3">`；第一条是主线，其余是对比线 |
| `data-tone`   | `blush` `sand` `rose`；不写是雾粉                                       |

只有图表这类弹性内容可以铺满高度：同一行的另一个格子内容固定时，图表写 `data-grow` 去跟它等高，而不是让固定内容的格子被拉高。线只描不填，不画面积和渐变。

## 运行时

- 改任何一条 `<data>` 的 `value`，或者容器的 `data-labels`、`data-unit` 时自动重画，并从左向右重新展开（遵守减少动效设置）。
- 悬停时按横向位置吸附到最近的数据点，显示参考线、主线上的圆点和读数：主线的值在前，对比线的 `data-label` 和值跟在后面。

```js
const chart = document.querySelector('.bd-chart[aria-label="请求量折线图"]');
chart.dataset.labels = '1 日,5 日,10 日,15 日,20 日,25 日,30 日';
chart.querySelector('data[data-label="本期"]').value = series.current.join(',');
chart.querySelector('data[data-label="上期"]').value = series.previous.join(',');
```

## 对照

```html do
<figure
  class="bd-chart"
  aria-label="部署次数折线图"
  data-unit="次"
  data-labels="第 1 周,第 2 周,第 3 周,第 4 周"
>
  <data data-tone="blush" data-label="本月" value="18,24,21,30"></data>
  <data data-tone="sand" data-label="上月" value="15,19,22,20"></data>
</figure>
```

```html dont
<figure class="bd-chart">
  <svg viewBox="0 0 600 200">
    <path d="M0 180 L200 120 L400 140 L600 60" stroke="#e8a" fill="url(#fade)" />
  </svg>
  <data value="18, 24, 21, 30 次"></data>
</figure>
```

不要自己画 SVG，也不要给线加填充或渐变；`value` 里只写数字，单位写在 `data-unit`。

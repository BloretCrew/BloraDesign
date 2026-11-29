---
title: 环形读数
design: 星轨环读数（Ring metric）
summary: 44px 的圆环读数，环心是等宽整数。指标是比例（预算使用率、配额、进度、CPU 占用）时放在指标格右上角；颜色按数值自动取。
---

## 基本用法

写一个空的 `<div class="bd-ring">`，加 `aria-valuenow`、`aria-valuemax` 和 `aria-label`：圆环和环心数字都由运行时画，`role="meter"` 自动补上。颜色按比例自动取：低于 85% 雾粉，85–100% 暖杏（留意），超过 100% 蔷薇满环、环心数字也变成蔷薇墨色。

```html preview
<div class="bd-ring" aria-label="预算使用率" aria-valuenow="68" aria-valuemax="100"></div>
<div class="bd-ring" aria-label="构建分钟" aria-valuenow="912" aria-valuemax="1000"></div>
<div class="bd-ring" aria-label="出网流量" aria-valuenow="231" aria-valuemax="200"></div>
<div class="bd-ring" aria-label="冷备配额" aria-valuenow="0" aria-valuemax="20"></div>
```

## 自定义环心和小号

环心默认显示四舍五入的百分比；要显示别的文字（如 `1/3`）时写 `data-text`。`data-size="sm"` 是 32px 的行内变体，只用在格子标题的右侧槽位，并且整个格子讲的就是这一个比例（如入门进度）。

```html preview
<div
  class="bd-ring"
  aria-label="入门进度"
  aria-valuenow="33.3"
  aria-valuemax="100"
  data-text="1/3"
></div>
<div
  class="bd-ring"
  data-size="sm"
  aria-label="入门进度"
  aria-valuenow="66.7"
  aria-valuemax="100"
  data-text="2/3"
></div>
```

## 指标格右上角

环形读数最常见的位置是指标格 `bd-tile data-variant="metric"` 的右上角；同一行里不是比例的指标保留图标底 `<span data-part="icon">`。

```html canvas
<section class="bd-mosaic" data-cols="3">
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">本月费用</p>
    <div class="bd-ring" aria-label="预算使用率" aria-valuenow="68" aria-valuemax="100"></div>
    <p data-part="value">¥3,420</p>
    <p data-part="foot">预算 ¥5,000 · 还剩 9 天</p>
  </article>
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">构建分钟</p>
    <div class="bd-ring" aria-label="构建分钟使用率" aria-valuenow="912" aria-valuemax="1000"></div>
    <p data-part="value">912<small>/ 1,000</small></p>
    <p data-part="foot"><span data-part="delta">+86</span>较上周</p>
  </article>
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">在线实例</p>
    <span data-part="icon">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" />
      </svg>
    </span>
    <p data-part="value">24</p>
    <p data-part="foot"><span data-part="delta">+2</span>本周新增</p>
  </article>
</section>
```

## 写法

| 写在哪          | 写法                                                              |
| --------------- | ----------------------------------------------------------------- |
| 元素            | `<div class="bd-ring" aria-label>`，里面不写东西                  |
| `aria-valuenow` | 当前值；`aria-valuemax` 上限，不写是 100                          |
| `data-text`     | 环心文字，代替默认的百分比（`1/3`）                               |
| `data-size`     | `sm`：32px，只用在格子标题右侧槽位                                |
| 位置            | 指标格右上角；行内指标（`data-inline`）的右边；格子标题的右侧槽位 |

`data-level`（`normal` / `near` / `over`）由运行时按比例写上，不要手写。长期接近 100% 的数值（可用性 99.9x%）画成环几乎是满的，写成等宽数值放进 [bd-spec](components/spec.md)；托盘小格、规格行里不放环。一行里的用量条用 [bd-progress](components/progress.md)。

## 运行时

- 改 `aria-valuenow`、`aria-valuemax` 或 `data-text` 时自动重画；首屏不播放动画，之后数值变化时圆弧连续过渡（600ms），遵守减少动效设置。
- 0% 时什么都不画（不会留一个圆头小点）。

```js
const ring = document.querySelector('.bd-ring[aria-label="冲刺进度"]');
ring.setAttribute('aria-valuenow', String(Math.round((done / total) * 100)));
```

## 对照

```html do
<div class="bd-ring" aria-label="内存占用" aria-valuenow="5.6" aria-valuemax="8"></div>
```

```html dont
<div class="bd-ring" data-level="near" style="--bd-ring-color: #f5a">
  <svg viewBox="0 0 44 44"><circle r="18" cx="22" cy="22" /></svg>
  <b>70%</b>
</div>
```

圆环、环心和颜色都交给运行时，只写数值和上限；不手写 SVG、不写 `data-level`、不改环的颜色，环心是整数，不带 `%`。

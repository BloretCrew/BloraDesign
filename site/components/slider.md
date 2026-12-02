---
title: 滑块
design: 表单
summary: 在一段范围里拖动取值，代替 `type="range"`。轨道、填充、拇指、读数气泡和刻度都由运行时画；脚本加载之前先按 `--bd-value` 显示轨道和填充。
---

## 基本

一个空的 `<div class="bd-slider" role="slider">`：范围写 `aria-valuemin` / `aria-valuemax`，当前值写 `aria-valuenow`，同时写 `style="--bd-value: 68%"`（当前值在轨道上的位置），脚本加载前填充就是对的。`data-ticks` 在轨道下面排一行刻度。悬停或拖动时拇指外圈放大，上方出现读数。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <span data-part="label">CPU 上限</span>
    <div
      class="bd-slider"
      role="slider"
      tabindex="0"
      aria-label="CPU 上限"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow="68"
      style="--bd-value: 68%"
      data-ticks="0,25,50,75,100"
    ></div>
    <p data-part="hint">超过上限的进程会被限流</p>
  </div>
  <div class="bd-field">
    <span data-part="label">带宽上限</span>
    <div
      class="bd-slider"
      role="slider"
      tabindex="0"
      aria-label="带宽上限"
      aria-valuemin="0"
      aria-valuemax="200"
      aria-valuenow="120"
      style="--bd-value: 60%"
      data-step="10"
      data-unit=" Mbps"
      data-ticks="0,50,100,150,200"
    ></div>
    <p data-part="hint">每 10 Mbps 一档</p>
  </div>
  <div class="bd-field">
    <span data-part="label">日志采样率</span>
    <div
      class="bd-slider"
      role="slider"
      tabindex="0"
      aria-label="日志采样率"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow="25"
      style="--bd-value: 25%"
      aria-disabled="true"
    ></div>
    <p data-part="hint">团队版及以上可以调整</p>
  </div>
</div>
```

范围是 0–100 时读数自动带 `%`；其他范围用 `data-unit` 写单位（要空格就写进去：`data-unit=" Mbps"`）。不能拖动时写 `aria-disabled="true"`。

## 写法

| 写在哪       | 写法                                                                                   |
| ------------ | -------------------------------------------------------------------------------------- |
| 元素         | `<div class="bd-slider" role="slider" tabindex="0" aria-label="…">`，里面不写内容      |
| 值           | `aria-valuemin`、`aria-valuemax`、`aria-valuenow`                                      |
| `--bd-value` | `style="--bd-value: 68%"`：(当前值 − 最小值) ÷ (最大值 − 最小值)，运行时之后会自己维护 |
| `data-step`  | 每一档的大小，默认 1；拖动和键盘都按它取整                                             |
| `data-unit`  | 读数后面的单位；0–100 的范围默认 `%`                                                   |
| `data-ticks` | 逗号分隔的刻度文字，均匀排在轨道下面                                                   |
| 状态         | 不可用 `aria-disabled="true"`                                                          |

`aria-valuetext`（读屏读出的「68%」）由运行时按值和单位写好。只有几个固定档位时用 [bd-segmented](components/segmented.md)，需要精确的小整数时用 [bd-stepper](components/stepper.md)。

## 运行时

- 按下、拖动或点击轨道取值；聚焦时 ←↓ 减一档、→↑ 加一档，PageUp / PageDown 一次十分之一的范围，Home / End 到两端。聚焦光晕画在拇指上。
- 值变化前，滑块上发出可取消的 `bd-change`，`detail.value` 是新的数字；调用 `preventDefault()` 就不改。拖动时每变一档发一次。
- 写 `data-bd-controlled` 时只发事件，由业务自己改 `aria-valuenow`；运行时监听这个属性，重画填充、拇指和读数。
- 滑块不是表单控件，不会随表单提交：在 `bd-change` 里自己记下值。

```html preview
<div class="bd-form">
  <div class="bd-field" data-span="2">
    <span data-part="label">每月预算</span>
    <div
      class="bd-slider"
      role="slider"
      tabindex="0"
      aria-label="每月预算"
      aria-valuemin="0"
      aria-valuemax="20000"
      aria-valuenow="8000"
      style="--bd-value: 40%"
      data-step="500"
      data-unit=" 元"
      data-ticks="0,5k,10k,15k,20k"
      data-demo="budget"
    ></div>
    <p data-part="hint" data-demo="budget-out">用量达到 ¥ 6,400（80%）时提醒</p>
  </div>
</div>
<script type="module">
  const slider = document.querySelector('[data-demo="budget"]');
  const out = document.querySelector('[data-demo="budget-out"]');
  slider.addEventListener('bd-change', (e) => {
    out.textContent = `用量达到 ¥ ${(e.detail.value * 0.8).toLocaleString('zh-CN')}（80%）时提醒`;
  });
</script>
```

## 对照

```html do
<div
  class="bd-slider"
  role="slider"
  tabindex="0"
  aria-label="内存上限"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="40"
  style="--bd-value: 40%"
  data-ticks="0,25,50,75,100"
></div>
```

```html dont
<input type="range" min="0" max="100" value="40" />
<div class="bd-slider" role="slider" aria-valuenow="40"></div>
```

`type="range"` 的轨道和拇指是浏览器画的，各家不一样、改不动；用 `bd-slider`。也不要漏写 `aria-valuemin` / `aria-valuemax`、`aria-label`、`tabindex` 和 `--bd-value`：少了范围读数会错，少了 `--bd-value` 脚本加载前填充是空的。

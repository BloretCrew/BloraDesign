---
title: 步进器
design: 表单
summary: 减号、数值、加号拼成的数字输入，代替 `type="number"` 的上下箭头。用于副本数、席位数这类小范围的整数。
---

## 加减

`data-part="dec"`、`data-part="value"`、`data-part="inc"` 三块之间留 2px 细缝，外侧圆角 10、相接处 4。数值写 `aria-valuenow`，范围写 `aria-valuemin` / `aria-valuemax`；到达边界时对应的按钮自动禁用。变化时数字上下滚动。

```html preview
<div class="bd-stepper">
  <button type="button" data-part="dec" aria-label="减少副本">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  </button>
  <span data-part="value" aria-label="副本数" aria-valuenow="3" aria-valuemin="1" aria-valuemax="12"
    >3</span
  >
  <button type="button" data-part="inc" aria-label="增加副本">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  </button>
  <input type="hidden" name="replicas" value="3" />
</div>
<div class="bd-stepper" data-step="5">
  <button type="button" data-part="dec" aria-label="减少席位">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  </button>
  <span
    data-part="value"
    aria-label="团队席位"
    aria-valuenow="10"
    aria-valuemin="5"
    aria-valuemax="50"
    >10</span
  >
  <button type="button" data-part="inc" aria-label="增加席位">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  </button>
  <input type="hidden" name="seats" value="10" />
</div>
```

`data-step="5"` 让每次加减 5。数值格 42 宽，适合两三位数。

## 放在设置行里

步进器通常放在条目的右侧：左边一行名称和说明，右边是步进器。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <div><span>最小副本数</span><small>流量低谷时至少保留的实例</small></div>
    <div class="bd-stepper">
      <button type="button" data-part="dec" aria-label="减少最小副本数">
        <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <span
        data-part="value"
        aria-label="最小副本数"
        aria-valuenow="2"
        aria-valuemin="1"
        aria-valuemax="8"
        >2</span
      >
      <button type="button" data-part="inc" aria-label="增加最小副本数">
        <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
      </button>
      <input type="hidden" name="min-replicas" value="2" />
    </div>
  </li>
  <li class="bd-item">
    <div><span>最大副本数</span><small>自动扩容的上限，按实际运行时长计费</small></div>
    <div class="bd-stepper">
      <button type="button" data-part="dec" aria-label="减少最大副本数">
        <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <span
        data-part="value"
        aria-label="最大副本数"
        aria-valuenow="12"
        aria-valuemin="2"
        aria-valuemax="12"
        >12</span
      >
      <button type="button" data-part="inc" aria-label="增加最大副本数">
        <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
      </button>
      <input type="hidden" name="max-replicas" value="12" />
    </div>
  </li>
</ul>
```

## 写法

| 写在哪   | 写法                                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------- |
| 容器     | `<div class="bd-stepper">`；`data-step` 是每次加减的量（默认 1）                                         |
| 减 / 加  | `<button type="button" data-part="dec" aria-label="…">`、`data-part="inc"`，放减号、加号图标             |
| 数值     | `<span data-part="value" aria-label="…" aria-valuenow="3" aria-valuemin="1" aria-valuemax="12">3</span>` |
| 表单提交 | 组件里放 `<input type="hidden" name="…">`，运行时同步数值                                                |

`role="spinbutton"` 和 `tabindex="0"` 由运行时补上，写在标记里也可以。范围大、精确值不重要时用 [bd-slider](components/slider.md)；需要输入任意数字时用 [bd-input](components/input.md) 加 `inputmode="numeric"`。

## 运行时

- 点减 / 加按钮改变数值；数值格聚焦时 ↑→ 加、↓← 减，PageUp / PageDown 一次 10 步，Home / End 跳到最小 / 最大值。数值始终限制在范围内。
- 数值变化前，组件上发出可取消的 `bd-change`，`detail.value` 是新的数字；调用 `preventDefault()` 就不改。
- 组件上写 `data-bd-controlled` 时只发事件，由业务自己改 `aria-valuenow`；运行时监听这个属性，跟着更新文字、按钮状态和隐藏 `<input>`。

```html preview
<div class="bd-stepper" data-demo="seat-stepper">
  <button type="button" data-part="dec" aria-label="减少席位">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  </button>
  <span
    data-part="value"
    aria-label="团队席位"
    aria-valuenow="4"
    aria-valuemin="1"
    aria-valuemax="10"
    >4</span
  >
  <button type="button" data-part="inc" aria-label="增加席位">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  </button>
</div>
<span class="bd-pill" data-tone="sand" data-demo="seat-price">¥ 196 / 月</span>
<script type="module">
  const stepper = document.querySelector('[data-demo="seat-stepper"]');
  const price = document.querySelector('[data-demo="seat-price"]');
  stepper.addEventListener('bd-change', (e) => {
    price.textContent = `¥ ${e.detail.value * 49} / 月`;
  });
</script>
```

## 对照

```html do
<div class="bd-stepper">
  <button type="button" data-part="dec" aria-label="减少副本">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  </button>
  <span data-part="value" aria-label="副本数" aria-valuenow="3" aria-valuemin="1" aria-valuemax="12"
    >3</span
  >
  <button type="button" data-part="inc" aria-label="增加副本">
    <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  </button>
  <input type="hidden" name="replicas" value="3" />
</div>
```

```html dont
<input type="number" class="bd-input" name="replicas" min="1" max="12" value="3" />
```

`type="number"` 的上下箭头是浏览器画的，Blora 会把它去掉，剩下的只是一个没有加减按钮的文本框，聚焦时滚轮还会误改数值；小范围的整数用 `bd-stepper`。

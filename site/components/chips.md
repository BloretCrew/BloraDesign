---
title: 选择块
design: 托盘（Tray）
code: bd-tray data-flow="wrap"
summary: 横排托盘里一块一块可以按下的小格：多选的筛选条件、标签，单选的时间段。选中的块整块雾粉浅底，已约满的块划掉。
---

## 筛选（多选）

横排托盘 `<div class="bd-tray" data-flow="wrap">` 里放 `<button aria-pressed>`，每块 28 高、自动换行。点一下按下（雾粉浅底），再点一下抬起；每次切换发出 `bd-change`，`event.detail.values` 是切换后所有按下的块。

```html preview
<div class="bd-tray" data-flow="wrap" aria-label="订单状态" data-demo="order-filter">
  <button type="button" aria-pressed="true">待付款</button>
  <button type="button" aria-pressed="true">待发货</button>
  <button type="button" aria-pressed="false">已发货</button>
  <button type="button" aria-pressed="false">已完成</button>
  <button type="button" aria-pressed="false">退款中</button>
  <button type="button" aria-pressed="false">已关闭</button>
</div>
<p data-demo="order-filter-out">显示：待付款、待发货</p>
<script type="module">
  const tray = document.querySelector('[data-demo="order-filter"]');
  const out = document.querySelector('[data-demo="order-filter-out"]');
  tray.addEventListener('bd-change', (e) => {
    out.textContent = e.detail.values.length
      ? `显示：${e.detail.values.join('、')}`
      : '显示全部订单';
  });
</script>
```

## 时间段（单选）

托盘写 `role="radiogroup"`，每块写 `role="radio"`，`aria-checked="true"` 是选中的那块。已经约满的时段写 `disabled`：没有投影、文字最淡、划掉，点不了，方向键也会跳过。块里只写时间，等宽数字，所以每块一样宽。

```html preview
<div class="bd-tray" data-flow="wrap" role="radiogroup" aria-label="开始时间">
  <button type="button" role="radio" aria-checked="false" disabled>09:00</button>
  <button type="button" role="radio" aria-checked="false">09:30</button>
  <button type="button" role="radio" aria-checked="true">10:00</button>
  <button type="button" role="radio" aria-checked="false">10:30</button>
  <button type="button" role="radio" aria-checked="false" disabled>11:00</button>
  <button type="button" role="radio" aria-checked="false" disabled>11:30</button>
  <button type="button" role="radio" aria-checked="false">13:00</button>
  <button type="button" role="radio" aria-checked="false">13:30</button>
  <button type="button" role="radio" aria-checked="false">14:00</button>
  <button type="button" role="radio" aria-checked="false">14:30</button>
</div>
```

## 分组的时间段

一整天的时段太多时按上午、下午分组：每组是一个内容组 `<div data-part="group">`，上面一行分组名，下面一个选择块托盘。两组各自单选时，页面在 `bd-change` 里取消另一组的选中；也可以把整天放进一个托盘，只是不分组。

```html preview
<div data-part="group">
  <header><span>上午</span><span>3 个可约</span></header>
  <div class="bd-tray" data-flow="wrap" role="radiogroup" aria-label="上午的开始时间">
    <button type="button" role="radio" aria-checked="false" disabled>09:00</button>
    <button type="button" role="radio" aria-checked="false">09:30</button>
    <button type="button" role="radio" aria-checked="true">10:00</button>
    <button type="button" role="radio" aria-checked="false">10:30</button>
    <button type="button" role="radio" aria-checked="false" disabled>11:00</button>
  </div>
</div>
<div data-part="group">
  <header><span>下午</span><span>4 个可约</span></header>
  <div class="bd-tray" data-flow="wrap" role="radiogroup" aria-label="下午的开始时间">
    <button type="button" role="radio" aria-checked="false">13:30</button>
    <button type="button" role="radio" aria-checked="false">14:00</button>
    <button type="button" role="radio" aria-checked="false" disabled>14:30</button>
    <button type="button" role="radio" aria-checked="false">15:00</button>
    <button type="button" role="radio" aria-checked="false">15:30</button>
  </div>
</div>
```

## 写法

| 写在哪               | 写法                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| 托盘                 | `<div class="bd-tray" data-flow="wrap" aria-label="…">`；单选再写 `role="radiogroup"`                   |
| 多选的块             | `<button type="button" aria-pressed="false">`，按下的写 `"true"`                                        |
| 单选的块             | `<button type="button" role="radio" aria-checked="false">`，选中的写 `"true"`                           |
| `disabled`           | 不可选（已约满、已售罄）：没有投影、文字最淡、划掉                                                      |
| `data-value`         | 发给 `bd-change` 的值；不写时用块里的文字                                                               |
| `data-bd-controlled` | 写在托盘上：只发事件、不改状态，由页面决定哪些块按下（比如「全部」和其他条件互斥）                      |
| 分组                 | `<div data-part="group">` 里一行 `<header>` 分组名 + 一个选择块托盘（见 [bd-tray](components/tray.md)） |

块里只放短文字：一两个词、一个时间。要带说明、价格的选项用[选项卡片](components/cards.md)；一组里选一个、又只有二到五项的用 [bd-segmented](components/segmented.md)。

## 运行时

- 多选：点击切换 `aria-pressed`，切换前在块上发出可取消的 `bd-change`，`detail` 是 `{ pressed, value, item, values }`，`values` 是切换后所有按下的块的值。
- 单选：点击或方向键选中，`aria-checked` 移到新的一块，托盘上发出可取消的 `bd-change`，`detail` 是 `{ value, item }`；整组只有选中的那块能用 Tab 进入。
- 托盘上写 `data-bd-controlled` 时只发事件、不改状态。

```js
document.querySelector('[aria-label="开始时间"]').addEventListener('bd-change', (event) => {
  console.log('预订', event.detail.value);
});
```

## 对照

```html do
<div class="bd-tray" data-flow="wrap" role="radiogroup" aria-label="开始时间">
  <button type="button" role="radio" aria-checked="true">10:00</button>
  <button type="button" role="radio" aria-checked="false" disabled>10:30</button>
</div>
```

```html dont
<div class="slots">
  <button class="bd-button active">10:00</button>
  <button class="bd-button" style="opacity: 0.4">10:30</button>
</div>
```

时间段不是一排按钮：放进横排托盘，选中写在 `aria-checked` 上，不加 `.active`；约满的写 `disabled`，不要用透明度自己画。

---
title: 单选框
design: 表单
summary: 写在原生 `<input type="radio">` 上，外观全部重画：18px 圆形，选中是雾粉实色圆环加白点。外面用 `<label>` 包住文字。
---

## 一组单选

同一组的单选框写同一个 `name`，外面用 `<label>` 包住文字。

```html preview
<label
  ><input type="radio" class="bd-radio" name="egress-line" value="bgp" checked />BGP 优选</label
>
<label><input type="radio" class="bd-radio" name="egress-line" value="direct" />直连专线</label>
<label
  ><input type="radio" class="bd-radio" name="egress-line" value="ipv6" disabled />IPv6
  单栈（即将开放）</label
>
```

放在格子里时，整组写进收束行 `<footer data-part="foot" data-align="start" role="radiogroup" aria-label="…">`，单选框左对齐排开、间距 14。

## 托盘里的单选

托盘里每个小格是一个包着单选框的 `<label>`，选中的那格整格雾粉浅底。选项要更显眼、整格都能点时用这种写法。

```html preview
<div class="bd-tray" data-cols="3" role="radiogroup" aria-label="付款方式">
  <label
    ><input type="radio" class="bd-radio" name="pay-method" value="card" checked />银行卡</label
  >
  <label><input type="radio" class="bd-radio" name="pay-method" value="alipay" />支付宝</label>
  <label><input type="radio" class="bd-radio" name="pay-method" value="transfer" />对公转账</label>
</div>
```

## 写法

| 写在哪    | 写法                                                                      |
| --------- | ------------------------------------------------------------------------- |
| `<input>` | `type="radio" class="bd-radio"`，同一组写同一个 `name`，各自写 `value`    |
| 文字      | 外面包 `<label>`，单选框在前、文字在后                                    |
| 一组      | 外面写 `role="radiogroup" aria-label="…"`（或 `<fieldset>` + `<legend>`） |
| 状态      | `checked`、`disabled`                                                     |

2–4 个短选项、放在格子标题或工具条里时，用 [bd-segmented](components/segmented.md) 更紧凑；选项很多时用 [bd-select](components/select.md)。

## 运行时

单选框是原生控件，运行时不接管：方向键在同组之间移动并选中，用原生的 `change` 事件，表单按 `name` 提交选中项的 `value`。外观由 CSS 根据 `:checked`、`:disabled` 画出来，键盘聚焦时有雾粉光晕。

## 对照

```html do
<footer data-part="foot" data-align="start" role="radiogroup" aria-label="账单周期">
  <label><input type="radio" class="bd-radio" name="cycle" value="month" checked />按月</label>
  <label><input type="radio" class="bd-radio" name="cycle" value="year" />按年</label>
</footer>
```

```html dont
<label><input type="radio" class="bd-radio" checked />按月</label>
<label><input type="radio" class="bd-radio" />按年</label>
```

没有共同的 `name` 时每个单选框各成一组，两个能同时选中，方向键也不能在它们之间移动。

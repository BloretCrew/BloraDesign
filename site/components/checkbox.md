---
title: 复选框
design: 表单
summary: 写在原生 `<input type="checkbox">` 上，外观全部重画：18px、6 圆角，选中是雾粉实色加白色对勾。外面用 `<label>` 包住文字。
---

## 选中、半选、不可用

`<input type="checkbox" class="bd-checkbox">` 放在 `<label>` 里、文字前面，点文字也能勾选。半选用 DOM 属性 `indeterminate`（只能用脚本设置），显示一条横线。

```html preview
<label><input type="checkbox" class="bd-checkbox" name="backup" checked />每日自动备份</label>
<label
  ><input type="checkbox" class="bd-checkbox" name="sync" data-demo="partial" />跨区域同步</label
>
<label><input type="checkbox" class="bd-checkbox" name="trace" />链路追踪</label>
<label><input type="checkbox" class="bd-checkbox" name="audit" checked disabled />审计日志</label>
<script type="module">
  document.querySelector('[data-demo="partial"]').indeterminate = true;
</script>
```

## 托盘里的多选

托盘里每个小格是一个包着复选框的 `<label>`，勾选时整格变成雾粉浅底。适合「选几项」的筛选和订阅。

```html preview
<div class="bd-tray" data-cols="2" role="group" aria-label="通知渠道">
  <label
    ><input type="checkbox" class="bd-checkbox" name="channel" value="mail" checked />邮件</label
  >
  <label
    ><input type="checkbox" class="bd-checkbox" name="channel" value="inbox" checked />站内信</label
  >
  <label><input type="checkbox" class="bd-checkbox" name="channel" value="sms" />短信</label>
  <label><input type="checkbox" class="bd-checkbox" name="channel" value="webhook" />Webhook</label>
</div>
```

## 写法

| 写在哪    | 写法                                                                 |
| --------- | -------------------------------------------------------------------- |
| `<input>` | `type="checkbox" class="bd-checkbox"`，照常写 `name`、`value`        |
| 文字      | 外面包 `<label>`，复选框在前、文字在后（标签之间间距 7）             |
| 状态      | `checked`、`disabled`；半选用脚本设置 `input.indeterminate = true`   |
| 一组      | 外面写 `role="group" aria-label="…"`（或 `<fieldset>` + `<legend>`） |

表格里的勾选列直接把复选框放进第一列，写 `aria-label`，见 [bd-table](components/table.md)；格子底部一排复选框放进 `<footer data-part="foot" data-align="start">`。立即生效的单项设置用 [bd-switch](components/switch.md)。

## 运行时

复选框是原生控件，运行时不接管：用原生的 `change` 事件，表单按 `name` / `value` 照常提交（没勾选的不提交）。外观完全由 CSS 根据 `:checked`、`:indeterminate`、`:disabled` 画出来，键盘聚焦时有雾粉光晕。手机上包着复选框的 `<label>` 会上下扩出点击区域。

## 对照

```html do
<label><input type="checkbox" class="bd-checkbox" name="backup" checked />每日自动备份</label>
```

```html dont
<input type="checkbox" class="bd-checkbox" /> 每日自动备份
<div class="bd-checkbox" role="checkbox" aria-checked="true">每日自动备份</div>
```

文字要放进 `<label>`，否则点文字勾不上，屏幕阅读器也读不出它是什么；不要用 `<div role="checkbox">` 自己造复选框，原生的 `<input>` 自带键盘操作和表单提交。

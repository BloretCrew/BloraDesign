---
title: 开关
design: 表单
summary: 36 × 20 的开关，打开是雾粉实色。用于立即生效的单项设置，比如通知、自动续费。
---

## 开和关

写在 `<button role="switch">` 上，状态写在 `aria-checked`。开关本身没有文字，必须写 `aria-label`（或者用 `aria-labelledby` 指向旁边的文字）。

```html preview
<button
  type="button"
  class="bd-switch"
  role="switch"
  aria-checked="true"
  aria-label="自动续费"
></button>
<button
  type="button"
  class="bd-switch"
  role="switch"
  aria-checked="false"
  aria-label="部署前人工审批"
></button>
<button
  type="button"
  class="bd-switch"
  role="switch"
  aria-checked="true"
  aria-label="审计日志（企业版强制开启）"
  disabled
></button>
```

## 设置列表

开关最常见的位置是条目的右侧：左边是设置名和一行说明，右边是开关。整组放在托盘里。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <div><span>部署完成</span><small>每次部署成功或失败时发送通知</small></div>
    <button
      type="button"
      class="bd-switch"
      role="switch"
      aria-checked="true"
      aria-label="部署完成通知"
    ></button>
  </li>
  <li class="bd-item">
    <div><span>实例异常</span><small>CPU、内存或健康检查超过阈值</small></div>
    <button
      type="button"
      class="bd-switch"
      role="switch"
      aria-checked="true"
      aria-label="实例异常通知"
    ></button>
  </li>
  <li class="bd-item">
    <div><span>每周报告</span><small>每周一上午发送用量与费用摘要</small></div>
    <button
      type="button"
      class="bd-switch"
      role="switch"
      aria-checked="false"
      aria-label="每周报告"
    ></button>
  </li>
</ul>
```

## 写法

| 写在哪     | 写法                                                                                  |
| ---------- | ------------------------------------------------------------------------------------- |
| `<button>` | `type="button" class="bd-switch" role="switch" aria-checked="true" aria-label="…"`    |
| 状态       | 开 `aria-checked="true"`、关 `"false"`（不写时运行时补 `"false"`）；不可用 `disabled` |

开关表示「拨一下就生效」。需要和别的字段一起点「保存」才生效的选项，用 [bd-checkbox](components/checkbox.md)；两个以上互斥的选项用 [bd-segmented](components/segmented.md) 或 [bd-radio](components/radio.md)。手机上开关的可点区域会向外扩到 24px，外观不变。

## 运行时

- 点击切换 `aria-checked`。切换前开关上发出可取消的 `bd-change`，`detail.value` 是新的状态（`true` / `false`）；调用 `preventDefault()` 就不切换。
- 写 `data-bd-controlled` 时只发事件，由业务自己写回 `aria-checked`（比如等接口成功之后）。
- 开关是按钮，不会随表单提交：在 `bd-change` 里保存，或者自己同步一个隐藏 `<input>`。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <div>
      <span>自动续费</span><small data-demo="renew-out">到期前 3 天从默认支付方式扣款</small>
    </div>
    <button
      type="button"
      class="bd-switch"
      role="switch"
      aria-checked="true"
      aria-label="自动续费"
      data-demo="renew"
    ></button>
  </li>
</ul>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';
  const sw = document.querySelector('[data-demo="renew"]');
  const out = document.querySelector('[data-demo="renew-out"]');
  sw.addEventListener('bd-change', (e) => {
    out.textContent = e.detail.value
      ? '到期前 3 天从默认支付方式扣款'
      : '到期后实例将停止，数据保留 7 天';
    toast(e.detail.value ? '已开启自动续费' : '已关闭自动续费');
  });
</script>
```

## 对照

```html do
<button
  type="button"
  class="bd-switch"
  role="switch"
  aria-checked="true"
  aria-label="自动续费"
></button>
```

```html dont
<input type="checkbox" class="bd-switch" checked /> <button class="bd-switch active"></button>
```

开关要写在 `<button role="switch">` 上，外观看的是 `aria-checked`：写在复选框上不会显示打开，用 `.active` 表示状态也不会生效；没有文字的开关一定要写 `aria-label`。

---
title: 前后缀输入框
design: 表单
summary: 输入框两端拼上固定的前缀、后缀（协议、域名、单位、货币），中间的圆角收成 4，三块之间留 2px 细缝。
---

## 域名

两端是 `<span data-part="addon">`，中间是 `<input class="bd-input">`。前后缀是等宽字，凹槽底比输入框深一档；最外侧两个角保持 12 圆角，相接处收成 4。

```html preview
<div class="bd-form">
  <div class="bd-field" data-span="2">
    <label data-part="label" for="group-subdomain">访问地址</label>
    <div class="bd-input-group">
      <span data-part="addon">https://</span>
      <input class="bd-input" id="group-subdomain" name="subdomain" value="blora-labs" />
      <span data-part="addon">.blora.app</span>
    </div>
    <p data-part="hint">小写字母、数字和连字符，修改后旧地址保留 7 天</p>
  </div>
</div>
```

## 只有一端

前缀、后缀可以只写一个：金额前面写货币符号，容量后面写单位。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <label data-part="label" for="group-budget">月度预算</label>
    <div class="bd-input-group">
      <span data-part="addon">¥</span>
      <input class="bd-input" id="group-budget" name="budget" inputmode="decimal" value="12000" />
    </div>
    <p data-part="hint">用量达到 80% 时提醒</p>
  </div>
  <div class="bd-field">
    <label data-part="label" for="group-disk">数据盘容量</label>
    <div class="bd-input-group">
      <input class="bd-input" id="group-disk" name="disk" inputmode="numeric" value="200" />
      <span data-part="addon">GB</span>
    </div>
    <p data-part="hint">20 – 4096 GB，只能扩容</p>
  </div>
  <div class="bd-field">
    <label data-part="label" for="group-timeout">健康检查超时</label>
    <div class="bd-input-group">
      <input class="bd-input" id="group-timeout" name="timeout" inputmode="numeric" value="5" />
      <span data-part="addon">秒</span>
    </div>
  </div>
</div>
```

## 写法

| 写在哪      | 写法                                                                                                  |
| ----------- | ----------------------------------------------------------------------------------------------------- |
| 容器        | `<div class="bd-input-group">`                                                                        |
| 前缀 / 后缀 | `<span data-part="addon">`，放在输入框前面或后面，可以只有一个                                        |
| 输入框      | `<input class="bd-input">`，占满剩余宽度                                                              |
| 标签        | 放进 [bd-field](components/field.md)，`<label for>` 指向中间的输入框；单独使用时输入框写 `aria-label` |

前后缀只放短的固定文字；能选的单位（GB / TB）用 [bd-select](components/select.md) 或 [bd-segmented](components/segmented.md) 另起一个控件。手机上（≤ 640）前后缀的内边距和字号自动收小。

## 对照

```html do
<div class="bd-input-group">
  <span data-part="addon">https://</span>
  <input class="bd-input" aria-label="子域名" value="blora-labs" />
  <span data-part="addon">.blora.app</span>
</div>
```

```html dont
<div class="bd-input">
  <span style="color: #8a8a8a">https://</span>
  <input aria-label="子域名" value="blora-labs" />
  <span style="border-left: 1px solid #ddd">.blora.app</span>
</div>
<input class="bd-input" placeholder="https://xxx.blora.app" />
```

前后缀用 `bd-input-group` 的 `addon` 拼在框外，不要塞进 `bd-input` 里、写死颜色或画分隔线；也不要只把固定部分写在占位文字里，输入后用户就看不到了。

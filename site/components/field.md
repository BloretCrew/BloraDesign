---
title: 字段
design: 表单
summary: 表单里的一个字段：标签在上、控件在中、一行提示或错误在下。放在 bd-form 里按网格排开。
---

## 标签、控件、提示

`<label data-part="label">` 是 12 号的标签字，与控件间距 6；控件下面的 `<p data-part="hint">` 是一行说明。标签和控件是兄弟元素，用 `for` / `id` 关联，同一页上的 `id` 不能重复。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <label data-part="label" for="field-instance-name">实例名称</label>
    <input class="bd-input" id="field-instance-name" name="name" value="api-gateway-prod" />
    <p data-part="hint">小写字母、数字和连字符，创建后不能修改</p>
  </div>
  <div class="bd-field">
    <label data-part="label" for="field-instance-owner">负责人邮箱</label>
    <label class="bd-input">
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
      <input id="field-instance-owner" name="owner" type="email" value="lin.zhou@blora.dev" />
    </label>
    <p data-part="hint">告警和到期提醒发到这里</p>
  </div>
  <div class="bd-field">
    <label data-part="label" for="field-instance-note">备注</label>
    <input
      class="bd-input"
      id="field-instance-note"
      name="note"
      placeholder="选填，只有成员能看到"
    />
  </div>
</div>
```

## 错误

校验失败时把提示换成 `<p data-part="error">`（蔷薇墨色），控件写 `aria-invalid="true"`，并用 `aria-describedby` 指向错误文字，屏幕阅读器才会读出来。错误和提示不同时出现。写了 `aria-invalid` 的输入框、文本框、选择器和日期的触发按钮变成蔷薇浅底，聚焦时是蔷薇光晕（高对比模式下再加一圈蔷薇墨色边界）；错误原因一定要写成文字，不能只靠颜色。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <label data-part="label" for="field-card-number">卡号</label>
    <input
      class="bd-input"
      id="field-card-number"
      inputmode="numeric"
      autocomplete="cc-number"
      value="6222 0202 1234"
      aria-invalid="true"
      aria-describedby="field-card-number-error"
    />
    <p data-part="error" id="field-card-number-error">请输入完整的 16 位卡号</p>
  </div>
  <div class="bd-field">
    <label data-part="label" for="field-card-exp">有效期</label>
    <input
      class="bd-input"
      id="field-card-exp"
      inputmode="numeric"
      autocomplete="cc-exp"
      value="11/24"
      aria-invalid="true"
      aria-describedby="field-card-exp-error"
    />
    <p data-part="error" id="field-card-exp-error">这张卡已过期</p>
  </div>
  <div class="bd-field">
    <label data-part="label" for="field-card-name">持卡人姓名</label>
    <input class="bd-input" id="field-card-name" autocomplete="cc-name" value="LIN ZHOU" />
    <p data-part="hint">与卡面一致</p>
  </div>
</div>
```

## 只读字段

不能修改、但要能复制的值（工作区 ID、API 地址）写成 `<div class="bd-input" data-readonly>`：凹槽底、次要墨色，右侧一颗复制按钮。没有可以关联的控件，所以标签写 `<span data-part="label">`。不要用禁用的灰色输入框代替。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <span data-part="label">工作区 ID</span>
    <div class="bd-input" data-readonly>
      <code>ws-blora-labs-7f3a</code>
      <button type="button" data-part="copy" aria-label="复制工作区 ID">
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
    </div>
    <p data-part="hint">调用 API 和 CLI 时使用</p>
  </div>
  <div class="bd-field">
    <span data-part="label">API 地址</span>
    <div class="bd-input" data-readonly>
      <code>https://api.blora.dev/v3</code>
      <button type="button" data-part="copy" aria-label="复制 API 地址">
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
    </div>
  </div>
</div>
```

## 放其他控件

字段里的控件可以是任何输入组件。[bd-segmented](components/segmented.md) 放进字段时占满字段宽度、各段等宽；[bd-select](components/select.md)、[bd-date](components/date.md) 这类按钮型控件用 `<span data-part="label">`，控件自己写 `aria-label`。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <span data-part="label">计费方式</span>
    <div class="bd-segmented" role="radiogroup" aria-label="计费方式">
      <button type="button" role="radio" aria-checked="true">按量</button>
      <button type="button" role="radio">包月</button>
      <button type="button" role="radio">包年</button>
    </div>
    <p data-part="hint">包年享 8.5 折</p>
  </div>
  <div class="bd-field">
    <span data-part="label">到期日</span>
    <div class="bd-date" data-mode="single" data-value="2027-01-15">
      <button type="button" data-part="trigger" aria-label="到期日">
        <span data-part="value">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
          </svg>
          <span data-part="text">2027-01-15</span>
        </span>
      </button>
      <div data-part="panel" popover></div>
      <input type="hidden" name="expires" value="2027-01-15" />
    </div>
    <p data-part="hint">到期前 7 天发送续费提醒</p>
  </div>
  <div class="bd-field">
    <span data-part="label">副本数</span>
    <div class="bd-stepper">
      <button type="button" data-part="dec" aria-label="减少副本">
        <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <span
        data-part="value"
        aria-label="副本数"
        aria-valuenow="3"
        aria-valuemin="1"
        aria-valuemax="12"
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
    <p data-part="hint">至少 2 个副本才能滚动更新</p>
  </div>
</div>
```

## 写法

| 写在哪                  | 写法                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| 容器                    | `<div class="bd-field">`，放在 [bd-form](components/form.md) 里                            |
| 标签                    | `<label data-part="label" for="…">`；控件不是原生输入框时写 `<span data-part="label">`     |
| 控件                    | 标签后面的一个输入组件：`bd-input`、`bd-textarea`、`bd-select`、`bd-date`、`bd-segmented`… |
| 提示                    | `<p data-part="hint">`，放在控件后面                                                       |
| 错误                    | `<p data-part="error">`，代替提示；控件写 `aria-invalid="true"` 和 `aria-describedby`      |
| 跨列（在 `bd-form` 里） | `data-span="2"`、`data-span="full"`                                                        |

标签、提示、错误都必须是 `bd-field` 的直接子元素。

## 运行时

`bd-field` 没有运行时，错误由页面自己显示和清除：

```js
const setInvalid = (input, message) => {
  const field = input.closest('.bd-field');
  const error = field.querySelector('[data-part="error"]');
  error.textContent = message ?? '';
  error.hidden = !message;
  input.setAttribute('aria-invalid', String(!!message));
};
```

错误的 `<p data-part="error" hidden>` 可以预先写好，校验失败时去掉 `hidden`。表单上写 `novalidate`，浏览器就不会弹出原生的校验气泡。

## 对照

```html do
<div class="bd-field">
  <label data-part="label" for="billing-mail">账单邮箱</label>
  <input
    class="bd-input"
    id="billing-mail"
    type="email"
    aria-invalid="true"
    aria-describedby="billing-mail-error"
  />
  <p data-part="error" id="billing-mail-error">邮箱格式不正确</p>
</div>
```

```html dont
<div class="bd-field">
  <label>账单邮箱 <span style="color: red">*</span></label>
  <input class="bd-input" type="email" placeholder="账单邮箱" />
  <span class="bd-pill" data-tone="rose">格式不正确</span>
</div>
```

标签要写 `data-part="label"` 并和控件关联，不要只靠占位文字当标签；不要写死红色星号；错误写在 `<p data-part="error">` 里，不要用状态标签代替。

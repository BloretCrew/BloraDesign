---
title: 输入框
design: 表单
summary: 38 高、12 圆角的凹槽底文本框，聚焦时变白并有雾粉光晕。可以直接写在 `<input>` 上，也可以是包着图标和小按钮的外壳。
---

## 直接写在 input 上

最简单的写法：`<input class="bd-input">`。表单里的输入框放进 [bd-field](components/field.md)，由字段的标签说明它是什么；单独使用时写 `aria-label`。

```html preview
<input class="bd-input" aria-label="实例名称" placeholder="例如 api-gateway-prod" />
<input class="bd-input" aria-label="标签" value="env=production" />
```

## 图标和清除按钮

外壳是 `<label class="bd-input">` 或 `<div class="bd-input">`，里面依次放图标、`<input>`、小按钮。`<button data-part="clear">` 只在有内容时出现，点击清空并把焦点放回输入框。

```html preview
<label class="bd-input">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
  <input type="email" aria-label="邀请邮箱" placeholder="name@company.com" />
</label>
<div class="bd-input">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
  <input aria-label="搜索实例" placeholder="搜索实例" value="gateway" />
  <button type="button" data-part="clear" aria-label="清除">
    <svg data-icon width="10" height="10" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  </button>
</div>
```

只有图标时可以用 `<label>` 做外壳，点击图标也会聚焦输入框；里面有小按钮时用 `<div>`。

## 密码

`<button data-part="reveal">` 切换显示 / 隐藏，里面依次放「睁眼」「闭眼」两个图标，运行时用 `aria-pressed` 决定显示哪一个。密码框里的文字是等宽字体。

```html preview
<div class="bd-input">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
  <input type="password" aria-label="访问密钥" autocomplete="off" value="sk-blora-7f3a9c21" />
  <button type="button" data-part="reveal" aria-label="显示访问密钥">
    <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
      />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"
      />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path
        d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"
      />
      <path d="m2 2 20 20" />
    </svg>
  </button>
</div>
```

## 只读和复制

只能看、不能改的值写 `<div class="bd-input" data-readonly>`，值放 `<code>`（或 `<data>`、`<span>`），太长时省略；`<button data-part="copy">` 复制它。凹槽底加次要墨色，不做成禁用的灰色。

```html preview
<div class="bd-input" data-readonly>
  <code>https://api.blora.dev/v3/hooks/deploy</code>
  <button type="button" data-part="copy" aria-label="复制 Webhook 地址">
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  </button>
</div>
```

## 掩码的密钥

密钥、令牌这类值默认遮住：写只读的密码框 `<input type="password" readonly>`，后面一颗显示按钮、一颗复制按钮。复制拿到的是完整的值，不用先显示出来。几把密钥放在一起时，每把一个 [bd-field](components/field.md)，标签写用途和创建时间。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <span data-part="label">生产环境 · 创建于 11 月 2 日</span>
    <div class="bd-input">
      <input type="password" readonly aria-label="生产环境密钥" value="sk_live_7f3a9c21e04b" />
      <button type="button" data-part="reveal" aria-label="显示生产环境密钥">
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
          />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"
          />
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path
            d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"
          />
          <path d="m2 2 20 20" />
        </svg>
      </button>
      <button type="button" data-part="copy" aria-label="复制生产环境密钥">
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
    </div>
  </div>
  <div class="bd-field">
    <span data-part="label">测试环境 · 创建于 10 月 18 日</span>
    <div class="bd-input">
      <input type="password" readonly aria-label="测试环境密钥" value="sk_test_42b8d0e9a1c7" />
      <button type="button" data-part="reveal" aria-label="显示测试环境密钥">
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
          />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"
          />
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path
            d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"
          />
          <path d="m2 2 20 20" />
        </svg>
      </button>
      <button type="button" data-part="copy" aria-label="复制测试环境密钥">
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
    </div>
  </div>
</div>
```

## 禁用

暂时不能填的字段，在 `<input>` 上写 `disabled`（外壳写法的输入框写在里面的 `<input>` 上）：整个输入框淡到 50%，不能聚焦和点击，和禁用的开关、勾选框一样。能看、要复制的值用上面的只读写法，不要用禁用代替；说明为什么不能填，写在 [bd-field](components/field.md) 的提示里。

```html preview
<input class="bd-input" aria-label="自定义域名" placeholder="升级到团队版后可用" disabled />
<label class="bd-input">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
  <input aria-label="搜索日志" placeholder="日志服务维护中" disabled />
</label>
```

## 大号搜索框

帮助中心这类页面主搜索用 `data-size="lg"`：46 高，右侧可以嵌一颗按钮。只有它可以宽过 360。

```html preview
<div>
  <form class="bd-input" data-size="lg" role="search">
    <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input name="q" aria-label="搜索帮助文档" placeholder="搜索文档、API 和常见问题" />
    <button type="submit" class="bd-button" data-variant="primary">搜索</button>
  </form>
</div>
```

## 写法

| 写在哪                | 写法                                                                                               |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `<input>`             | `class="bd-input"`                                                                                 |
| 外壳                  | `<label class="bd-input">` / `<div class="bd-input">`，里面是 `<svg data-icon>`、`<input>`、小按钮 |
| 清除                  | `<button type="button" data-part="clear" aria-label="清除">`，输入框为空时隐藏                     |
| 显示密码              | `<button type="button" data-part="reveal">`，里面放「睁眼」「闭眼」两个图标                        |
| 复制                  | `<button type="button" data-part="copy">`，复制输入框的值或只读值                                  |
| `data-readonly`       | 只读外壳：值写在 `<code>`、`<data>` 或 `<span>` 里；也可以直接写 `<input readonly>`                |
| `disabled`            | 写在 `<input>` 上：整个输入框淡到 50%，不能聚焦                                                    |
| `aria-invalid="true"` | 写在 `<input>` 上：校验失败，蔷薇浅底；错误文字见 [bd-field](components/field.md)                  |
| `data-size`           | `lg`：46 高的主搜索框，里面可以放一颗 `bd-button`                                                  |
| `data-part="search"`  | 顶栏里的全局搜索框，见 [bd-topbar](components/topbar.md)                                           |

输入框单个宽度不超过约 360（大号搜索除外）；在 [bd-form](components/form.md) 里由字段网格决定宽度。前后缀拼接用 [bd-input-group](components/input-group.md)，多行文本用 [bd-textarea](components/textarea.md)。

## 运行时

- `clear`：清空输入框，发出原生的 `input` 事件，焦点回到输入框。它靠 `:placeholder-shown` 决定显示与否，没写 `placeholder` 时运行时补一个空格。
- `reveal`：在 `type="password"` 和 `type="text"` 之间切换，同时更新按钮的 `aria-pressed`。
- `copy`：把输入框的值（只读外壳里是 `<code>` / `<data>` / `<span>` 的文字）写进剪贴板，成功后外壳上发出 `bd-copy`，`detail.text` 是复制的文字。没有剪贴板权限时什么都不发。

```html preview
<div class="bd-input" data-readonly data-demo="token-copy">
  <code>bd_live_4f9a2c7e81d3</code>
  <button type="button" data-part="copy" aria-label="复制部署令牌">
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  </button>
</div>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';
  document.querySelector('[data-demo="token-copy"]').addEventListener('bd-copy', () => {
    toast('部署令牌已复制');
  });
</script>
```

## 对照

```html do
<div class="bd-input">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
  <input aria-label="搜索实例" placeholder="搜索实例" />
  <button type="button" data-part="clear" aria-label="清除">
    <svg data-icon width="10" height="10" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  </button>
</div>
<input class="bd-input" inputmode="numeric" aria-label="端口" value="8080" />
```

```html dont
<input type="search" class="bd-input" placeholder="搜索实例" />
<input type="number" class="bd-input" value="8080" />
<input class="bd-input" value="ws-blora-labs-7f3a" disabled title="不可修改" />
```

`type="search"` 的清除按钮、`type="number"` 的上下箭头都是浏览器的外观：清除用 `data-part="clear"`，数字用 `inputmode="numeric"`，要加减时用 [bd-stepper](components/stepper.md)。不能修改、要能复制的值写 `data-readonly`，不要用禁用和 `title`。

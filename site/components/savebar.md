---
title: 保存条
design: 浮层与反馈
summary: 设置有改动时从主区底部正中浮出的胶囊，一句未保存的说明加「放弃 / 保存」。用 hidden 切换。
---

## 有改动时浮出

保存条写在 `bd-page` 里，平时带 `hidden`。表单内容变化时去掉 `hidden`，它从主区底部正中升起；保存或放弃后再加回 `hidden`，它下沉收起。改一下下面的实例名称试试。

```html preview
<div class="bd-field" data-demo-savebar-field>
  <span data-part="label">实例名称</span>
  <input class="bd-input" value="checkout-service" aria-label="实例名称" />
  <p data-part="hint">只能包含小写字母、数字和连字符，部署地址会跟着改变。</p>
</div>
<div class="bd-savebar" data-demo-savebar hidden>
  <span data-part="text">有 1 项未保存的更改</span>
  <div data-part="actions">
    <button
      type="button"
      class="bd-button"
      data-variant="ghost"
      data-size="sm"
      data-demo-savebar-discard
    >
      放弃
    </button>
    <button
      type="button"
      class="bd-button"
      data-variant="primary"
      data-size="sm"
      data-demo-savebar-save
    >
      保存更改
    </button>
  </div>
</div>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  const input = document.querySelector('[data-demo-savebar-field] input');
  const bar = document.querySelector('[data-demo-savebar]');
  let saved = input.value;
  const refresh = () => (bar.hidden = input.value === saved);
  input.addEventListener('input', refresh);
  bar.querySelector('[data-demo-savebar-discard]').addEventListener('click', () => {
    input.value = saved;
    refresh();
  });
  bar.querySelector('[data-demo-savebar-save]').addEventListener('click', () => {
    saved = input.value;
    refresh();
    toast('设置已保存');
  });
</script>
```

## 未保存的项数

`data-part="text"` 前面自带一个雾粉圆点，文字写清改了几项。改动被撤回到原值时，项数随之减少，减到 0 就加回 `hidden`，不要留一个「有 0 项未保存的更改」的保存条。

```js
const fields = [...form.querySelectorAll('input')];
const initial = new Map(fields.map((f) => [f, f.value]));

form.addEventListener('input', () => {
  const changed = fields.filter((f) => f.value !== initial.get(f)).length;
  savebar.querySelector('[data-part="text"]').textContent = `有 ${changed} 项未保存的更改`;
  savebar.hidden = changed === 0;
});
```

## 写法

| 写在哪                      | 写法                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------ |
| 保存条                      | `<div class="bd-savebar" hidden>`，放在 `bd-page` 里（页面末尾）                     |
| `<span data-part="text">`   | 「有 2 项未保存的更改」，前面的圆点由 CSS 画                                         |
| `<div data-part="actions">` | 小号按钮：`data-variant="ghost"` 的「放弃」+ `data-variant="primary"` 的「保存更改」 |
| 显示 / 隐藏                 | 切换 `hidden`；出现和收起的过渡由 CSS 负责                                           |

桌面端固定在主区（扣掉 [bd-rail](components/rail.md) 的宽度，侧栏收起时跟着移动）底部正中；≤900 左右各留 12px、两端对齐。它是一个浮层，不占版面，所以页面底部不需要为它留空。

## 运行时

保存条没有自己的运行时：显示、隐藏和保存逻辑由页面决定，框架只负责外观和过渡。保存成功后用 [toast()](components/toast.md) 告知结果。

## 对照

```html do
<main class="bd-page">
  <form class="bd-form">…</form>
  <div class="bd-savebar" hidden>
    <span data-part="text">有 2 项未保存的更改</span>
    <div data-part="actions">
      <button type="button" class="bd-button" data-variant="ghost" data-size="sm">放弃</button>
      <button type="button" class="bd-button" data-variant="primary" data-size="sm">
        保存更改
      </button>
    </div>
  </div>
</main>
```

```html dont
<div class="bd-savebar" style="display: none">
  <span>有未保存的更改</span>
  <button class="bd-button">保存</button>
</div>
<div class="bd-savebar is-visible">…</div>
```

用 `hidden` 切换，不要写 `style="display: none"` 或 `.is-visible` 这类状态类名——那样过渡动画不会播放；按钮放进 `data-part="actions"`，「放弃」和「保存」都要有。

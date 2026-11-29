---
title: 抽屉
design: 浮层与反馈
summary: 从窗口右侧滑入的面板，四周留 14px。用于查看详情、编辑一组设置，看完就回到原来的页面。
---

## 查看详情

抽屉写 `<dialog class="bd-drawer">`，结构和 [bd-modal](components/modal.md) 一样：`<header>`（标题 + `data-part="close"`）、内容、`<footer>`。它贴着窗口右侧、上下撑满（四周留 14px），`<header>` 在顶部、`<footer>` 在底部，`<footer>` 里的按钮占满宽度。任何元素写 `data-bd-open="抽屉 id"` 点击打开。

```html preview
<button type="button" class="bd-button" data-bd-open="drawer-demo-instance">
  查看 checkout-service
</button>
<dialog class="bd-drawer" id="drawer-demo-instance" aria-labelledby="drawer-demo-instance-title">
  <header>
    <h2 id="drawer-demo-instance-title">checkout-service</h2>
    <button type="button" data-part="close" aria-label="关闭">
      <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </header>
  <dl class="bd-spec" data-density="compact">
    <div>
      <dt>状态</dt>
      <dd><span class="bd-pill" data-tone="sand" data-dot>运行中</span></dd>
    </div>
    <div>
      <dt>区域</dt>
      <dd>亚太 · 香港</dd>
    </div>
    <div>
      <dt>规格</dt>
      <dd>均衡 4 vCPU / 8 GB</dd>
    </div>
    <div>
      <dt>上次部署</dt>
      <dd>12 分钟前 · a3f9c21</dd>
    </div>
    <div>
      <dt>自动快照</dt>
      <dd>每 6 小时增量归档</dd>
    </div>
  </dl>
  <footer>
    <button type="button" class="bd-button" data-variant="primary" data-part="close">完成</button>
  </footer>
</dialog>
```

抽屉靠 `id` 和触发元素配对；真实页面里每个抽屉一个 `id`，同一页上不能重复。

## 编辑一组设置

内容可以是一组字段。底部按钮保存后用代码关闭，并用 [toast()](components/toast.md) 告知结果；取消直接写 `data-part="close"`。

```html preview
<button type="button" class="bd-button" data-bd-open="drawer-demo-alerts">告警通知</button>
<dialog class="bd-drawer" id="drawer-demo-alerts" aria-labelledby="drawer-demo-alerts-title">
  <header>
    <h2 id="drawer-demo-alerts-title">告警通知</h2>
    <button type="button" data-part="close" aria-label="关闭">
      <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </header>
  <div class="bd-form">
    <div class="bd-field" data-span="full">
      <label data-part="label" for="drawer-demo-alerts-email">通知邮箱</label>
      <input class="bd-input" id="drawer-demo-alerts-email" value="ops@blora.cloud" />
    </div>
    <div class="bd-field" data-span="full">
      <label data-part="label" for="drawer-demo-alerts-webhook">Webhook 地址</label>
      <input
        class="bd-input"
        id="drawer-demo-alerts-webhook"
        value="https://hooks.blora.cloud/ops"
      />
      <p data-part="hint">健康检查连续失败 3 次时发送。</p>
    </div>
  </div>
  <footer>
    <button type="button" class="bd-button" data-variant="primary" data-drawer-demo-save>
      保存通知设置
    </button>
  </footer>
</dialog>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  const drawer = document.querySelector('#drawer-demo-alerts');
  drawer.querySelector('[data-drawer-demo-save]').addEventListener('click', () => {
    drawer.close();
    toast('通知设置已保存');
  });
</script>
```

## 写法

| 写在哪      | 写法                                                                                 |
| ----------- | ------------------------------------------------------------------------------------ |
| 抽屉        | `<dialog class="bd-drawer" id="…" aria-labelledby="标题 id">`，宽 360                |
| `<header>`  | `<h2 id="…">` 标题 + 关闭按钮 `<button data-part="close" aria-label="关闭">`         |
| 内容        | [bd-spec](components/spec.md)、[bd-form](components/form.md)、托盘……                 |
| `<footer>`  | 一颗按钮，占满宽度                                                                   |
| 打开 / 关闭 | 和弹窗相同：`data-bd-open`、`showModal()`；`data-part="close"`、遮罩、Esc、`close()` |

≤640 时抽屉四周只留 8px，几乎占满屏幕。需要用户停下来做决定的用 [bd-modal](components/modal.md)，不是抽屉。

## 运行时

和 [bd-modal](components/modal.md) 完全一样：原生 `showModal()` 负责顶层、焦点约束和 Esc；点遮罩或 `data-part="close"` 关闭；关闭时发出原生的 `close` 事件。打开时从右侧整体滑入（0.32 秒），关闭时滑出，遮罩同时淡入淡出。

```js
const drawer = document.getElementById('instanceDrawer');
document.querySelector('.bd-table').addEventListener('click', (e) => {
  const link = e.target.closest('a[data-part="go"]');
  if (!link) return;
  e.preventDefault();
  drawer.querySelector('h2').textContent = link.dataset.name;
  drawer.showModal();
});
```

## 对照

```html do
<dialog class="bd-drawer" id="instanceDrawer" aria-labelledby="instanceTitle">
  <header>
    <h2 id="instanceTitle">checkout-service</h2>
    <button type="button" data-part="close" aria-label="关闭">…</button>
  </header>
  <dl class="bd-spec">…</dl>
  <footer>
    <button type="button" class="bd-button" data-variant="primary" data-part="close">完成</button>
  </footer>
</dialog>
```

```html dont
<aside class="bd-drawer" style="right: 0; width: 360px" hidden>
  <h2>checkout-service</h2>
  <span class="close" onclick="this.parentElement.hidden = true">×</span>
</aside>
```

抽屉必须写在 `<dialog>` 上，标题放在 `<header>` 里；关闭按钮是写了 `aria-label` 的 `<button data-part="close">`，不是一个能点的 `<span>`。

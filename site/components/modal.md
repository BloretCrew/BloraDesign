---
title: 弹窗
design: 浮层与反馈
summary: 写在原生 `<dialog>` 上的居中弹窗：标题、内容、右对齐的操作。用于新建、确认这类需要停下来处理的事。
---

## 打开弹窗

弹窗写 `<dialog class="bd-modal">`，里面是 `<header>`（标题 + 关闭按钮 `data-part="close"`）、内容和 `<footer>`。任何元素写 `data-bd-open="弹窗 id"`，点击就打开；点遮罩、按 Esc 或点任何 `data-part="close"` 的元素关闭。

```html preview
<button type="button" class="bd-button" data-variant="primary" data-bd-open="modal-demo-create">
  新建实例
</button>
<dialog class="bd-modal" id="modal-demo-create" aria-labelledby="modal-demo-create-title">
  <header>
    <h2 id="modal-demo-create-title">新建实例</h2>
    <button type="button" data-part="close" aria-label="关闭">
      <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </header>
  <div class="bd-field">
    <label data-part="label" for="modal-demo-create-name">名称</label>
    <input class="bd-input" id="modal-demo-create-name" placeholder="例如 checkout-service" />
    <p data-part="hint">只能包含小写字母、数字和连字符。</p>
  </div>
  <div class="bd-field">
    <span data-part="label">规格</span>
    <div class="bd-segmented" role="radiogroup" aria-label="规格" data-tone="sand">
      <button type="button" role="radio" aria-checked="false">轻量 2G</button>
      <button type="button" role="radio" aria-checked="true">均衡 4G</button>
      <button type="button" role="radio" aria-checked="false">高频 8G</button>
    </div>
  </div>
  <footer>
    <button type="button" class="bd-button" data-part="close">取消</button>
    <button type="button" class="bd-button" data-variant="primary" data-modal-demo-create>
      创建
    </button>
  </footer>
</dialog>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  const dialog = document.querySelector('#modal-demo-create');
  dialog.querySelector('[data-modal-demo-create]').addEventListener('click', () => {
    const name = dialog.querySelector('input').value.trim() || 'checkout-service';
    dialog.close();
    toast(`实例 ${name} 创建中，约 40 秒后就绪`);
  });
</script>
```

触发元素靠 `id` 找到弹窗，所以弹窗必须有 `id`，标题也要有 `id` 给 `aria-labelledby` 用。真实页面里一个弹窗配一个 `id`（`createModal`）；同一页上有多个弹窗时 `id` 不能重复。

## 副标题和表单

标题下面要再说一句（发给谁、影响什么）时，把 `<h2>` 和一行 `<p>` 包进 `<div>`，关闭按钮留在右边。内容是一张表单时写 `<form class="bd-form" method="dialog" novalidate>`，提交按钮放在 `<footer>` 里、用 `form` 属性指向它：按 Enter 或点提交都会提交表单并关闭弹窗。

要在校验不通过时**留住弹窗**，在表单的 `submit` 事件里检查，不通过就 `event.preventDefault()`（弹窗不关），把错误写进字段的 `<p data-part="error">`、控件写 `aria-invalid="true"`（见 [bd-field](components/field.md)），再把焦点放回第一个出错的控件。`novalidate` 不能省，否则浏览器会先弹出原生的校验气泡。下面的例子不填邮箱直接点「发送邀请」试试。

```html preview
<button type="button" class="bd-button" data-bd-open="modal-demo-invite">邀请成员</button>
<dialog class="bd-modal" id="modal-demo-invite" aria-labelledby="modal-demo-invite-title">
  <header>
    <div>
      <h2 id="modal-demo-invite-title">邀请成员</h2>
      <p>加入 Blora Labs 工作区，邀请链接 7 天内有效</p>
    </div>
    <button type="button" data-part="close" aria-label="关闭">
      <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </header>
  <form class="bd-form" id="modal-demo-invite-form" method="dialog" novalidate>
    <div class="bd-field" data-span="full">
      <label data-part="label" for="modal-demo-invite-email">邮箱</label>
      <input
        class="bd-input"
        id="modal-demo-invite-email"
        type="email"
        placeholder="name@company.com"
        required
        aria-describedby="modal-demo-invite-email-error"
      />
      <p data-part="error" id="modal-demo-invite-email-error" hidden>请填写正确的邮箱</p>
    </div>
    <div class="bd-field" data-span="full">
      <span data-part="label">角色</span>
      <div class="bd-segmented" role="radiogroup" aria-label="角色">
        <button type="button" role="radio" aria-checked="false">管理员</button>
        <button type="button" role="radio" aria-checked="true">成员</button>
        <button type="button" role="radio" aria-checked="false">只读</button>
      </div>
    </div>
  </form>
  <footer>
    <button type="button" class="bd-button" data-part="close">取消</button>
    <button type="submit" class="bd-button" data-variant="primary" form="modal-demo-invite-form">
      发送邀请
    </button>
  </footer>
</dialog>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';
  const form = document.querySelector('#modal-demo-invite-form');
  const email = form.querySelector('#modal-demo-invite-email');
  const error = form.querySelector('#modal-demo-invite-email-error');
  const show = (message) => {
    error.textContent = message ?? '';
    error.hidden = !message;
    email.setAttribute('aria-invalid', String(!!message));
  };
  form.addEventListener('submit', (event) => {
    if (!email.checkValidity()) {
      event.preventDefault(); // 不通过：弹窗留着
      show(email.value ? '邮箱格式不对' : '请填写邮箱');
      email.focus();
      return;
    }
    toast(`已向 ${email.value} 发送邀请`);
    form.reset();
  });
  email.addEventListener('input', () => show());
</script>
```

## 只有一段说明

确认类弹窗只放一段 `<p>` 说明和两颗按钮。危险操作的确认按钮用 `data-variant="rose"`，标题写成问题，说明写清后果。

```html preview
<button type="button" class="bd-button" data-variant="rose" data-bd-open="modal-demo-leave">
  离开团队
</button>
<dialog class="bd-modal" id="modal-demo-leave" aria-labelledby="modal-demo-leave-title">
  <header>
    <h2 id="modal-demo-leave-title">离开 Bloret Cloud 团队？</h2>
    <button type="button" data-part="close" aria-label="关闭">
      <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </header>
  <p>你将失去这个团队里 24 个实例和账单的访问权限，需要管理员重新邀请才能回来。</p>
  <footer>
    <button type="button" class="bd-button" data-part="close">取消</button>
    <button type="button" class="bd-button" data-variant="rose" data-part="close">离开团队</button>
  </footer>
</dialog>
```

## 用代码确认

只需要「确认 / 取消」时不用手写弹窗：从 `'@bloret-crew/blora-design'` 导入 `confirm()`，它生成一个同样外观的弹窗，返回 `Promise<boolean>`，关闭后自动移除。

```html preview
<button type="button" class="bd-button" data-variant="rose" data-modal-demo-confirm>
  删除工作区
</button>
<script type="module">
  import { confirm, toast } from '@bloret-crew/blora-design';

  document.querySelector('[data-modal-demo-confirm]').addEventListener('click', async () => {
    const ok = await confirm({
      title: '删除工作区？',
      description: '实例、快照和成员会被永久移除。',
      confirmText: '删除',
      tone: 'rose',
    });
    toast(ok ? '工作区已删除' : '已取消，什么都没有改动', ok ? { tone: 'rose' } : {});
  });
</script>
```

## 写法

| 写在哪     | 写法                                                                                                                                                      |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 弹窗       | `<dialog class="bd-modal" id="…" aria-labelledby="标题 id">`，最宽 440                                                                                    |
| `<header>` | `<h2 id="…">` 标题 + 关闭按钮 `<button data-part="close" aria-label="关闭">`；带副标题时 `<div><h2>…</h2><p>…</p></div>`                                  |
| 表单       | `<form class="bd-form" method="dialog" novalidate id="…">`，提交按钮在 `<footer>` 里写 `form="…"`；校验不通过时在 `submit` 里 `preventDefault()` 留住弹窗 |
| 内容       | `bd-field`、`<p>` 说明、[bd-segmented](components/segmented.md)、`bd-select`……，间距 14                                                                   |
| `<footer>` | 操作，右对齐：次要按钮在前，一个 `primary`（或 `rose`）在后                                                                                               |
| 打开       | 任何元素写 `data-bd-open="弹窗 id"`；或者 `dialog.showModal()`                                                                                            |
| 关闭       | 任何 `data-part="close"` 的元素、点遮罩、Esc；或者 `dialog.close()`                                                                                       |

弹窗不要叠弹窗。内容很长、需要边看页面边改的设置用 [bd-drawer](components/drawer.md)；一句确认就够的用 `confirm()` 或 [bd-popconfirm](components/popconfirm.md)。

## 运行时

- 打开用原生 `showModal()`：弹窗在顶层，页面其余部分不可操作，焦点被约束在弹窗里，Esc 关闭，关闭后焦点回到打开它的元素；
- 遮罩是浅墨色 + 3px 模糊；打开时从下方 10px、0.97 倍升起，关闭时反向；
- 点遮罩（弹窗矩形以外）关闭；点弹窗里任何 `data-part="close"` 的元素关闭；
- 开关状态就是 `<dialog>` 的 `open` 属性；关闭时 `<dialog>` 发出原生的 `close` 事件，Esc 关闭前还会先发 `cancel`。

`confirm(options)` 的参数：

| 参数          | 说明                                                       |
| ------------- | ---------------------------------------------------------- |
| `title`       | 标题，必填                                                 |
| `description` | 一行说明                                                   |
| `confirmText` | 确认按钮文字，默认「确认」                                 |
| `cancelText`  | 取消按钮文字，默认「取消」                                 |
| `tone`        | `'primary'`（默认）或 `'rose'`：危险操作，确认按钮是蔷薇色 |

点确认返回 `true`；点取消、Esc、点遮罩都返回 `false`。打开时焦点在确认按钮上。

```js
const dialog = document.getElementById('createModal');
dialog.addEventListener('close', () => {
  dialog.querySelector('input').value = '';
});
dialog.showModal();
```

## 对照

```html do
<button type="button" class="bd-button" data-bd-open="createModal">新建实例</button>
<dialog class="bd-modal" id="createModal" aria-labelledby="createTitle">
  <header>
    <h2 id="createTitle">新建实例</h2>
    <button type="button" data-part="close" aria-label="关闭">…</button>
  </header>
  …
  <footer>
    <button type="button" class="bd-button" data-part="close">取消</button>
    <button type="button" class="bd-button" data-variant="primary">创建</button>
  </footer>
</dialog>
```

```html dont
<div class="bd-modal" style="display: none; position: fixed; background: rgba(0, 0, 0, 0.5)">
  <div class="modal-content">…</div>
</div>
<button class="bd-button" onclick="document.querySelector('.bd-modal').style.display = 'block'">
  新建实例
</button>
```

弹窗必须写在 `<dialog>` 上：用 `<div>` 自己拼的遮罩没有焦点约束、Esc 和顶层显示，还写死了颜色。打开用 `data-bd-open` 或 `showModal()`。

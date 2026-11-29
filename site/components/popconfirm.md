---
title: 原位确认
design: 浮层与反馈
summary: 在按钮旁边弹出的小确认框：一句标题、一行后果、取消 / 确认。适合影响范围小、可以就地确认的操作。
---

## 就地确认

`bd-popconfirm` 里是触发按钮和 `<div data-part="panel" popover>`；面板里依次放 `data-part="title"`、`"desc"`、`"actions"`。点 `data-part="confirm"` 在 `bd-popconfirm` 上发出 `bd-confirm` 并关闭，点 `data-part="cancel"` 直接关闭。

```html preview
<div class="bd-popconfirm" data-popconfirm-demo="revoke">
  <button type="button" class="bd-button" data-part="trigger">撤销邀请</button>
  <div data-part="panel" popover>
    <p data-part="title">撤销给 lin@blora.cloud 的邀请？</p>
    <p data-part="desc">邀请链接会立即失效，之后可以重新发送。</p>
    <div data-part="actions">
      <button type="button" class="bd-button" data-size="sm" data-part="cancel">取消</button>
      <button
        type="button"
        class="bd-button"
        data-variant="primary"
        data-size="sm"
        data-part="confirm"
      >
        撤销
      </button>
    </div>
  </div>
</div>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  document.querySelector('[data-popconfirm-demo="revoke"]').addEventListener('bd-confirm', () => {
    toast('已撤销邀请');
  });
</script>
```

## 危险操作

删除、销毁这类操作，触发按钮和确认按钮都用 `data-variant="rose"`，说明里写清后果和能否恢复。按钮靠右时在 `bd-popconfirm` 上写 `data-align="end"`，面板和按钮右对齐。放在 [bd-item](components/item.md) 里时直接写在最后，不要加 `data-part="end"`——面板会继承那一栏的等宽小字。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span data-part="icon" data-tone="rose">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" />
      </svg>
    </span>
    <div>
      <strong>web-edge-03</strong>
      <small>健康检查连续失败 3 次 · ap-sg-02</small>
    </div>
    <div class="bd-popconfirm" data-align="end" data-popconfirm-demo="destroy">
      <button
        type="button"
        class="bd-button"
        data-variant="rose"
        data-size="sm"
        data-part="trigger"
      >
        销毁节点
      </button>
      <div data-part="panel" popover>
        <p data-part="title">确认销毁 web-edge-03？</p>
        <p data-part="desc">关联快照会保留 72 小时，期间可以随时回滚恢复。</p>
        <div data-part="actions">
          <button type="button" class="bd-button" data-size="sm" data-part="cancel">取消</button>
          <button
            type="button"
            class="bd-button"
            data-variant="rose"
            data-size="sm"
            data-part="confirm"
          >
            确认销毁
          </button>
        </div>
      </div>
    </div>
  </li>
</ul>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  document.querySelector('[data-popconfirm-demo="destroy"]').addEventListener('bd-confirm', () => {
    toast('web-edge-03 已销毁，快照保留到 12 月 2 日', { tone: 'rose' });
  });
</script>
```

## 写法

| 写在哪                      | 写法                                                                    |
| --------------------------- | ----------------------------------------------------------------------- |
| 外壳                        | `<div class="bd-popconfirm">`；`data-align="end"` 面板右对齐            |
| 触发按钮                    | `bd-button` + `data-part="trigger"`（不写时取外壳里第一个 `<button>`）  |
| 面板                        | `<div data-part="panel" popover>`，248 宽                               |
| `<p data-part="title">`     | 一句问题：「确认销毁 web-edge-03？」                                    |
| `<p data-part="desc">`      | 一行后果：会发生什么、能否恢复                                          |
| `<div data-part="actions">` | 小号按钮，右对齐：`data-part="cancel"` 在前，`data-part="confirm"` 在后 |

影响范围大、需要输入（比如输入名称确认删除）或要在代码里等待结果时，用 `confirm()` 或 [bd-modal](components/modal.md)。

## 运行时

- 面板用原生 `popover`：点外部、按 Esc 或点 `data-part="cancel"` 关闭，什么也不发生；
- 点 `data-part="confirm"`：在 `bd-popconfirm` 上发出 `bd-confirm`（冒泡），然后关闭面板；
- 面板放在按钮下方，放不下时翻到上方；≤640 宽度不超过窗口减 40；
- 运行时给面板生成 `id`，在按钮上写好 `popovertarget`、`aria-controls`、`aria-expanded`，不需要手写 `id`。

需要在代码里等用户回答时，用从 `'@bloret-crew/blora-design'` 导入的 `confirm()`，它返回 `Promise<boolean>`：

```js
import { confirm, toast } from '@bloret-crew/blora-design';

const ok = await confirm({
  title: '删除工作区？',
  description: '实例、快照和成员会被永久移除。',
  confirmText: '删除',
  tone: 'rose',
});
if (ok) toast('工作区已删除');
```

## 对照

```html do
<div class="bd-popconfirm" data-align="end">
  <button type="button" class="bd-button" data-variant="rose" data-part="trigger">删除快照</button>
  <div data-part="panel" popover>
    <p data-part="title">删除 snap-0412？</p>
    <p data-part="desc">删除后无法恢复。</p>
    <div data-part="actions">
      <button type="button" class="bd-button" data-size="sm" data-part="cancel">取消</button>
      <button
        type="button"
        class="bd-button"
        data-variant="rose"
        data-size="sm"
        data-part="confirm"
      >
        删除
      </button>
    </div>
  </div>
</div>
```

```html dont
<button class="bd-button" data-variant="rose" onclick="if (confirm('确定删除吗？')) remove()">
  删除快照
</button>
```

不要用浏览器的 `confirm()`：它会弹出系统对话框，样式和文案都不受控制。就地确认用 `bd-popconfirm`，代码里等结果用 Blora 的 `confirm()`。

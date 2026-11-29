---
title: 命令面板
design: 浮层与反馈
summary: 从窗口上方落下的搜索框加命令列表：输入过滤、上下键选择、回车执行。用快捷键在任何地方打开。
---

## 打开命令面板

命令面板写 `<dialog class="bd-command">`，里面是一个 [bd-input](components/input.md) 搜索框、`role="listbox"` 的命令列表和一行无结果提示 `<p data-part="empty">`。写 `data-shortcut="mod+k"` 后，在页面任何地方按 ⌘K（Windows 上 Ctrl K）开关面板；按钮写 `data-bd-open="面板 id"` 点击打开。

```html preview
<button type="button" class="bd-button" data-bd-open="command-demo-console">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
  <span>搜索或跳转</span>
  <kbd class="bd-kbd">⌘K</kbd>
</button>
<dialog class="bd-command" id="command-demo-console" data-shortcut="mod+k" aria-label="命令面板">
  <div class="bd-input">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input placeholder="输入命令或页面名称" aria-label="搜索命令" />
  </div>
  <div role="listbox" aria-label="命令">
    <div role="option" data-value="new-instance">新建实例 <kbd class="bd-kbd">↵</kbd></div>
    <div role="option" data-value="instances">跳转到实例列表 <kbd class="bd-kbd">↵</kbd></div>
    <div role="option" data-value="billing">打开账单与套餐 <kbd class="bd-kbd">↵</kbd></div>
    <div role="option" data-value="invite">邀请成员 <kbd class="bd-kbd">↵</kbd></div>
    <div role="option" data-value="theme">切换浅色 / 深色模式 <kbd class="bd-kbd">↵</kbd></div>
  </div>
  <p data-part="empty">没有匹配的命令</p>
</dialog>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  document.querySelector('#command-demo-console').addEventListener('bd-select', (e) => {
    toast(`执行：${e.detail.item.firstChild.textContent.trim()}`);
  });
</script>
```

面板靠 `id` 和打开它的按钮配对。一个页面通常只有一个命令面板，`data-shortcut` 也只写在这一个上——两个面板注册同一个快捷键会同时开关。

## 从代码打开

`openCommand(id?)` 打开指定的命令面板，不传 `id` 时打开页面上第一个 `bd-command`。适合从别的入口（顶栏搜索框获得焦点、空状态里的「快速跳转」）打开它。

```html preview
<button type="button" class="bd-button" data-variant="ghost" data-command-demo-open>
  快速跳转到项目
</button>
<dialog class="bd-command" id="command-demo-projects" aria-label="跳转到项目">
  <div class="bd-input">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input placeholder="项目名称" aria-label="搜索项目" />
  </div>
  <div role="listbox" aria-label="项目">
    <div role="option" data-value="checkout">checkout-service</div>
    <div role="option" data-value="gateway">api-gateway</div>
    <div role="option" data-value="reports">report-worker</div>
    <div role="option" data-value="media">media-transcoder-batch-worker</div>
  </div>
  <p data-part="empty">没有叫这个名字的项目</p>
</dialog>
<script type="module">
  import { openCommand, toast } from '@bloret-crew/blora-design';

  document.querySelector('[data-command-demo-open]').addEventListener('click', () => {
    openCommand('command-demo-projects');
  });
  document.querySelector('#command-demo-projects').addEventListener('bd-select', (e) => {
    toast(`已切换到 ${e.detail.item.textContent.trim()}`);
  });
</script>
```

## 写法

| 写在哪                  | 写法                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------- |
| 面板                    | `<dialog class="bd-command" id="…" aria-label="命令面板">`，最宽 480，离顶部 14vh            |
| `data-shortcut`         | `mod+<键>`：⌘ / Ctrl 加这个键开关面板，例如 `mod+k`                                          |
| 搜索框                  | `<div class="bd-input">` 里放搜索图标和 `<input aria-label="…">`                             |
| 列表                    | `<div role="listbox" aria-label="…">`，最高 320，超出滚动                                    |
| 命令                    | `<div role="option">`；`data-value` 是发给 `bd-select` 的值；末尾可放 `<kbd class="bd-kbd">` |
| `<p data-part="empty">` | 没有匹配时显示的一句话                                                                       |
| 打开                    | `data-bd-open="面板 id"`、快捷键、`openCommand(id)`、`dialog.showModal()`                    |

命令末尾的 `bd-kbd` 只在选中或悬停时出现。命令按文字过滤，所以命令文字要写清做什么（「跳转到实例列表」），不要只写名词。

## 运行时

- 打开时清空搜索框并聚焦，显示全部命令，第一条选中（`aria-selected="true"`）；
- 输入时按文字（不区分大小写）过滤，不匹配的命令加 `hidden`，第一条可见的命令选中；全部不匹配时显示 `data-part="empty"`；
- ↑ ↓ 在可见命令之间循环选择，选中的命令滚动到可见处；回车相当于点击选中的命令；
- 点命令：在 `<dialog>` 上发出 `bd-select`（`e.detail.item` 是命令元素，`e.detail.value` 是 `data-value`，没写时是文字），然后关闭；
- 和 [bd-modal](components/modal.md) 一样：点遮罩、Esc 关闭，关闭时发出原生的 `close` 事件；打开时从上方 10px 落下。

```js
import { openCommand } from '@bloret-crew/blora-design';

document.querySelector('.bd-command').addEventListener('bd-select', (e) => {
  if (e.detail.value === 'instances') location.href = '/instances';
  if (e.detail.value === 'new-instance') document.getElementById('createModal').showModal();
});

searchInput.addEventListener('focus', () => openCommand());
```

## 对照

```html do
<dialog class="bd-command" id="command" data-shortcut="mod+k" aria-label="命令面板">
  <div class="bd-input">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">…</svg>
    <input placeholder="输入命令或页面名称" aria-label="搜索命令" />
  </div>
  <div role="listbox" aria-label="命令">
    <div role="option" data-value="instances">跳转到实例列表</div>
  </div>
  <p data-part="empty">没有匹配的命令</p>
</dialog>
```

```html dont
<dialog class="bd-command">
  <input type="search" class="bd-input" />
  <ul>
    <li class="selected"><a href="/instances">实例</a></li>
  </ul>
</dialog>
```

命令写 `role="option"`，选中状态由运行时写在 `aria-selected` 上，不加 `.selected`；`type="search"` 会带出浏览器的清除按钮；面板要有 `id` 和 `aria-label`，否则打不开也读不出名字。

---
title: 右键菜单
design: 浮层与反馈
summary: 在一块区域里右键（或轻点）时，在指针处弹出的 Blora 菜单。只替换定义了 bd-context 的区域，别处保留浏览器的菜单。
---

## 右键弹出

`bd-context` 是一块区域，里面放它的内容和一个 `<div data-part="panel" popover role="menu">`。在区域里点右键（触屏上长按）时，菜单在指针处弹出，焦点落在第一项上；菜单项的写法和 [bd-menu](components/menu.md) 一样。在下面的部署记录上点右键试试。

```html preview
<div class="bd-context" data-context-demo="deploy">
  <ul class="bd-tray">
    <li class="bd-item">
      <span data-part="icon" data-tone="sand">
        <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <line x1="3" x2="9" y1="12" y2="12" />
          <line x1="15" x2="21" y1="12" y2="12" />
        </svg>
      </span>
      <div>
        <strong>a3f9c21 · 修复优惠券计算</strong>
        <small>checkout-service · 由 林夏 部署</small>
      </div>
      <time data-part="end">12 分钟前</time>
    </li>
  </ul>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem" data-value="logs">查看构建日志</button>
    <button type="button" role="menuitem" data-value="copy">复制提交哈希</button>
    <div data-part="separator" role="separator"></div>
    <button type="button" role="menuitem" data-value="rollback" data-tone="rose">
      回滚到这个版本
    </button>
  </div>
</div>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  document.querySelector('[data-context-demo="deploy"]').addEventListener('bd-select', (e) => {
    const messages = {
      logs: '已打开 a3f9c21 的构建日志',
      copy: '已复制 a3f9c21',
      rollback: '正在回滚到 a3f9c21',
    };
    toast(messages[e.detail.value], e.detail.value === 'rollback' ? { tone: 'rose' } : {});
  });
</script>
```

## 轻点也弹出

写 `data-trigger="click"` 时，在区域里左键轻点也会在指针处弹出菜单，适合触屏为主、或者区域本身没有别的点击行为的地方（画布、文件预览）。

```html preview
<div class="bd-context" data-trigger="click">
  <ul class="bd-tray">
    <li class="bd-item">
      <span data-part="icon" data-tone="blush">
        <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        </svg>
      </span>
      <div>
        <strong>invoice-2026-11.pdf</strong>
        <small>账单 · 248 KB</small>
      </div>
      <span data-part="end">轻点查看操作</span>
    </li>
  </ul>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem">下载 PDF</button>
    <button type="button" role="menuitem">发送到财务邮箱</button>
    <button type="button" role="menuitem">复制分享链接</button>
  </div>
</div>
```

## 写法

| 写在哪 | 写法                                                                                |
| ------ | ----------------------------------------------------------------------------------- |
| 区域   | `<div class="bd-context">`，里面是区域内容；`data-trigger="click"` 时左键轻点也弹出 |
| 面板   | 区域的直接子元素 `<div data-part="panel" popover role="menu">`，196 宽起            |
| 菜单项 | `<button type="button" role="menuitem">`；`data-value`、危险项 `data-tone="rose"`   |
| 分组线 | `<div data-part="separator" role="separator">`                                      |

区域在菜单没打开时显示 `context-menu` 指针。右键菜单不容易被发现，里面的操作在页面上要有另一个入口（行尾的 [bd-menu](components/menu.md)、工具条按钮）；不要把唯一的入口藏进右键菜单。

## 运行时

- 在区域里右键时阻止浏览器菜单，在指针处打开面板；右边或下边放不下时向左、向上翻，离窗口边至少 8px；
- 打开后焦点落在第一项，↑ ↓ 在菜单项之间循环，Home / End 跳到首尾，Esc 或点外部关闭；
- 点菜单项：在 `bd-context` 上发出 `bd-select`（`e.detail.item`、`e.detail.value`），然后关闭；`menuitemradio`、`menuitemcheckbox` 会切换 `aria-checked`；
- 在面板里点右键不会再次弹出。

```js
zone.addEventListener('bd-select', (e) => {
  if (e.detail.value === 'rollback') rollback(e.detail.item.closest('.bd-context').dataset.commit);
});
```

## 对照

```html do
<div class="bd-context">
  <ul class="bd-tray">
    …
  </ul>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem">查看构建日志</button>
  </div>
</div>
```

```html dont
<ul class="bd-tray" oncontextmenu="event.preventDefault(); showMenu(event)">
  …
</ul>
<div class="ctx-menu" style="position: fixed; display: none">…</div>
<body oncontextmenu="return false"></body>
```

不要自己拦截 `contextmenu` 再拼一个菜单，更不要在整页禁用右键：只有写了 `bd-context` 的区域替换浏览器菜单，定位、焦点和关闭都由运行时负责。

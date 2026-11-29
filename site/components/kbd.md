---
title: 快捷键
design: 小块
summary: 19 高的白底小键帽，标出一个操作的快捷键。放在按钮、搜索框、菜单项和命令面板里。
---

## 键帽

`<kbd class="bd-kbd">` 里写字母、符号，或者一个 10px 的图标加字母（⌘ K）。键帽是白底浮起的，放在凹槽底的控件上最清楚。

```html preview
<kbd class="bd-kbd">K</kbd>
<kbd class="bd-kbd">Esc</kbd>
<kbd class="bd-kbd">↵</kbd>
<kbd class="bd-kbd" aria-label="Command K">
  <svg data-icon width="10" height="10" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
  </svg>
  <span>K</span>
</kbd>
<kbd class="bd-kbd">Shift</kbd>
```

## 在按钮和搜索框里

键帽放在按钮文字后面，或者搜索框 [bd-input](components/input.md) 的末尾，提示「按这个键也能做到」。键帽自带 3px 的左边距，不用另外留空。

```html preview
<button type="button" class="bd-button">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
  <span>搜索文档</span>
  <kbd class="bd-kbd" aria-label="Command K">
    <svg data-icon width="10" height="10" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </svg>
    <span>K</span>
  </kbd>
</button>
<label class="bd-input">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
  <input placeholder="搜索实例、设置…" aria-label="搜索" />
  <kbd class="bd-kbd">/</kbd>
</label>
```

## 在菜单里

[bd-menu](components/menu.md) 的菜单项末尾可以放快捷键，平时隐藏，悬停或键盘聚焦到这一项时才出现；[bd-command](components/command.md) 的命令同理。

```html preview
<div class="bd-menu">
  <button type="button" class="bd-button" data-part="trigger">更多操作</button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem">复制实例地址 <kbd class="bd-kbd">C</kbd></button>
    <button type="button" role="menuitem">创建快照 <kbd class="bd-kbd">S</kbd></button>
    <div data-part="separator" role="separator"></div>
    <button type="button" role="menuitem" data-tone="rose">停止实例</button>
  </div>
</div>
```

## 写法

| 写在哪  | 写法                                                                                 |
| ------- | ------------------------------------------------------------------------------------ |
| `<kbd>` | `class="bd-kbd"`，里面写按键文字                                                     |
| 图标键  | `<svg data-icon width="10" height="10">` + `<span>K</span>`；整个键帽写 `aria-label` |
| 放在哪  | `bd-button` 文字后面、`bd-input` 末尾、菜单项和命令面板选项的末尾                    |

键帽只是提示，不会绑定按键：快捷键要你自己监听（[bd-command](components/command.md) 的 `data-shortcut` 例外，它会自己注册）。

## 对照

```html do
<button type="button" class="bd-button">命令面板 <kbd class="bd-kbd">K</kbd></button>
```

```html dont
<button type="button" class="bd-button" title="快捷键 Ctrl+K">
  命令面板 <span class="bd-pill">Ctrl+K</span>
</button>
```

快捷键用 `bd-kbd` 写在按钮里，不要藏进 `title`，也不要借用状态标签。

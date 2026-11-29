---
title: 菜单
design: 浮层与反馈
summary: 一颗触发按钮加一个弹出菜单，收纳一行放不下的次要操作。方向键移动，点菜单项发出 bd-select 并关闭。
---

## 更多操作

`bd-menu` 里是触发按钮（`data-part="trigger"`）和 `<div data-part="panel" popover role="menu">`。菜单项是 `<button role="menuitem">`；分组线写 `<div data-part="separator" role="separator">`；删除这类危险项写 `data-tone="rose"`，悬停时是蔷薇浅底。

```html preview
<div class="bd-menu">
  <button type="button" class="bd-button" data-part="trigger">
    <span>实例操作</span>
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem">创建快照</button>
    <button type="button" role="menuitem">复制 SSH 命令</button>
    <button type="button" role="menuitem">查看实时日志</button>
    <div data-part="separator" role="separator"></div>
    <button type="button" role="menuitem" data-tone="rose">删除实例</button>
  </div>
</div>
```

触发按钮和面板不需要写 `id`：运行时会给面板生成 `id`，并在按钮上写好 `popovertarget`、`aria-controls`、`aria-haspopup="menu"` 和 `aria-expanded`。

## 行尾的图标按钮

表格行、托盘小格末尾的「更多」用只有图标的按钮（必须写 `aria-label`）。按钮靠右时在 `bd-menu` 上写 `data-align="end"`，面板和按钮右对齐，不会伸出格子。放在 [bd-item](components/item.md) 里时直接写在最后，不要加 `data-part="end"`——面板会继承那一栏的等宽小字。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span data-part="icon" data-tone="sand">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </svg>
    </span>
    <div>
      <strong>Visa •••• 4242</strong>
      <small>有效期 08/28 · 默认付款方式</small>
    </div>
    <div class="bd-menu" data-align="end">
      <button
        type="button"
        class="bd-button"
        data-shape="icon"
        data-variant="ghost"
        data-part="trigger"
        aria-label="更多操作"
      >
        <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="5" cy="12" r="1" />
        </svg>
      </button>
      <div data-part="panel" popover role="menu">
        <button type="button" role="menuitem">设为默认卡</button>
        <button type="button" role="menuitem">更新卡片信息</button>
        <div data-part="separator" role="separator"></div>
        <button type="button" role="menuitem" data-tone="rose">删除这张卡</button>
      </div>
    </div>
  </li>
</ul>
```

## 快捷键和单选

菜单项里可以放 [bd-kbd](components/kbd.md)，它在悬停或聚焦时才出现。「几个里选一个」用 `role="menuitemradio"` + `aria-checked`：选中项是雾粉浅底加对勾，点别的项时运行时自动切换；可以多选的开关项用 `menuitemcheckbox`，点击后切换、菜单不关闭。

```html preview
<div class="bd-menu">
  <button type="button" class="bd-button" data-part="trigger">编辑</button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem">复制地址 <kbd class="bd-kbd">C</kbd></button>
    <button type="button" role="menuitem">重命名 <kbd class="bd-kbd">R</kbd></button>
    <button type="button" role="menuitem">移动到其他项目</button>
  </div>
</div>
<div class="bd-menu" data-menu-demo="sort">
  <button type="button" class="bd-button" data-part="trigger">按创建时间排序</button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitemradio" aria-checked="true" data-value="created">
      按创建时间排序
    </button>
    <button type="button" role="menuitemradio" aria-checked="false" data-value="name">
      按名称排序
    </button>
    <button type="button" role="menuitemradio" aria-checked="false" data-value="cost">
      按本月费用排序
    </button>
  </div>
</div>
<div class="bd-menu">
  <button type="button" class="bd-button" data-part="trigger">显示的列</button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitemcheckbox" aria-checked="true">区域</button>
    <button type="button" role="menuitemcheckbox" aria-checked="true">规格</button>
    <button type="button" role="menuitemcheckbox" aria-checked="false">创建人</button>
  </div>
</div>
<script type="module">
  const sort = document.querySelector('[data-menu-demo="sort"]');
  sort.addEventListener('bd-select', (e) => {
    sort.querySelector('[data-part="trigger"]').textContent = e.detail.item.textContent;
  });
</script>
```

## 写法

| 写在哪      | 写法                                                                           |
| ----------- | ------------------------------------------------------------------------------ |
| 外壳        | `<div class="bd-menu">`；`data-align="end"` 面板右对齐                         |
| 触发按钮    | `bd-button` + `data-part="trigger"`（不写时取外壳里第一个 `<button>`）         |
| 面板        | `<div data-part="panel" popover role="menu">`                                  |
| 菜单项      | `<button type="button" role="menuitem">`；`data-value` 是发给 `bd-select` 的值 |
| 单选 / 多选 | `role="menuitemradio"` / `"menuitemcheckbox"` + `aria-checked`                 |
| 危险项      | `data-tone="rose"`                                                             |
| 分组线      | `<div data-part="separator" role="separator">`                                 |
| 快捷键      | 菜单项末尾放 `<kbd class="bd-kbd">`，悬停或聚焦时显示                          |

主按钮旁边带一个箭头、菜单收纳备选做法时用 [bd-split](components/split.md)；在指针处弹出的右键菜单用 [bd-context](components/context.md)；在一组固定选项里选值、要提交表单的用 [bd-select](components/select.md)，不是菜单。

## 运行时

- 面板用原生 `popover`：点触发按钮开关，点外部或按 Esc 关闭，焦点回到触发按钮；
- 面板默认放在按钮下方，下方放不下时翻到上方，左右不出窗口；滚动、缩放时跟着按钮走；
- 打开后焦点落在选中的 `menuitemradio` 上（没有就是第一项）；↑ ↓ 在菜单项之间循环移动，Home / End 跳到首尾；
- 点菜单项：`menuitemradio` 切换选中、`menuitemcheckbox` 切换勾选，然后在 `bd-menu` 上发出 `bd-select`；除了 `menuitemcheckbox`，菜单随即关闭；
- 面板开关时发出原生的 `toggle` 事件，触发按钮的 `aria-expanded` 同步更新。

```js
menu.addEventListener('bd-select', (e) => {
  // e.detail.item 是被点的菜单项，e.detail.value 是它的 data-value（没写时是文字）
  if (e.detail.value === 'snapshot') createSnapshot();
});
```

## 对照

```html do
<div class="bd-menu" data-align="end">
  <button
    type="button"
    class="bd-button"
    data-shape="icon"
    data-part="trigger"
    aria-label="更多操作"
  >
    …
  </button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem">创建快照</button>
    <div data-part="separator" role="separator"></div>
    <button type="button" role="menuitem" data-tone="rose">删除实例</button>
  </div>
</div>
```

```html dont
<div class="bd-menu">
  <button class="bd-button" onclick="this.nextElementSibling.classList.toggle('open')">⋯</button>
  <ul class="dropdown open">
    <li class="active">创建快照</li>
    <hr />
    <li style="color: red">删除实例</li>
  </ul>
</div>
```

不要自己写开关和 `.open` / `.active` 类名，也不要用 `<hr>` 和写死的红色：面板写 `popover role="menu"`，菜单项是带 `role` 的按钮，分组线和危险项用 `data-part` / `data-tone`。

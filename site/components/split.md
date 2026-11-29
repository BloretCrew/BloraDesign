---
title: 分裂按钮
design: 浮层与反馈
summary: 主按钮加一颗箭头按钮，箭头展开一组备选做法。常用的做法一键完成，少用的放进菜单。
---

## 主操作 + 备选

第一颗是普通的 [bd-button](components/button.md)，点击直接执行默认做法；第二颗写 `data-part="trigger"`，只放一个向下的箭头并写 `aria-label`。两颗按钮贴在一起（2px 缝，相邻处圆角 4），菜单面板和整组左对齐，打开时箭头转 180°。

```html preview
<div class="bd-split">
  <button type="button" class="bd-button" data-variant="primary">立即发布</button>
  <button
    type="button"
    class="bd-button"
    data-variant="primary"
    data-part="trigger"
    aria-label="选择发布方式"
  >
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitemradio" aria-checked="true">滚动热更新</button>
    <button type="button" role="menuitemradio" aria-checked="false">蓝绿双轨切流</button>
    <button type="button" role="menuitemradio" aria-checked="false">仅生成校验快照</button>
  </div>
</div>
```

## 中性的分裂按钮

不是格子里的主操作时，两颗按钮都用中性（不写 `data-variant`）或同一种变体。菜单里可以是普通的 `menuitem`，分组线写 `<div data-part="separator" role="separator">`，危险项写 `data-tone="rose"`。

```html preview
<div class="bd-split">
  <button type="button" class="bd-button">导出账单</button>
  <button type="button" class="bd-button" data-part="trigger" aria-label="更多导出方式">
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem">导出为 CSV</button>
    <button type="button" role="menuitem">导出为 PDF</button>
    <div data-part="separator" role="separator"></div>
    <button type="button" role="menuitem">发送到财务邮箱</button>
  </div>
</div>
```

## 写法

| 写在哪 | 写法                                                                                  |
| ------ | ------------------------------------------------------------------------------------- |
| 外壳   | `<div class="bd-split">`                                                              |
| 第一颗 | `bd-button`：默认做法，点击直接执行，不打开菜单                                       |
| 第二颗 | `bd-button` + `data-part="trigger"`，只放箭头图标，写 `aria-label`；变体和第一颗相同  |
| 面板   | `<div data-part="panel" popover role="menu">`                                         |
| 菜单项 | `role="menuitem"`；单选写 `menuitemradio` + `aria-checked`；危险项 `data-tone="rose"` |
| 分组线 | `<div data-part="separator" role="separator">`                                        |

菜单本身的写法和 [bd-menu](components/menu.md) 完全一样，区别只在于触发按钮旁边多了一颗主按钮，面板对齐整组而不是箭头。

## 运行时

- 运行时给箭头按钮补上 `aria-haspopup="menu"` 和 `aria-expanded`，打开时把焦点放到已选中的项（没有就是第一项）；方向键 / Home / End 在菜单项之间移动，Esc 和点外部关闭。
- 点菜单项发出 `bd-select`（冒泡，从 `bd-split` 上发出），`detail.item` 是菜单项元素，`detail.value` 是它的 `data-value`（没写就是文字），然后关闭面板、焦点回到箭头按钮。
- `menuitemradio` 会自动切换 `aria-checked`。

主按钮的点击由你自己处理；选中一种做法后要不要立即执行，也由你在 `bd-select` 里决定。

```html preview
<div class="bd-split" data-split-demo>
  <button type="button" class="bd-button" data-variant="primary">部署到生产</button>
  <button
    type="button"
    class="bd-button"
    data-variant="primary"
    data-part="trigger"
    aria-label="选择部署目标"
  >
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitem" data-value="staging">部署到预发环境</button>
    <button type="button" role="menuitem" data-value="canary">灰度 10% 流量</button>
  </div>
</div>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';
  const split = document.querySelector('[data-split-demo]');
  split.firstElementChild.addEventListener('click', () => toast('已开始部署到生产'));
  split.addEventListener('bd-select', (e) => toast(`已选择：${e.detail.item.textContent.trim()}`));
</script>
```

## 对照

```html do
<div class="bd-split">
  <button type="button" class="bd-button" data-variant="primary">立即发布</button>
  <button
    type="button"
    class="bd-button"
    data-variant="primary"
    data-part="trigger"
    aria-label="选择发布方式"
  >
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
  <div data-part="panel" popover role="menu">
    <button type="button" role="menuitemradio" aria-checked="true">滚动热更新</button>
    <button type="button" role="menuitemradio" aria-checked="false">蓝绿双轨切流</button>
  </div>
</div>
```

```html dont
<div class="bd-split">
  <button type="button" class="bd-button" data-variant="primary">立即发布</button>
  <button type="button" class="bd-button" data-part="trigger" title="选择发布方式">▾</button>
  <select>
    <option>滚动热更新</option>
    <option>蓝绿双轨切流</option>
  </select>
</div>
```

备选做法放进 `popover` 菜单面板，不要用 `<select>`；箭头按钮写 `aria-label` 和 SVG 图标，不要写 `title` 和字符箭头；两颗按钮用同一种变体。

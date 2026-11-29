---
title: 工具条
summary: 列表上方的一行筛选：搜索框、筛选分段、下拉排成一行，`data-part="spacer"` 把后面的东西推到右边。≤640 搜索框和筛选各占一行。
---

## 搜索、筛选和下拉

`<div class="bd-toolbar">` 放在格子里、列表或表格的上面。里面的搜索框固定 240 宽，下拉 [bd-select](components/select.md) 固定 150 宽（不随选中项变宽变窄），筛选用 [bd-segmented](components/segmented.md)。`<span data-part="spacer">` 占满中间的空位，把它后面的东西推到最右边。

```html preview
<div class="bd-toolbar">
  <label class="bd-input" data-part="search">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input placeholder="按名称或 ID 搜索" aria-label="搜索实例" />
  </label>
  <div class="bd-segmented" role="radiogroup" aria-label="状态">
    <button type="button" role="radio" aria-checked="true">
      全部<span data-part="count">24</span>
    </button>
    <button type="button" role="radio">运行中<span data-part="count">19</span></button>
    <button type="button" role="radio">已停止<span data-part="count">3</span></button>
    <button type="button" role="radio">异常<span data-part="count">2</span></button>
  </div>
  <span data-part="spacer"></span>
  <div class="bd-select">
    <button type="button" data-part="trigger">
      <span data-part="value">全部区域</span>
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
    <div data-part="panel" popover data-align="end">
      <div role="listbox" aria-label="区域">
        <div role="option" data-value="all" aria-selected="true">全部区域</div>
        <div role="option" data-value="ap-hk-01">亚太 · 香港</div>
        <div role="option" data-value="ap-sg-02">亚太 · 新加坡</div>
        <div role="option" data-value="eu-fra-01">欧洲 · 法兰克福</div>
      </div>
    </div>
  </div>
</div>
```

## 右边放操作

右边也可以放按钮：导出、新建这类针对整个列表的操作。按钮不受固定宽度限制，按文字长短排开。

```html preview
<div class="bd-toolbar">
  <label class="bd-input" data-part="search">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input placeholder="发票号或金额" aria-label="搜索发票" />
  </label>
  <span data-part="spacer"></span>
  <button type="button" class="bd-button" data-variant="ghost">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
    <span>导出 CSV</span>
  </button>
  <button type="button" class="bd-button" data-variant="blush">申请开票</button>
</div>
```

## 写法

| 写在哪               | 写法                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------- |
| `<div>`、`<form>`    | `class="bd-toolbar"`，放在 [bd-tile](components/tile.md) 里；元素之间 8，放不下时换行 |
| 搜索框               | [bd-input](components/input.md)：240 宽                                               |
| 下拉                 | [bd-select](components/select.md)：150 宽                                             |
| 筛选                 | [bd-segmented](components/segmented.md)                                               |
| `data-part="spacer"` | 空的 `<span>`，把后面的东西推到右边                                                   |
| ≤640                 | 搜索框、分段控件、下拉各占满一行，`spacer` 隐藏                                       |

分段控件在窄处放不下时，先去掉计数，不要让它换行或溢出。工具条只管排列，筛选的结果由页面自己处理（监听 `bd-change`，见各组件的运行时）。

## 对照

```html do
<div class="bd-toolbar">
  <label class="bd-input" data-part="search"
    >…<input placeholder="按名称或 ID 搜索" aria-label="搜索实例"
  /></label>
  <div class="bd-segmented" role="radiogroup" aria-label="状态">…</div>
  <span data-part="spacer"></span>
  <div class="bd-select">…</div>
</div>
```

```html dont
<div class="bd-toolbar" style="justify-content: space-between">
  <input type="search" class="bd-input" style="width: 320px" placeholder="搜索" />
  <select>
    <option>全部区域</option>
  </select>
</div>
```

右对齐用 `data-part="spacer"`，宽度由工具条决定；搜索框不用 `type="search"`，下拉用 `bd-select`，不用原生 `<select>`。

---
title: 顶栏
design: 外壳与构图
summary: 页面最上面的一条：左边面包屑或当前位置，右边全局搜索、主题切换、通知和头像。64 高、20 圆角的白色长条，是 `bd-page` 的第一个孩子。
---

## 面包屑和全局操作

顶栏左边通常是 [bd-breadcrumb](components/breadcrumb.md)，右边的东西全部放进 `<div data-part="end">`，自动靠右、间距 6。按钮用只有图标的 [bd-button](components/button.md)，头像和按钮同高（35）。

```html canvas
<header class="bd-topbar">
  <nav class="bd-breadcrumb" aria-label="位置">
    <a href="#">Blora Cloud</a>
    <a href="#">实例</a>
    <span aria-current="page">web-edge-03</span>
  </nav>
  <div data-part="end">
    <button type="button" class="bd-button" data-shape="icon" aria-label="切换深色模式">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
    <button type="button" class="bd-button" data-shape="icon" data-dot aria-label="通知，有未读">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10.268 21a2 2 0 0 0 3.464 0" />
        <path
          d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
        />
      </svg>
    </button>
    <span class="bd-avatar" data-tone="sand">LZ</span>
  </div>
</header>
```

## 全局搜索

搜索框写 `<label class="bd-input" data-part="search">`：240 宽，≤1100 收窄到 190。手机上放不下，所以旁边再放一颗 `<button class="bd-button" data-shape="icon" data-part="search">`：平时隐藏，≤640 时搜索框隐藏、换成这颗按钮（点击后打开 [bd-command](components/command.md) 之类的搜索浮层）。

```html canvas
<header class="bd-topbar">
  <nav class="bd-breadcrumb" aria-label="位置">
    <a href="#">Blora Cloud</a>
    <span aria-current="page">账单</span>
  </nav>
  <div data-part="end">
    <label class="bd-input" data-part="search">
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input placeholder="搜索发票号或金额…" aria-label="搜索" />
      <kbd class="bd-kbd">
        <svg data-icon width="10" height="10" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" /></svg
        >K
      </kbd>
    </label>
    <button type="button" class="bd-button" data-shape="icon" data-part="search" aria-label="搜索">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    </button>
    <span class="bd-avatar" data-tone="blush">RH</span>
  </div>
</header>
```

## 文字按钮

右侧也可以是几颗带文字的按钮（工具类页面：打开抽屉、新建）。≤640 时它们换到标题下面一行，两列排开、各占一半；只有图标按钮时顶栏保持一行。

```html canvas
<header class="bd-topbar">
  <span class="bd-pill" data-tone="blush">测试环境</span>
  <div data-part="end">
    <button type="button" class="bd-button">查看日志</button>
    <button type="button" class="bd-button" data-variant="blush">新建实例</button>
  </div>
</header>
```

## 写法

| 写在哪            | 写法                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `<header>`        | `class="bd-topbar"`，[bd-page](components/page.md) 的第一个孩子                          |
| 左边              | [bd-breadcrumb](components/breadcrumb.md)、一个 [bd-pill](components/pill.md) 或一段标题 |
| `data-part="end"` | 右边的一组东西，自动靠右                                                                 |
| 搜索框            | `<label class="bd-input" data-part="search">`：240 宽，≤1100 是 190，≤640 隐藏           |
| 搜索按钮          | `<button class="bd-button" data-shape="icon" data-part="search">`：只在 ≤640 出现        |
| 头像              | [bd-avatar](components/avatar.md)，在顶栏里是 35 × 35                                    |

在 [bd-app](components/app.md) 里，≤900 时顶栏排在最上面，侧栏变成的横向导航条紧跟在它下面。页面标题不放在顶栏里，写在下面的页头格（`bd-tile data-variant="page"`，见 [bd-tile](components/tile.md)）。

## 对照

```html do
<header class="bd-topbar">
  <nav class="bd-breadcrumb" aria-label="位置"><span aria-current="page">总览</span></nav>
  <div data-part="end">
    <button type="button" class="bd-button" data-shape="icon" aria-label="切换深色模式">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
  </div>
</header>
```

```html dont
<header class="bd-topbar">
  <h1>总览</h1>
  <div style="margin-left: auto">
    <input type="search" placeholder="搜索" />
    <button class="bd-button" title="切换主题"><svg>…</svg></button>
  </div>
</header>
```

页面标题写在页头格里，不放进顶栏；右边一组写 `data-part="end"`，不要自己写 `margin-left`；搜索框用 `bd-input`，不用 `type="search"`（会露出原生清除按钮）；只有图标的按钮写 `aria-label`，不写 `title`。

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
    <button
      type="button"
      class="bd-button"
      data-shape="icon"
      data-bd-display="theme"
      aria-label="深色模式"
      data-tip="深色模式"
    >
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        />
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

## 深浅色和主题设定

顶栏右边放两个东西，运行时负责切换和记住选择，页面不写脚本：

- **深浅色切换按钮**：`data-bd-display="theme"`，里面放月亮、太阳两个图标，点一下在浅色和深色之间切换。运行时用 `aria-pressed` 表示现在是深色（所以名字写「深色模式」），深色时显示太阳。
- **主题设定**：`<div class="bd-popover" data-bd-display="settings">`，调色板图标按钮点开。上面是配色分段 `data-bd-display="scheme"`（跟随系统 / 浅色 / 深色，`data-value` 写 `system` / `light` / `dark`），中间是**主题色**分段 `data-bd-display="accent"`（雾粉 / 玫瑰 / 海蓝 / 青碧 / 墨黑，`data-value` 写 `blush` / `ruby` / `ocean` / `teal` / `graphite`，每项前面放一个色点 `<span data-part="swatch"></span>`），下面托盘里一行**高对比模式**：图标、一句说明、开关 `data-bd-display="contrast"`。

选择记在 `localStorage`（键名 `bd-display`），写到 `<html>` 的 `data-theme` / `data-contrast` / `data-accent` 上；没选过的跟随系统（深色模式、「增强对比度」），主题色默认雾粉。主题色只换主色这一组（主按钮、开关、选中、编号、雾粉标签），灰色和状态色不变（DESIGN.md · Colors · 主题色）。页面上几处控件的状态始终一致。引入运行时的 `<script>` 写 `blocking="render"`，打开页面的第一帧就是用户选过的配色。

```html canvas
<header class="bd-topbar">
  <span class="bd-pill" data-tone="blush">Blora Cloud</span>
  <div data-part="end">
    <div class="bd-popover" data-bd-display="settings">
      <button
        type="button"
        class="bd-button"
        data-shape="icon"
        data-part="trigger"
        aria-label="主题设定"
        data-tip="主题设定"
      >
        <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path
            d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"
          />
        </svg>
      </button>
      <div data-part="panel" popover>
        <span data-part="label">配色</span>
        <div class="bd-segmented" role="radiogroup" aria-label="配色" data-bd-display="scheme">
          <button type="button" role="radio" aria-checked="true" data-value="system">
            跟随系统
          </button>
          <button type="button" role="radio" aria-checked="false" data-value="light">浅色</button>
          <button type="button" role="radio" aria-checked="false" data-value="dark">深色</button>
        </div>
        <span data-part="label">主题色</span>
        <div class="bd-segmented" role="radiogroup" aria-label="主题色" data-bd-display="accent">
          <button type="button" role="radio" aria-checked="true" data-value="blush">
            <span data-part="swatch"></span>雾粉
          </button>
          <button type="button" role="radio" aria-checked="false" data-value="ruby">
            <span data-part="swatch"></span>玫瑰
          </button>
          <button type="button" role="radio" aria-checked="false" data-value="ocean">
            <span data-part="swatch"></span>海蓝
          </button>
          <button type="button" role="radio" aria-checked="false" data-value="teal">
            <span data-part="swatch"></span>青碧
          </button>
          <button type="button" role="radio" aria-checked="false" data-value="graphite">
            <span data-part="swatch"></span>墨黑
          </button>
        </div>
        <ul class="bd-tray">
          <li class="bd-item">
            <span data-part="icon" data-tone="blush">
              <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 18a6 6 0 0 0 0-12v12z" fill="currentColor" />
              </svg>
            </span>
            <div>
              <strong>高对比模式</strong>
              <small>加深文字、边界和焦点，更容易看清。系统开启「增强对比度」时自动打开。</small>
            </div>
            <span data-part="end">
              <button
                type="button"
                class="bd-switch"
                role="switch"
                aria-checked="false"
                aria-label="高对比模式"
                data-bd-display="contrast"
              ></button>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</header>
```

上面这个例子只放了主题设定（深浅色切换按钮见第一个例子）。在文档站里点开它，切换会作用到整个页面，和顶栏上的是同一套状态。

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

| 写在哪            | 写法                                                                                                                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<header>`        | `class="bd-topbar"`，[bd-page](components/page.md) 的第一个孩子                                                                                                                         |
| 左边              | [bd-breadcrumb](components/breadcrumb.md)、一个 [bd-pill](components/pill.md) 或一段标题                                                                                                |
| `data-part="end"` | 右边的一组东西，自动靠右                                                                                                                                                                |
| 搜索框            | `<label class="bd-input" data-part="search">`：240 宽，≤1100 是 190，≤640 隐藏                                                                                                          |
| 搜索按钮          | `<button class="bd-button" data-shape="icon" data-part="search">`：只在 ≤640 出现                                                                                                       |
| 头像              | [bd-avatar](components/avatar.md)，在顶栏里是 35 × 35                                                                                                                                   |
| 深浅色切换        | `<button class="bd-button" data-shape="icon" data-bd-display="theme">`，月亮、太阳两个图标                                                                                              |
| 主题设定          | `<div class="bd-popover" data-bd-display="settings">`：配色分段（`data-bd-display="scheme"`）+ 主题色分段（`data-bd-display="accent"`）+ 高对比模式开关（`data-bd-display="contrast"`） |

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

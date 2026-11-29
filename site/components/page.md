---
title: 页面
design: 外壳与构图
summary: 外壳右边的主区：顶栏、页头格、一行一行的拼图从上往下排，间距统一 6px。单页应用的场景用 `data-part="view"` 切换。
---

## 页面结构

`<main class="bd-page">` 是 [bd-app](components/app.md) 的第二个孩子。它是一个纵向排列的容器：孩子之间 6px，至少和侧栏一样高；写了 `data-grow` 的行会撑满剩余高度。页面本身不画底色，格子之间露出的是画布。

```html
<main class="bd-page">
  <header class="bd-topbar">
    <nav class="bd-breadcrumb" aria-label="位置">
      <a href="/">Blora Cloud</a>
      <span aria-current="page">实例</span>
    </nav>
  </header>

  <header class="bd-tile" data-variant="page">
    <p data-part="eyebrow">Instances</p>
    <h1>实例</h1>
    <p>24 个实例分布在 4 个区域，3 个需要处理。</p>
  </header>

  <section class="bd-mosaic" data-cols="4">…指标…</section>
  <section class="bd-mosaic" data-cols="1" data-grow>…实例列表…</section>
</main>
```

## 页头格

每页的标题写成一个格子 `<header class="bd-tile" data-variant="page">`，不让文字直接漂在画布上。里面依次是等宽小标题 `data-part="eyebrow"`、`<h1>`、一句说明 `<p>`，本页操作放在右边的 `data-part="end"`。页头格不编号。

```html canvas
<header class="bd-tile" data-variant="page">
  <p data-part="eyebrow">Billing</p>
  <h1>账单</h1>
  <p>团队版 · 下次扣款 12 月 1 日，预计 ¥2,184.60</p>
  <div data-part="end">
    <button type="button" class="bd-button" data-variant="ghost">导出账单</button>
    <button type="button" class="bd-button" data-variant="primary">升级套餐</button>
  </div>
</header>
```

## 详情页的页头

详情页的标题里可以放返回按钮和状态标签（横排、间距 10）。页签 [bd-tabs](components/tabs.md) 直接放在页头格最后一行：不画托盘底，选中底是雾粉浅底。≤640 时右边的操作换到说明下面。

```html canvas
<header class="bd-tile" data-variant="page">
  <p data-part="eyebrow">Instance detail</p>
  <h1>
    <button
      type="button"
      class="bd-button"
      data-variant="ghost"
      data-shape="icon"
      data-size="sm"
      aria-label="返回实例列表"
    >
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
    <span>web-edge-03</span>
    <span class="bd-pill" data-dot data-tone="sand">运行中</span>
  </h1>
  <p>ap-hk-01 · 4 vCPU / 8 GB · 创建于 2026-10-02</p>
  <div data-part="end">
    <button type="button" class="bd-button">
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
      </svg>
      <span>重启</span>
    </button>
    <button type="button" class="bd-button" data-variant="rose">停止</button>
  </div>
  <div class="bd-tabs" role="tablist" aria-label="实例详情">
    <button type="button" role="tab" aria-selected="true">概览</button>
    <button type="button" role="tab">监控</button>
    <button type="button" role="tab">日志</button>
  </div>
</header>
```

## 视图

单页应用的一个场景、一个页签面板写成 `<div data-part="view">`，用 `hidden` 切换。它本身不占盒子（`display: contents`），里面的页头格和拼图照常参与页面的纵向排列，间距、编号都和直接写在页面里一样。

```html
<main class="bd-page">
  <header class="bd-topbar">…</header>

  <div data-part="view" data-scene="overview">
    <header class="bd-tile" data-variant="page">
      <p data-part="eyebrow">Overview</p>
      <h1>总览</h1>
      <p>过去 7 天所有服务运行平稳。</p>
    </header>
    <section class="bd-mosaic" data-cols="3">…</section>
  </div>

  <div data-part="view" data-scene="settings" hidden>
    <header class="bd-tile" data-variant="page">
      <p data-part="eyebrow">Settings</p>
      <h1>设置</h1>
      <p>工作区的基础信息，对所有成员生效。</p>
    </header>
    <div class="bd-layout">…</div>
  </div>
</main>
```

页签面板也一样：页签写 `aria-controls` 指向面板的 `id`，运行时切换面板的 `hidden`（见 [bd-tabs](components/tabs.md)）。

## 写法

| 写在哪                | 写法                                                                                                                  |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `<main>`              | `class="bd-page"`，放在 [bd-app](components/app.md) 里、侧栏后面                                                      |
| 孩子                  | [bd-topbar](components/topbar.md)、页头格、[bd-mosaic](components/mosaic.md)、[bd-layout](components/layout.md)、视图 |
| 页头格                | `<header class="bd-tile" data-variant="page">`：内边距 16 / 20，标题 20 号（≤640 是 19）                              |
| `data-part="eyebrow"` | 页头格最上面的等宽大写小标题                                                                                          |
| `<h1>`                | 页面标题；里面可以放返回按钮、[bd-pill](components/pill.md)，横排、间距 10                                            |
| `data-part="end"`     | 页头格右边的本页操作，竖向居中；≤640 换到说明下面                                                                     |
| `bd-tabs`             | 页头格最后一行的页签，占满整行                                                                                        |
| `data-part="view"`    | 一个场景或页签面板，`hidden` 切换；不占盒子                                                                           |

## 对照

```html do
<main class="bd-page">
  <header class="bd-topbar">…</header>
  <header class="bd-tile" data-variant="page">
    <p data-part="eyebrow">Team</p>
    <h1>成员</h1>
    <p>12 位成员，2 个邀请等待接受。</p>
  </header>
  <section class="bd-mosaic" data-cols="2">…</section>
</main>
```

```html dont
<main class="bd-page" style="padding: 24px">
  <h1>成员</h1>
  <p>12 位成员，2 个邀请等待接受。</p>
  <div class="bd-mosaic" data-cols="2">…</div>
  <div style="height: 24px"></div>
  <div class="bd-mosaic" data-cols="2">…</div>
</main>
```

标题写进页头格，不要漂在画布上；页面的边距和行距由外壳和页面决定，不要自己加 `padding` 或空白占位。

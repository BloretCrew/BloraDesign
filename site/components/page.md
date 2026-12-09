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

每页的标题写成一个格子 `<header class="bd-tile" data-variant="page">`，不让文字直接漂在画布上（唯一的例外是[官网类页面](#官网类页面)每段开头的段落标题）。里面依次是等宽小标题 `data-part="eyebrow"`、`<h1>`、一句说明 `<p>`，本页操作放在右边的 `data-part="end"`。页头格不编号。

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

## 切换场景

单页应用切换场景时，三处要一起改：侧栏的当前项、视图的 `hidden`、面包屑的最后一项。侧栏写 `data-bd-controlled`，由页面自己决定当前项（否则详情页这类不在侧栏里的场景没法让「列表」保持选中）。导航项、面包屑和页面里的跳转按钮都写 `data-go="场景名"`，交给同一个 `go()`；地址栏用 `#场景名` 记住当前场景，刷新和前进后退都能回到原处。

```html
<nav class="bd-rail" aria-label="主导航" data-bd-controlled>
  <button type="button" data-go="overview" aria-current="page">…<span>总览</span></button>
  <button type="button" data-go="orders">…<span>订单</span></button>
</nav>
<main class="bd-page">
  <header class="bd-topbar">
    <nav class="bd-breadcrumb" aria-label="位置" id="crumbs">
      <a href="#overview" data-go="overview">我的店铺</a>
      <span aria-current="page">总览</span>
    </nav>
  </header>
  <div data-part="view" data-scene="overview">
    <header class="bd-tile" data-variant="page">
      <h1 tabindex="-1">总览</h1>
      …
    </header>
  </div>
  <div data-part="view" data-scene="orders" hidden>
    <header class="bd-tile" data-variant="page">
      <h1 tabindex="-1">订单</h1>
      …
    </header>
  </div>
  <div data-part="view" data-scene="order" hidden>…订单详情…</div>
</main>
```

```js
// 场景名 → 面包屑（最后一项是当前页）和侧栏里该亮的那一项
const SCENES = {
  overview: { crumbs: ['总览'], nav: 'overview' },
  orders: { crumbs: ['订单'], nav: 'orders' },
  order: { crumbs: ['订单', '订单详情'], nav: 'orders' },
};

function go(name, { focus = true } = {}) {
  if (!SCENES[name]) name = 'overview';
  const { crumbs, nav } = SCENES[name];
  for (const view of document.querySelectorAll('[data-part="view"]'))
    view.hidden = view.dataset.scene !== name;
  for (const item of document.querySelectorAll('.bd-rail [data-go]')) {
    if (item.dataset.go === nav) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  document.querySelector('#crumbs').innerHTML = [
    '<a href="#overview" data-go="overview">我的店铺</a>',
    ...crumbs.map((text, i) =>
      i === crumbs.length - 1
        ? `<span aria-current="page">${text}</span>`
        : `<a href="#${nav}" data-go="${nav}">${text}</a>`,
    ),
  ].join('');
  history.replaceState(null, '', `#${name}`);
  window.scrollTo({ top: 0 });
  // 读屏从新场景的标题开始读；标题写了 tabindex="-1"，框架不给它画聚焦光晕
  if (focus) document.querySelector(`[data-scene="${name}"] h1`)?.focus();
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-go]');
  if (!target) return;
  event.preventDefault();
  go(target.dataset.go);
});
window.addEventListener('hashchange', () => go(location.hash.slice(1)));
go(location.hash.slice(1), { focus: false });
```

不在侧栏里的场景（详情页）让它的上级（列表）保持选中；面包屑的上级项写成链接，点了回到上级。页面刚打开时不移动焦点。

## 没有侧栏的页面

登录、注册引导、错误页这类不需要导航的页面不写 `bd-app`，`<main class="bd-page">` 直接放在 `<body>` 里：最大宽度和页边距与外壳相同（1760、12，≤900 是 10，≤640 是 8），里面照样是页头格和一行一行的拼图。不要自己给 `bd-page` 加 `max-width`、`margin` 或 `padding`。

```html
<body>
  <main class="bd-page">
    <header class="bd-tile" data-variant="page">
      <p data-part="eyebrow">Welcome</p>
      <h1>创建你的工作区</h1>
      <p>三步完成，之后都可以在设置里修改。</p>
    </header>
    <section class="bd-mosaic" data-cols="2" style="--bd-columns: minmax(0, 1.4fr) minmax(0, 1fr)">
      <article class="bd-tile">…表单…</article>
      <aside class="bd-tile">…步骤和说明…</aside>
    </section>
  </main>
</body>
```

内容少的页面也按[构图规则](guides/layout.md)把内容排满一行，不要把一个窄表单格子孤零零地放在画布正中。

## 官网类页面

产品官网、落地页、价格页这类给访客从上往下读的页面写 `<main class="bd-page" data-width="site">`：最宽 1280（含页边距）、居中，宽屏上两边露出画布，顶栏也跟着变窄。控制台、设置、文档中心这类工作页面不要写，仍然铺满。

页面按内容分成几段（首屏、功能、价格、客户……），段与段之间留出一段空白，段内的行仍然是 6 的细缝。

- **段落标题**：一段开头写一个 `<header class="bd-head">`，直接放在 `bd-page` 里、这一段的第一行前面。标题上下的空白看上去一样：上面的格子到标题文字、说明文字到下面的格子都是 36（≤900 是 28，≤640 是 24），框架按文字的行距算好，不用自己调。标题 26 号 / 650（≤640 是 22），说明 14.5 号，右边 `data-part="end"` 放这一段的一个操作（文字链接、分段控件、分页）。左右缩进 18（≤640 是 16），和格子里的文字对齐；不编号。手机上右边放不下时照样写 `data-wrap`。
- **没有标题的一段**（服务状态、预约表单、页脚）：在这一段的第一行写 `data-break`，前面空 48（≤900 是 32，≤640 是 24）。
- 首屏是第一段，大标题放在首屏格子里，不写段落标题。
- 画布上只放段落标题这一行：正文、列表、按钮组、表单仍然放在格子里，同类卡片仍然拼在一起。

```html
<body>
  <main class="bd-page" data-width="site">
    <header class="bd-topbar">…</header>
    <section class="bd-mosaic" data-cols="2" data-index="none">…首屏…</section>

    <header class="bd-head" data-wrap id="pricing">
      <h2>简单透明的价格</h2>
      <p>按月或按年付费，随时升降级，超出部分按量计费</p>
      <div data-part="end">
        <div class="bd-segmented" role="radiogroup" aria-label="付费周期">…</div>
      </div>
    </header>
    <section class="bd-mosaic" data-cols="4" data-index="none">…套餐卡…</section>
    <section class="bd-mosaic" data-cols="2" data-index="none">…费用估算…</section>

    <section class="bd-mosaic" data-break data-cols="2" data-index="none">…预约表单…</section>
  </main>
</body>
```

导航里的锚点（`href="#pricing"`）写在段落标题上，跳过去时标题在最上面。完整的页面见[官网首页](pages/home.html)。

## 写法

| 写在哪                | 写法                                                                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<main>`              | `class="bd-page"`，放在 [bd-app](components/app.md) 里、侧栏后面；没有侧栏的页面直接放在 `<body>` 里                                                |
| 孩子                  | [bd-topbar](components/topbar.md)、页头格、[bd-mosaic](components/mosaic.md)、[bd-layout](components/layout.md)、视图                               |
| 页头格                | `<header class="bd-tile" data-variant="page">`：内边距 16 / 20，标题 20 号（≤640 是 19）                                                            |
| `data-part="eyebrow"` | 页头格最上面的等宽大写小标题                                                                                                                        |
| `<h1>`                | 页面标题；里面可以放返回按钮、[bd-pill](components/pill.md)，横排、间距 10                                                                          |
| `data-part="end"`     | 页头格右边的本页操作，竖向居中；≤640 换到说明下面                                                                                                   |
| `bd-tabs`             | 页头格最后一行的页签，占满整行                                                                                                                      |
| `data-part="view"`    | 一个场景或页签面板，`hidden` 切换；不占盒子                                                                                                         |
| `data-width="site"`   | 官网类页面：最宽 1280、居中；只用于没有侧栏的页面                                                                                                   |
| 段落标题              | 官网类页面里直接放在 `bd-page` 里的 `bd-head`：26 号 / 650（≤640 是 22），缩进 18（≤640 是 16），上下空白一样（36，≤900 是 28，≤640 是 24），不编号 |
| `data-break`          | 官网类页面里没有段落标题的一段，写在这一段的第一行上：前面空出段距 48（≤900 是 32，≤640 是 24）                                                     |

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

标题写进页头格，不要漂在画布上（官网类页面的段落标题是唯一的例外）；页面的边距和行距由外壳和页面决定，不要自己加 `padding` 或空白占位，官网类页面的段距用 `data-break`。

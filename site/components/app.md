---
title: 应用外壳
design: 外壳与构图
summary: 整个应用的最外层：左边胶囊形侧栏 `bd-rail`，右边页面 `bd-page`。最大宽度、页边距、侧栏收起和窄屏重排都由它负责，页面不再写外层布局。
---

## 完整结构

`bd-app` 只有两个孩子：`<nav class="bd-rail">` 和 `<main class="bd-page">`。页面里从上往下是顶栏、页头格和一行一行的拼图。外壳本身占满整个窗口，所以这里不放实时预览，效果见[示例页面](pages/index.md)。

```html
<div class="bd-app">
  <nav class="bd-rail" aria-label="主导航">
    <a data-part="brand" href="/">
      <span data-part="logo">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle
            cx="10"
            cy="10"
            r="7"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-dasharray="34.98 9"
            stroke-linecap="round"
            transform="rotate(-4 10 10)"
          />
          <circle cx="10" cy="10" r="2.6" fill="currentColor" />
          <circle cx="15.5" cy="5.2" r="1.8" fill="currentColor" />
        </svg>
      </span>
      <span>Blora Cloud</span>
    </a>
    <p data-part="section">工作区</p>
    <a href="/overview" aria-current="page">
      <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="7" height="9" x="3" y="3" rx="1" />
        <rect width="7" height="5" x="14" y="3" rx="1" />
        <rect width="7" height="9" x="14" y="12" rx="1" />
        <rect width="7" height="5" x="3" y="16" rx="1" />
      </svg>
      <span>总览</span>
    </a>
    <a href="/instances">
      <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" />
      </svg>
      <span>实例</span>
      <span data-part="count">24</span>
    </a>
    <div data-part="foot">
      <div data-part="note">
        <span>团队版 · 本月用量</span><data value="68">68%</data>
        <div class="bd-progress" aria-label="本月用量" aria-valuenow="68"></div>
      </div>
      <button type="button" data-part="collapse" aria-expanded="true" aria-label="收起侧栏">
        <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
          <path d="m16 15-3-3 3-3" />
        </svg>
        <span>收起侧栏</span>
      </button>
    </div>
  </nav>

  <main class="bd-page">
    <header class="bd-topbar">
      <nav class="bd-breadcrumb" aria-label="位置">
        <a href="/">Blora Cloud</a>
        <span aria-current="page">总览</span>
      </nav>
      <div data-part="end">
        <button type="button" class="bd-button" data-shape="icon" aria-label="切换深色模式">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </button>
        <span class="bd-avatar" data-tone="sand">RH</span>
      </div>
    </header>

    <header class="bd-tile" data-variant="page">
      <p data-part="eyebrow">Overview</p>
      <h1>早上好，林舟</h1>
      <p>过去 7 天所有服务运行平稳，2 个部署正在等待审批。</p>
    </header>

    <section class="bd-mosaic" data-cols="2" style="--bd-columns: minmax(0, 1.75fr) minmax(0, 1fr)">
      <article class="bd-tile">
        <header class="bd-head">
          <h2>最近部署</h2>
          <p>过去 24 小时</p>
        </header>
        <ul class="bd-tray">
          <li class="bd-item">
            <div><span>web-edge-03</span><small>main · 3 分钟前</small></div>
            <span class="bd-pill" data-tone="sand">成功</span>
          </li>
          <li class="bd-item">
            <div><span>api-gateway</span><small>main · 1 小时前</small></div>
            <span class="bd-pill" data-tone="sand">成功</span>
          </li>
          <li class="bd-item">
            <div><span>worker-02</span><small>feat/log · 2 小时前</small></div>
            <span class="bd-pill" data-tone="rose">失败</span>
          </li>
        </ul>
      </article>
      <article class="bd-tile">
        <header class="bd-head">
          <h2>本月用量</h2>
          <p>团队版</p>
        </header>
        <dl class="bd-spec">
          <div>
            <dt>构建分钟</dt>
            <dd>1,240 / 3,000</dd>
          </div>
          <div>
            <dt>带宽</dt>
            <dd>86 GB</dd>
          </div>
          <div>
            <dt>实例</dt>
            <dd>24</dd>
          </div>
        </dl>
      </article>
    </section>
  </main>
</div>
```

## 宽度和断点

内容区最宽 1760px，左右只留 12px。侧栏和页面之间是 6px 细缝，和格子之间的缝一样。下面这些变化都由外壳和侧栏自己完成，同一份标记，不另写移动端导航。

| 宽度  | 侧栏                                      | 页面                                                       |
| ----- | ----------------------------------------- | ---------------------------------------------------------- |
| ≥1281 | 204 宽；用户可以收起到 60（记住选择）     | 顶栏、页头格、各行纵向排列，至少和侧栏一样高               |
| ≤1280 | 自动收起到 60，收起按钮隐藏，不能手动展开 | 同上                                                       |
| ≤900  | 变成顶栏下方的横向导航条，只保留文字      | 顶栏、导航条、各行依次上下排，页边距 10                    |
| ≤640  | 同上                                      | 页边距 8；顶栏 50 高，右侧是文字按钮时换到下一行、两列排开 |

拼图的列数也随宽度减少，见 [bd-mosaic](components/mosaic.md)。

## 写法

| 写在哪  | 写法                                                                                           |
| ------- | ---------------------------------------------------------------------------------------------- |
| `<div>` | `class="bd-app"`，直接放在 `<body>` 里，一页只有一个                                           |
| 无侧栏  | 登录、引导、错误页不写外壳，`bd-page` 直接放在 `<body>` 里（见 [bd-page](components/page.md)） |
| 孩子    | 只有两个：[bd-rail](components/rail.md) 在前，[bd-page](components/page.md) 在后               |
| 顶栏    | [bd-topbar](components/topbar.md) 是 `bd-page` 的第一个孩子，不放在外壳上                      |
| 收起    | 写在侧栏收起按钮的 `aria-expanded` 上，外壳自己读它改列宽，不需要另加属性                      |
| 编号    | 外壳和页面都会重置行编号，每页从 01 开始                                                       |

## 对照

```html do
<div class="bd-app">
  <nav class="bd-rail" aria-label="主导航">
    <a href="/overview" aria-current="page">
      <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="7" height="9" x="3" y="3" rx="1" />
        <rect width="7" height="5" x="14" y="3" rx="1" />
        <rect width="7" height="9" x="14" y="12" rx="1" />
        <rect width="7" height="5" x="3" y="16" rx="1" />
      </svg>
      <span>总览</span>
    </a>
  </nav>
  <main class="bd-page">
    <header class="bd-topbar">
      <nav class="bd-breadcrumb" aria-label="位置"><span aria-current="page">总览</span></nav>
    </header>
    <section class="bd-mosaic" data-cols="3">…</section>
  </main>
</div>
```

```html dont
<div class="bd-app" style="display: flex; gap: 12px">
  <nav class="bd-rail">…</nav>
  <header class="bd-topbar">…</header>
  <div class="content">
    <main class="bd-page">…</main>
  </div>
  <nav class="mobile-nav">…</nav>
</div>
```

外壳自己负责列宽和断点，不要再写 `display` 或多包一层；顶栏放进 `bd-page`；≤900 侧栏自己变成横向导航条，不要另写一套移动端导航。

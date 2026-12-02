---
title: 导航
design: 页签、分页、导航、目录树、步骤条
summary: 页内跳转条、设置页的分区导航和文章目录。当前项写 aria-current，雾粉选中底连续滑动；竖排时本身就是一个格子。
---

## 页内跳转

默认是一排胶囊，用在页面顶部跳到下面的某一节。写 `<nav class="bd-nav" aria-label="…">`，条目是 `<a>`（或 `<button>`），当前项 `aria-current="true"`；条目前可以放一个 `<span data-part="dot">` 小圆点。下面的链接就指向本页的几节。

```html preview
<nav class="bd-nav" aria-label="本页跳转">
  <a href="#写法" aria-current="true"><span data-part="dot"></span>写法</a>
  <a href="#运行时"><span data-part="dot"></span>运行时</a>
  <a href="#对照"><span data-part="dot"></span>对照</a>
</nav>
```

## 分区导航

`data-orientation="vertical"` 竖排，**本身就是一个格子**（白底、格子圆角），不要再套进 `bd-tile`。放在 [bd-layout](components/layout.md) 的第一列，右边是内容；条目可以带一个 15 的图标。宽度 ≤900 时自动变成横向滚动条。

```html canvas
<div class="bd-layout" style="--bd-columns: 196px minmax(0, 1fr)">
  <nav class="bd-nav" data-orientation="vertical" aria-label="设置分区">
    <button type="button" aria-current="true">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <line x1="21" x2="14" y1="4" y2="4" />
        <line x1="10" x2="3" y1="4" y2="4" />
        <line x1="21" x2="12" y1="12" y2="12" />
        <line x1="8" x2="3" y1="12" y2="12" />
        <line x1="21" x2="16" y1="20" y2="20" />
        <line x1="12" x2="3" y1="20" y2="20" />
        <line x1="14" x2="14" y1="2" y2="6" />
        <line x1="8" x2="8" y1="10" y2="14" />
        <line x1="16" x2="16" y1="18" y2="22" />
      </svg>
      常规
    </button>
    <button type="button">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
      成员
    </button>
    <button type="button">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
      通知
    </button>
    <button type="button">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
      危险操作
    </button>
  </nav>
  <div data-part="main">
    <article class="bd-tile">
      <header class="bd-head">
        <h2>常规</h2>
        <p>工作区的基础信息，对所有成员生效</p>
      </header>
      <dl class="bd-spec">
        <div>
          <dt>工作区名称</dt>
          <dd>Blora Labs</dd>
        </div>
        <div>
          <dt>工作区 ID</dt>
          <dd>ws-blora-labs-7f3a</dd>
        </div>
        <div>
          <dt>默认区域</dt>
          <dd>亚太 · 香港</dd>
        </div>
        <div>
          <dt>时区</dt>
          <dd>UTC+8</dd>
        </div>
      </dl>
    </article>
  </div>
</div>
```

## 文章目录

`data-density="compact"` 是文章目录的紧凑样式，条目可以换行。目录标题写 `<p data-part="label">`，二级条目写 `data-level="2"`（≤900 变成横向滚动条时，标题和二级条目隐藏）。

```html canvas
<div class="bd-layout" style="--bd-columns: 196px minmax(0, 1fr)">
  <nav class="bd-nav" data-orientation="vertical" data-density="compact" aria-label="文章目录">
    <p data-part="label">On this page</p>
    <button type="button" aria-current="true">概述</button>
    <button type="button">准备工作</button>
    <button type="button">添加 DNS 记录</button>
    <button type="button" data-level="2">子域名（推荐）</button>
    <button type="button" data-level="2">根域名 apex</button>
    <button type="button">签发 HTTPS 证书</button>
  </nav>
  <div data-part="main">
    <article class="bd-tile">
      <div class="bd-prose">
        <h2>绑定自定义域名</h2>
        <p>
          每个实例默认有一个
          <code>*.blora.app</code>
          的访问地址。绑定自己的域名后，访客看到的就是你的品牌，证书由平台自动签发和续期。
        </p>
        <h3>准备工作</h3>
        <p>
          确认你能修改域名的 DNS 记录，并且实例已经部署成功。根域名需要服务商支持 ALIAS 或 CNAME
          拉平。
        </p>
        <h3>添加 DNS 记录</h3>
        <p>
          子域名添加一条 CNAME 指向 <code>edge.blora.app</code>；根域名添加 ALIAS 记录。生效通常在
          10 分钟以内。
        </p>
      </div>
    </article>
  </div>
</div>
```

## 写法

| 写在哪             | 写法                                                                                                      |
| ------------------ | --------------------------------------------------------------------------------------------------------- |
| 容器               | `<nav class="bd-nav" aria-label="…">`                                                                     |
| 条目               | 直接子元素 `<a href>` 或 `<button type="button">`；当前项 `aria-current`                                  |
| `aria-current`     | `"page"`（跳到别的页面）、`"location"`（页内位置，`data-spy` 写的就是它）、`"true"`                       |
| `data-orientation` | `vertical`：竖排，本身是一个格子；≤900 变成横向滚动条                                                     |
| `data-density`     | `compact`：文章目录的紧凑样式（只用于竖排）                                                               |
| `data-level`       | `2`：竖排里的二级条目，缩进、字号小一号                                                                   |
| `data-spy`         | 链接指向页内锚点时，按滚动位置自动设当前项                                                                |
| 内部               | `<span data-part="dot">` 小圆点（横排）、`<svg data-icon>` 图标、`<p data-part="label">` 目录标题（竖排） |

选中底是运行时插入的 `<span data-part="glide">`：横排是雾粉实心底，竖排是雾粉浅底。JS 加载之前当前项自己显示选中底。

## 运行时

- 点击条目把 `aria-current` 移过去（新的当前项沿用它原来的值，没有就写 `"true"`）。条目都能用 Tab 进入；焦点在条目上时 ←→ / ↑↓ / Home / End 移动焦点：按钮型条目同时设为当前项；链接只移动焦点，按 Enter 才打开（打开后的页面自己标当前项）。
- 选中底是遮罩式的：滑块里面是选中样式、外面是普通样式，滑到两项之间时一项被切成两半。用鼠标按住当前项可以把选中底拖到别的项上，松手即选中（和点击一样会发出 `bd-change`）。
- 当前项变化前，导航上发出可取消的 `bd-change`，`detail` 是 `{ value, item }`（`value` 依次取 `data-value`、`value` 属性、文字内容）；`preventDefault()` 就不切换。写 `data-bd-controlled` 时只发事件，由业务自己改 `aria-current`。
- 写 `data-spy` 时，指向页内锚点（`href="#…"`）的链接按滚动位置自动设为 `aria-current="location"`：越过视口 30% 高度的最后一节算当前，滚到底时最后一节算当前。本页左侧的「本页」目录就是这样写的：

```html
<nav
  class="bd-nav"
  data-orientation="vertical"
  data-density="compact"
  data-spy
  aria-label="本页目录"
>
  <p data-part="label">On this page</p>
  <a href="#overview" aria-current="location">概述</a>
  <a href="#prepare">准备工作</a>
  <a href="#dns">添加 DNS 记录</a>
  <a href="#dns-sub" data-level="2">子域名（推荐）</a>
  <a href="#https">签发 HTTPS 证书</a>
</nav>
```

## 对照

```html do
<nav class="bd-nav" data-orientation="vertical" aria-label="设置分区">
  <a href="#general" aria-current="true">常规</a>
  <a href="#members">成员</a>
  <a href="#notify">通知</a>
</nav>
```

```html dont
<article class="bd-tile">
  <nav class="bd-nav" data-orientation="vertical">
    <a href="#general" class="active">常规</a>
    <a href="#members">成员</a>
  </nav>
</article>
```

竖排导航本身就是格子，不要再套一层 `bd-tile`；当前项写 `aria-current`，不要用 `.active`；`<nav>` 写 `aria-label`。导航是「去哪里」：切换同一位置的面板用 [bd-tabs](components/tabs.md)，在一组选项里选一个值用 [bd-segmented](components/segmented.md)，表示层级位置用 [bd-breadcrumb](components/breadcrumb.md)。

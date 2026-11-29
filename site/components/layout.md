---
title: 带侧栏的布局
design: 外壳与构图
summary: 设置页、文章页的三栏：左边分区导航、中间一列格子、右边概览。导航和右栏随页面滚动吸顶；≤1280 去掉右栏，≤900 导航放到上面。
---

## 导航、主栏和右栏

`<div class="bd-layout">` 里依次放竖排导航 `bd-nav data-orientation="vertical"`、主栏 `<div data-part="main">` 和右栏 `<aside data-part="aside">`。列宽默认 196 / 弹性 / 300，各栏顶部对齐、按自己的内容高低。圆角像一行拼图：整体的四个外角和最左、最右两侧是 20，其余是 6。

```html canvas
<div class="bd-layout">
  <nav class="bd-nav" data-orientation="vertical" aria-label="设置分区">
    <a href="#" aria-current="true">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 7h-9" />
        <path d="M14 17H5" />
        <circle cx="17" cy="17" r="3" />
        <circle cx="7" cy="7" r="3" />
      </svg>
      常规
    </a>
    <a href="#">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
      成员
    </a>
    <a href="#">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10.268 21a2 2 0 0 0 3.464 0" />
        <path
          d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
        />
      </svg>
      通知
    </a>
  </nav>
  <div data-part="main">
    <article class="bd-tile">
      <header class="bd-head">
        <h2>常规</h2>
        <p>工作区的基础信息，对所有成员生效</p>
        <div data-part="end"><span data-part="tag">Workspace</span></div>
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
          <dd>ap-hk-01</dd>
        </div>
      </dl>
    </article>
    <article class="bd-tile">
      <header class="bd-head">
        <h2>通知</h2>
        <p>构建失败和账单提醒发送到哪里</p>
      </header>
      <dl class="bd-spec">
        <div>
          <dt>邮件</dt>
          <dd>billing@blora.dev</dd>
        </div>
        <div>
          <dt>Slack</dt>
          <dd>#ops</dd>
        </div>
      </dl>
    </article>
  </div>
  <aside data-part="aside">
    <article class="bd-tile">
      <header class="bd-head">
        <h2>套餐</h2>
        <p>团队版 · 按月付费</p>
      </header>
      <dl class="bd-spec">
        <div>
          <dt>成员</dt>
          <dd>12 / 15</dd>
        </div>
        <div>
          <dt>实例</dt>
          <dd>24</dd>
        </div>
      </dl>
    </article>
  </aside>
</div>
```

## 只有主栏和右栏

文章页、更新日志没有分区导航时，只写主栏和右栏，用 `--bd-columns` 改列宽。主栏没有带标题的格子（长文正文）时，右栏从 01 开始编号。≤1280 右栏去掉，主栏占满。

```html canvas
<div class="bd-layout" style="--bd-columns: minmax(0, 1fr) 300px">
  <div data-part="main">
    <article class="bd-tile">
      <header class="bd-head">
        <h2><code>v4.2.0</code><span>分支级环境变量</span></h2>
        <p>2026-11-24 发布 · 次版本</p>
        <div data-part="end"><span class="bd-pill" data-tone="blush">最新</span></div>
      </header>
      <p data-part="lead">
        每个分支的预览环境都可以有自己的变量和休眠策略，构建日志也可以全文搜索了。
      </p>
      <ul class="bd-tray">
        <li class="bd-item">
          <div><span>预览环境支持按分支覆盖环境变量</span><small>预览环境</small></div>
        </li>
        <li class="bd-item">
          <div><span>闲置 30 分钟自动休眠，休眠期间不计费</span><small>预览环境</small></div>
        </li>
      </ul>
    </article>
  </div>
  <aside data-part="aside">
    <article class="bd-tile">
      <header class="bd-head">
        <h2>订阅更新</h2>
        <p>每月一封，只有重要变化</p>
      </header>
      <ul class="bd-tray">
        <li class="bd-item">
          <div><span>次版本</span><small>新功能与改进</small></div>
          <span data-part="end">每月</span>
        </li>
        <li class="bd-item">
          <div><span>补丁版本</span><small>修复与安全更新</small></div>
          <span data-part="end">随时</span>
        </li>
      </ul>
    </article>
  </aside>
</div>
```

## 编号和窄屏

`bd-layout` 自己重新开始编号：主栏每个带标题的格子是一节（01、02…），右栏延续第一行（1B、1C…）。导航和右栏吸顶，跟着页面滚动停在顶部。

| 宽度  | 变化                                                                             |
| ----- | -------------------------------------------------------------------------------- |
| ≥1281 | 三栏；`--bd-columns` 生效                                                        |
| ≤1280 | 右栏隐藏；有导航时是 196 / 弹性两栏，没有导航时主栏占满；`--bd-columns` 不再生效 |
| ≤900  | 一栏：导航变成主栏上方的横向滚动条，不再吸顶                                     |

右栏在 ≤1280 会被隐藏，所以只放概览、目录这类辅助信息，不放只有那里才有的操作。整个布局要撑满页面剩余高度时写 `data-grow`。

## 写法

| 写在哪              | 写法                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| `<div>`             | `class="bd-layout"`，直接放在 [bd-page](components/page.md) 或视图里，代替一行拼图                    |
| 导航                | [bd-nav](components/nav.md) `data-orientation="vertical"`，可选；写 `data-spy` 时按滚动位置高亮当前节 |
| `data-part="main"`  | 主栏，一列格子；也可以放 [bd-mosaic](components/mosaic.md)                                            |
| `data-part="aside"` | 右栏 `<aside>`，可选，吸顶；≤1280 隐藏                                                                |
| `--bd-columns`      | 宽屏下的列宽，默认 `196px minmax(0, 1fr) 300px`                                                       |
| `data-grow`         | 撑满页面剩余高度                                                                                      |

## 对照

```html do
<div class="bd-layout">
  <nav class="bd-nav" data-orientation="vertical" data-spy aria-label="设置分区">
    <a href="#sec-general" aria-current="true">常规</a>
    <a href="#sec-members">成员</a>
  </nav>
  <div data-part="main">
    <article class="bd-tile">…常规…</article>
    <article class="bd-tile">…成员…</article>
  </div>
  <aside data-part="aside">…套餐概览…</aside>
</div>
```

```html dont
<section class="bd-mosaic" data-cols="3" style="--bd-columns: 196px 1fr 300px">
  <nav class="bd-nav" data-orientation="vertical" style="position: sticky; top: 12px">…</nav>
  <div>
    <article class="bd-tile">…常规…</article>
    <article class="bd-tile">…成员…</article>
  </div>
  <aside class="bd-tile">…</aside>
</section>
```

「导航 + 一列格子 + 概览」用 `bd-layout`，不要用拼图模拟：拼图会把三栏拉成一样高，窄屏下也不会去掉右栏、把导航放到上面，编号和圆角也不对。

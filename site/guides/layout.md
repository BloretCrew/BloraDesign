---
title: 构图
eyebrow: Guide
summary: 页面是一行一行的拼图，每行若干格子。同一行的格子装分量相当的内容；格子里不留超过 40px 的空白。
---

## 外壳

整个应用是 `bd-app`：左边胶囊形侧栏 `bd-rail`，右边页面 `bd-page`。页面最上面是顶栏 `bd-topbar`，然后是页头格 `bd-tile data-variant="page"`，再往下是一行一行的拼图。侧栏在 ≤1280 自动收起，≤900 变成横向导航条，不需要另写移动端导航。详见 [bd-app](components/app.md)、[bd-rail](components/rail.md)、[bd-topbar](components/topbar.md)。

```html
<div class="bd-app">
  <nav class="bd-rail" aria-label="主导航">…</nav>
  <main class="bd-page">
    <header class="bd-topbar">…</header>
    <header class="bd-tile" data-variant="page">
      <p data-part="eyebrow">Overview</p>
      <h1>总览</h1>
      <p>过去 7 天所有服务运行平稳。</p>
    </header>
    <section class="bd-mosaic" data-cols="3">…</section>
    <section class="bd-mosaic" data-cols="2">…</section>
  </main>
</div>
```

产品官网、落地页这类给访客从上往下读的页面不写外壳，写 `<main class="bd-page" data-width="site">`：最宽 1280、居中，页面分成几段，段与段之间留出空白，每段开头的标题直接放在画布上、上下空白一样。段里仍然是一行一行的拼图。详见 [bd-page · 官网类页面](components/page.md#官网类页面)。

## 拼图和格子

每一行是一个 `bd-mosaic`，`data-cols` 是列数（1–6），列宽比例用 `style="--bd-columns: …"`。格子之间 6px 细缝，圆角由拼图自动分配（外角 20、细缝两侧 6），不要自己写圆角。每个格子的标题行是 `bd-head`，编号（01、1B…）自动生成。

```html canvas
<section class="bd-mosaic" data-cols="2" style="--bd-columns: minmax(0, 1.6fr) minmax(0, 1fr)">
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
      <div>
        <dt>日志保留</dt>
        <dd>30 天</dd>
      </div>
    </dl>
    <footer data-part="foot">
      <p>12 月 1 日重置</p>
      <a data-part="link" href="#">查看账单</a>
    </footer>
  </article>
</section>
```

## 内容等量

**同一行的格子必须装分量相当的内容**：同一行里每个格子的内容组数量差不超过 1，最长列表的条目数不超过最短的 1.5 倍。同一行的格子会被拉成一样高，内容少的那个就会空出一大块。

不等量时按这个顺序处理，**不要**把列表或底色面板拉高去填：

1. **统一结构**：不等长的清单换成同一组字段（套餐卡都列同样 4 行规格，完整清单放进对比表）。
2. **改列数**：宽格子里的表单用 3 列、列表用 2 列（`bd-tray data-cols="2"`），让高格子变矮。
3. **改组合**：高格子旁边放两个上下叠放的矮格子（[bd-stack](components/stack.md)）。
4. **加收束元素**：在矮格子底部放有意义的结尾（合计、对比读数、主操作），写进 `<footer data-part="foot">`。
5. **改行**：实在无法等量，就把格子换到别的行，或单独成行。

```html canvas
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>告警规则</h2>
      <p>4 条规则，2 条已触发</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>CPU 超过 85%</span><small>持续 5 分钟</small></div>
        <span class="bd-pill" data-tone="rose">已触发</span>
      </li>
      <li class="bd-item">
        <div><span>内存超过 90%</span><small>持续 5 分钟</small></div>
        <span class="bd-pill">正常</span>
      </li>
      <li class="bd-item">
        <div><span>错误率超过 1%</span><small>持续 1 分钟</small></div>
        <span class="bd-pill" data-tone="rose">已触发</span>
      </li>
      <li class="bd-item">
        <div><span>延迟超过 800 ms</span><small>P95，持续 3 分钟</small></div>
        <span class="bd-pill">正常</span>
      </li>
    </ul>
  </article>
  <div class="bd-stack">
    <article class="bd-tile">
      <header class="bd-head">
        <h2>通知渠道</h2>
        <p>触发后同时发送</p>
      </header>
      <div class="bd-tray" data-flow="wrap">
        <span>邮件</span><span>Slack #ops</span><span>短信</span>
      </div>
    </article>
    <article class="bd-tile">
      <header class="bd-head">
        <h2>值班</h2>
        <p>本周</p>
      </header>
      <ul class="bd-tray">
        <li class="bd-item">
          <div><span>林舟</span><small>主值班 · 全天</small></div>
        </li>
      </ul>
      <footer data-part="foot">
        <p>下次交接：周一 10:00</p>
        <a data-part="link" href="#">排班表</a>
      </footer>
    </article>
  </div>
</section>
```

## 长度由数据决定的列表

事件、日志、动态、推送记录这类列表，条数由数据决定，没法和同一行的格子等量。不要把它和内容固定的格子并排去「凑高度」，按下面三种办法之一放：

- **单独成行**：`bd-mosaic data-cols="1"`；条目短时用 `bd-tray data-cols="2"` 排两列，让格子变矮。
- **顶部对齐**：一行里都是这类列表时写 `bd-mosaic data-align="start"`，底边参差，露出画布。
- **固定高度滚动**：放进 [bd-scroll](components/scroll.md)，和旁边的格子一样高，多出的部分滚动。

并排之前可以先估一下高度（桌面宽度）：标题行约 40，托盘里一行两行字的小格约 52、一行字约 40，收束行约 30，格子上下内边距共 32，格子里元素之间 10。两个格子估出来差 40 以上，就要改构图。

## 空白预算

任意格子里，最大的一段竖向空白**不超过 40px**（有底色的托盘、卡片、提示条整块算内容）。`blora check` 在 1380 / 1024 / 375 三个宽度下检查，超出就报错。空了就按上一节改构图，不要加装饰性的填充物。

- **铺满高度**（`bd-mosaic data-grow`）只给弹性内容用：图表、日程网格、可滚动列表、日志查看器。表单、规格、卡片行这类固定内容不铺满。
- **数据决定长度的内容**（看板列、筛选后的列表）用 `bd-mosaic data-align="start"`：顶部对齐、底边参差，参差露出的是画布，不算空白。
- **固定高度的滚动区域**用 [bd-scroll](components/scroll.md)，不计入空白预算；空列表用 [bd-empty](components/empty.md)。

## 间距和两端对齐

间距由组件决定，分五档：2（数值和备注）、4（托盘小格之间）、6（标题和说明）、10（格子内默认）、14（两个内容组之间）。格子里的每一横行最好有左右两端：标题行右边放操作或等宽标签（`bd-head` 的 `data-part="end"`），列表项右边放数值或状态。

一个格子里有两个以上内容组时，每组写成 `<section data-part="group">`：

```html preview
<section data-part="group">
  <header>生产环境</header>
  <ul class="bd-tray">
    <li class="bd-item">
      <div><span>web-edge-03</span><small>ap-sg-02</small></div>
      <span data-part="end">94%</span>
    </li>
    <li class="bd-item">
      <div><span>api-gateway</span><small>ap-hk-01</small></div>
      <span data-part="end">76%</span>
    </li>
  </ul>
</section>
<section data-part="group">
  <header>预览环境</header>
  <ul class="bd-tray">
    <li class="bd-item">
      <div><span>preview-209</span><small>feat/log-stream</small></div>
      <span data-part="end">12%</span>
    </li>
  </ul>
</section>
```

## 窄屏

拼图的列数随宽度自动减少：2、3 列在 ≤900 变成一列，4 列变成 2 × 2，5、6 列逐级减少。改成单列后重新检查空白：并排时等量，不代表上下排时就不空。设置页、文章页这类「左边导航 + 中间一列格子 + 右边概览」用 [bd-layout](components/layout.md)：≤1280 去掉右栏，≤900 导航放到上面。

完整的规则在 [DESIGN.md](DESIGN.md) 的 Layout 一节。

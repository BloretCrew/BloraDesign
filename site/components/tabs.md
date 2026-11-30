---
title: 页签
design: 页签、分页、导航、目录树、步骤条
summary: 在同一位置切换几块面板。托盘形，整组一块凹槽底，选中底是连续滑动的雾粉滑块；可以带关闭按钮。
---

## 切换面板

`role="tablist"` 里放 `role="tab"` 的按钮，每个页签用 `aria-controls` 指向自己的面板 `id`，面板写 `role="tabpanel"`。运行时按选中的页签切换面板的 `hidden`；首屏就给未选中的面板写上 `hidden`，加载时不会闪。真实页面里页签和面板就是靠 `id` 配对的；同一页有多组页签时，`id` 要写得能区分开（下面用 `tabs-demo-` 开头）。

```html preview
<div class="bd-tabs" role="tablist" aria-label="实例详情">
  <button type="button" role="tab" aria-selected="true" aria-controls="tabs-demo-overview">
    概览
  </button>
  <button type="button" role="tab" aria-selected="false" aria-controls="tabs-demo-network">
    网络
  </button>
  <button type="button" role="tab" aria-selected="false" aria-controls="tabs-demo-backup">
    备份
  </button>
</div>
<div role="tabpanel" id="tabs-demo-overview" aria-label="概览">
  <dl class="bd-spec">
    <div>
      <dt>区域</dt>
      <dd>亚太 · 香港</dd>
    </div>
    <div>
      <dt>规格</dt>
      <dd>4 vCPU / 8 GB</dd>
    </div>
    <div>
      <dt>创建于</dt>
      <dd>2026-10-02</dd>
    </div>
  </dl>
</div>
<div role="tabpanel" id="tabs-demo-network" aria-label="网络" hidden>
  <dl class="bd-spec">
    <div>
      <dt>公网地址</dt>
      <dd>203.0.113.24</dd>
    </div>
    <div>
      <dt>内网地址</dt>
      <dd>10.8.2.17</dd>
    </div>
    <div>
      <dt>带宽上限</dt>
      <dd>200 Mbps</dd>
    </div>
  </dl>
</div>
<div role="tabpanel" id="tabs-demo-backup" aria-label="备份" hidden>
  <dl class="bd-spec">
    <div>
      <dt>策略</dt>
      <dd>每日 03:00</dd>
    </div>
    <div>
      <dt>保留</dt>
      <dd>7 份</dd>
    </div>
    <div>
      <dt>最近一次</dt>
      <dd>今天 03:02</dd>
    </div>
  </dl>
</div>
```

## 可关闭的页签

页签里放 `<span data-part="close" aria-label="关闭 …">` 和一个 9 的叉号图标；页签文字包在 `<span>` 里。点叉号默认移除这个页签和它的面板，关掉的是当前页签时选中相邻的页签。

```html preview
<div class="bd-tabs" role="tablist" aria-label="打开的查询">
  <button type="button" role="tab" aria-selected="true" aria-controls="tabs-demo-q-errors">
    <span>错误日志</span
    ><span data-part="close" aria-label="关闭 错误日志"
      ><svg data-icon width="9" height="9" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" /></svg
    ></span>
  </button>
  <button type="button" role="tab" aria-selected="false" aria-controls="tabs-demo-q-latency">
    <span>P95 延迟</span
    ><span data-part="close" aria-label="关闭 P95 延迟"
      ><svg data-icon width="9" height="9" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" /></svg
    ></span>
  </button>
  <button type="button" role="tab" aria-selected="false" aria-controls="tabs-demo-q-deploys">
    <span>今日部署</span
    ><span data-part="close" aria-label="关闭 今日部署"
      ><svg data-icon width="9" height="9" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" /></svg
    ></span>
  </button>
</div>
<div role="tabpanel" id="tabs-demo-q-errors" aria-label="错误日志">
  <p>过去 1 小时 web-edge-03 共 12 条 5xx，集中在 /api/checkout。</p>
</div>
<div role="tabpanel" id="tabs-demo-q-latency" aria-label="P95 延迟" hidden>
  <p>P95 延迟 182 ms，比昨天同一时段低 9%。</p>
</div>
<div role="tabpanel" id="tabs-demo-q-deploys" aria-label="今日部署" hidden>
  <p>今天完成 6 次部署，其中 1 次在灰度阶段回滚。</p>
</div>
```

## 页头格里的页签

详情页把 概览 / 监控 / 日志 放在页头格（`bd-tile data-variant="page"`）的底部：这时页签没有托盘底，贴着页头左边缘，选中底换成雾粉浅底。下面的面板是整块内容（一行或几行拼图）。

```html canvas
<header class="bd-tile" data-variant="page">
  <p data-part="eyebrow">Instance detail</p>
  <h1>app-node-alpha</h1>
  <p>ap-hk-01 · 4 vCPU / 8 GB · 创建于 2026-10-02</p>
  <div class="bd-tabs" role="tablist" aria-label="实例详情">
    <button type="button" role="tab" aria-selected="true" aria-controls="tabs-demo-page-info">
      概览
    </button>
    <button type="button" role="tab" aria-selected="false" aria-controls="tabs-demo-page-metrics">
      监控
    </button>
    <button type="button" role="tab" aria-selected="false" aria-controls="tabs-demo-page-logs">
      日志
    </button>
  </div>
</header>
<section class="bd-mosaic" data-cols="1" role="tabpanel" id="tabs-demo-page-info" aria-label="概览">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>运行状态</h2>
      <p>最近 24 小时</p>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>可用率</dt>
        <dd>99.98%</dd>
      </div>
      <div>
        <dt>重启次数</dt>
        <dd>0</dd>
      </div>
    </dl>
  </article>
</section>
<section
  class="bd-mosaic"
  data-cols="1"
  role="tabpanel"
  id="tabs-demo-page-metrics"
  aria-label="监控"
  hidden
>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>资源用量</h2>
      <p>最近 24 小时峰值</p>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>CPU</dt>
        <dd>68%</dd>
      </div>
      <div>
        <dt>内存</dt>
        <dd>5.2 / 8 GB</dd>
      </div>
    </dl>
  </article>
</section>
<section
  class="bd-mosaic"
  data-cols="1"
  role="tabpanel"
  id="tabs-demo-page-logs"
  aria-label="日志"
  hidden
>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>最近日志</h2>
      <p>只显示警告和错误</p>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>10:42:07</dt>
        <dd>健康检查超时，已自动重试</dd>
      </div>
      <div>
        <dt>09:15:33</dt>
        <dd>磁盘使用率超过 80%</dd>
      </div>
    </dl>
  </article>
</section>
```

## 写法

| 写在哪 | 写法                                                                                                  |
| ------ | ----------------------------------------------------------------------------------------------------- |
| 容器   | `<div class="bd-tabs" role="tablist" aria-label="…">`                                                 |
| 页签   | 直接子元素 `<button type="button" role="tab" aria-controls="面板 id">`，选中项 `aria-selected="true"` |
| 面板   | `role="tabpanel"`，写 `id` 和 `aria-label`；未选中的面板首屏写 `hidden`                               |
| 关闭   | 页签里放 `<span data-part="close" aria-label="关闭 …">` + 9 的叉号图标，文字包在 `<span>` 里          |
| 页头格 | 放在 `bd-tile data-variant="page"` 的最后：去掉托盘底，选中底换成雾粉浅底                             |
| 状态   | 不可选的页签写 `disabled`，键盘和点击都会跳过它                                                       |

页签会自动换行，不出现横向滚动；页签多到要换行时，考虑改用 [bd-select](components/select.md) 或竖排的 [bd-nav](components/nav.md)。

## 运行时

- 点击页签把它选中，`aria-controls` 指向的面板显示，其余面板加上 `hidden`。整组只有选中的页签能用 Tab 进入，←→ / ↑↓ 移动并立即选中，Home / End 跳到第一个 / 最后一个。
- 选中底是遮罩式的：滑块里面是选中样式、外面是普通样式，滑到两项之间时一项被切成两半。用鼠标按住当前项可以把选中底拖到别的项上，松手即选中（和点击一样会发出 `bd-change`）。
- 选中变化前，页签组上发出可取消的 `bd-change`，`detail` 是 `{ value, item }`（`value` 依次取 `data-value`、`value` 属性、文字内容）；`preventDefault()` 就不切换。
- 点叉号发出可取消的 `bd-close`，`detail` 是 `{ item }`（要关闭的页签）；它不会同时触发切换。`preventDefault()` 就不关闭（比如先弹确认）。
- 组上写 `data-bd-controlled` 时，切换和关闭都只发事件，由业务自己改 `aria-selected`、移除页签。
- 后来加进去的页签从 0.85 倍弹出；首屏已有的页签不播放。

```html preview
<div class="bd-tabs" role="tablist" aria-label="SQL 查询" data-demo="sql-tabs">
  <button type="button" role="tab" aria-selected="true" aria-controls="tabs-demo-sql-1">
    <span>查询 1</span
    ><span data-part="close" aria-label="关闭 查询 1"
      ><svg data-icon width="9" height="9" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" /></svg
    ></span>
  </button>
</div>
<div role="tabpanel" id="tabs-demo-sql-1" aria-label="查询 1" data-demo="sql-panel">
  <p>查询 1：最近 7 天每个区域的新增实例数。</p>
</div>
<button type="button" class="bd-button" data-variant="ghost" data-demo="sql-new">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
  <span>新建查询</span>
</button>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';
  const tabs = document.querySelector('[data-demo="sql-tabs"]');
  const first = document.querySelector('[data-demo="sql-panel"]');
  const add = document.querySelector('[data-demo="sql-new"]');
  let n = 1;
  add.addEventListener('click', () => {
    n += 1;
    const tab = tabs.querySelector('[role="tab"]').cloneNode(true);
    const panel = first.cloneNode(true);
    const name = `查询 ${n}`;
    tab.setAttribute('aria-controls', `tabs-demo-sql-${n}`);
    tab.setAttribute('aria-selected', 'false');
    tab.querySelector('span').textContent = name;
    tab.querySelector('[data-part="close"]').setAttribute('aria-label', `关闭 ${name}`);
    panel.id = `tabs-demo-sql-${n}`;
    panel.setAttribute('aria-label', name);
    panel.querySelector('p').textContent = `${name}：还没有写 SQL。`;
    tabs.append(tab);
    add.before(panel);
    tab.click();
  });
  tabs.addEventListener('bd-close', (e) => {
    if (tabs.querySelectorAll('[role="tab"]').length === 1) {
      e.preventDefault();
      toast('至少保留一个查询');
    }
  });
</script>
```

## 对照

```html do
<div class="bd-tabs" role="tablist" aria-label="实例详情">
  <button type="button" role="tab" aria-selected="true" aria-controls="pane-info">概览</button>
  <button type="button" role="tab" aria-selected="false" aria-controls="pane-logs">日志</button>
</div>
<div role="tabpanel" id="pane-info" aria-label="概览">
  <p>ap-hk-01 · 4 vCPU / 8 GB</p>
</div>
<div role="tabpanel" id="pane-logs" aria-label="日志" hidden>
  <p>10:42:07 健康检查超时，已自动重试</p>
</div>
```

```html dont
<div class="bd-tabs">
  <button class="active" onclick="showPane('info')">概览</button>
  <button onclick="showPane('logs')">日志</button>
</div>
```

页签写 `role="tab"` + `aria-selected` + `aria-controls`，面板的显示隐藏交给运行时，不要加 `.active`、不要自己写切换函数。分段控件是「选一个值」（时间范围、筛选），页签是「换一块面板」，导航是「去别的地方」：要换面板就用 `bd-tabs`；跳到别的页面用 [bd-nav](components/nav.md)。

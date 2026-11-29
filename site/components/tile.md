---
title: 格子
design: 空白预算（可检查）
summary: 所有内容的承载面：白底、20 圆角、16 / 18 内边距，里面的东西竖向排开、间距 10。标题行是 `bd-head`，收束行 `data-part="foot"` 贴在底部。
---

## 标题、内容和收束行

一个格子从上往下是：标题行 [bd-head](components/head.md)、一个或几个内容组、可选的收束行 `<footer data-part="foot">`。收束行固定在格子底部，两端对齐：左边一行说明 `<p>` 或一组按钮 `data-part="actions"`，右边是等宽标签 `data-part="tag"` 或文字链接 `<a data-part="link">`。收束行必须是真实信息（合计、对比、主操作），不是装饰。

```html canvas
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>本月费用</h2>
      <p>11 月 1 日 – 30 日</p>
      <div data-part="end"><span data-part="tag">MTD · 3 ITEMS</span></div>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>计算</span><small>24 个实例 · 按秒计费</small></div>
        <span data-part="end">¥1,420.00</span>
      </li>
      <li class="bd-item">
        <div><span>带宽</span><small>出网 973 GB</small></div>
        <span data-part="end">¥486.60</span>
      </li>
      <li class="bd-item">
        <div><span>存储</span><small>对象存储 1.4 TB</small></div>
        <span data-part="end">¥278.00</span>
      </li>
    </ul>
    <footer data-part="foot">
      <p>预计月底 ¥2,184.60</p>
      <a data-part="link" href="#">查看明细</a>
    </footer>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>待审批部署</h2>
      <p>需要管理员确认后上线</p>
      <div data-part="end"><span class="bd-pill" data-tone="blush">2 个</span></div>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>api-gateway</span><small>release/4.2 · 周言</small></div>
        <span data-part="end">10:24</span>
      </li>
      <li class="bd-item">
        <div><span>web-edge-03</span><small>main · 林舟</small></div>
        <span data-part="end">09:52</span>
      </li>
      <li class="bd-item">
        <div><span>worker-02</span><small>hotfix/log · 陈一</small></div>
        <span data-part="end">昨天</span>
      </li>
    </ul>
    <footer data-part="foot">
      <div data-part="actions">
        <button type="button" class="bd-button" data-variant="primary">全部批准</button>
        <button type="button" class="bd-button" data-variant="ghost">逐个查看</button>
      </div>
      <span data-part="tag">3 PENDING</span>
    </footer>
  </article>
</section>
```

## 说明段落和导语

格子里的说明段落直接写 `<p>`（13 号、说明墨色）；导语写 `<p data-part="lead">`，稍大一号，行宽有上限。收束行写 `data-variant="tint"` 时是一条浅底说明条：只有说明和标签时只占一行，说明太长就省略。

```html canvas
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>预览环境自动休眠</h2>
      <p>v4.2 新功能</p>
    </header>
    <p data-part="lead">闲置 30 分钟的预览环境会自动休眠，休眠期间不计费，首个请求 2 秒内唤醒。</p>
    <p>生产环境不受影响。需要常驻的预览环境可以在实例设置里关闭休眠。</p>
    <footer data-part="foot" data-variant="tint">
      <p>团队版和企业版默认开启</p>
      <span data-part="tag">PREVIEW</span>
    </footer>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>日志保留</h2>
      <p>团队版 · 30 天</p>
    </header>
    <p data-part="lead">超过保留期的构建日志和运行日志会被删除，删除前 3 天发邮件提醒。</p>
    <p>需要更长的保留期时，可以把日志转存到自己的对象存储。</p>
    <footer data-part="foot" data-variant="tint">
      <p>下次清理：12 月 2 日</p>
      <button type="button" class="bd-button" data-variant="elevated" data-size="sm">
        设置转存
      </button>
    </footer>
  </article>
</section>
```

## 可点的格子

整个格子是一个入口时写 `<a class="bd-tile">`：悬停时整格变成浅底。用在分类卡、上一篇 / 下一篇这类同排的卡片上，这一行通常写 `data-index="none"` 不编号。

```html canvas
<nav class="bd-mosaic" data-cols="2" data-index="none" aria-label="上一篇和下一篇">
  <a class="bd-tile" href="#">
    <header class="bd-head">
      <h2>配置自定义域名</h2>
      <p>上一篇 · 域名与证书</p>
    </header>
  </a>
  <a class="bd-tile" href="#">
    <header class="bd-head">
      <h2>设置预算上限</h2>
      <p>下一篇 · 账单与套餐</p>
    </header>
  </a>
</nav>
```

## 步骤卡

`data-variant="step"` 是自带序号的卡片：`<span data-part="index">` 是 24px 圆形序号，`data-state="current"` 雾粉、`"done"` 暖杏并放对勾图标；旁边的 `<header>` 放标题和状态标签，下面一段说明和收束行。同排的步骤卡写 `data-index="none"`，不叠加格子编号。

```html canvas
<section class="bd-mosaic" data-cols="3" data-index="none">
  <article class="bd-tile" data-variant="step" data-state="done">
    <span data-part="index">
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
    <header>
      <h3>连接代码仓库</h3>
      <span class="bd-pill" data-tone="sand">已完成</span>
    </header>
    <p>已关联 GitHub 组织 blora-labs，推送到 main 会自动构建。</p>
    <footer data-part="foot">
      <span>11 月 20 日完成</span>
      <button type="button" class="bd-button" data-variant="ghost" data-size="sm">管理仓库</button>
    </footer>
  </article>
  <article class="bd-tile" data-variant="step" data-state="current">
    <span data-part="index">2</span>
    <header>
      <h3>创建实例</h3>
      <span class="bd-pill" data-tone="blush">进行中</span>
    </header>
    <p>选择区域和规格，大约 40 秒即可就绪，之后每次推送滚动更新。</p>
    <footer data-part="foot">
      <span>约 1 分钟</span>
      <button type="button" class="bd-button" data-variant="blush" data-size="sm">去创建</button>
    </footer>
  </article>
  <article class="bd-tile" data-variant="step">
    <span data-part="index">3</span>
    <header>
      <h3>绑定自定义域名</h3>
      <span class="bd-pill">待开始</span>
    </header>
    <p>添加一条 CNAME 记录，HTTPS 证书会自动签发并按时续期。</p>
    <footer data-part="foot">
      <span>需要 DNS 权限</span>
      <button type="button" class="bd-button" data-variant="ghost" data-size="sm">查看指南</button>
    </footer>
  </article>
</section>
```

## 指标格

`data-variant="metric"` 是一格一个大号读数：`<p data-part="label">` 标签、`<p data-part="value">` 数值（单位写 `<small>`）、`<p data-part="foot">` 说明（变化量写 `<span data-part="delta">`，变坏时加 `data-tone="rose"`）。右上角放一个图标底 `<span data-part="icon">`（可加 `data-tone="blush|sand|rose"`），表示比例时换成 [bd-ring](components/ring.md)。四个一行放进 `bd-mosaic data-cols="4"`，手机上是 2 × 2。

```html canvas
<section class="bd-mosaic" data-cols="4">
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">正在触发</p>
    <span data-part="icon" data-tone="rose"
      ><svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" /></svg
    ></span>
    <p data-part="value">3</p>
    <p data-part="foot"><span data-part="delta" data-tone="rose">+2</span>比一小时前</p>
  </article>
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">平均延迟</p>
    <span data-part="icon" data-tone="sand"
      ><svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg
    ></span>
    <p data-part="value">11.8<small>ms</small></p>
    <p data-part="foot"><span data-part="delta">↓ 1.2 ms</span>较上周</p>
  </article>
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">在线实例</p>
    <span data-part="icon"
      ><svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" /></svg
    ></span>
    <p data-part="value">24</p>
    <p data-part="foot"><span data-part="delta">+2</span>本周新增</p>
  </article>
  <article class="bd-tile" data-variant="metric">
    <p data-part="label">本月费用</p>
    <div class="bd-ring" aria-label="预算使用率" aria-valuenow="68" aria-valuemax="100"></div>
    <p data-part="value">¥3,420</p>
    <div data-part="foot">
      <div class="bd-progress" aria-label="预算使用率" aria-valuenow="68"></div>
      <span>预算 ¥5,000 · 已用 68%</span>
    </div>
  </article>
</section>
```

## 写法

| 写在哪                         | 写法                                                                                                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<article>`、`<header>`、`<a>` | `class="bd-tile"`，放在 [bd-mosaic](components/mosaic.md)、[bd-stack](components/stack.md) 或 [bd-layout](components/layout.md) 里                                            |
| `data-variant`                 | `page` 页头格（见 [bd-page](components/page.md)）、`step` 步骤卡、`metric` 指标格（见 [bd-stats](components/stats.md)）、`alert` 提醒格（见 [bd-alert](components/alert.md)） |
| `data-density`                 | `compact`：左右内边距 12；也可以写在任意祖先上                                                                                                                                |
| 标题行                         | [bd-head](components/head.md)                                                                                                                                                 |
| `<p>`                          | 说明段落；`<p data-part="lead">` 是导语                                                                                                                                       |
| `data-part="actions"`          | 一组按钮，直接放在格子里或收束行里                                                                                                                                            |
| `data-part="foot"`             | 收束行，贴底、两端对齐；`data-variant="tint"` 浅底说明条，`data-align="start"` 左对齐排开                                                                                     |
| 收束行里                       | 左：`<p>`（可带 13px 图标）、`data-part="actions"`、`<span>`；右：`data-part="tag"`、`<a data-part="link">`、分页                                                             |
| `data-grow`                    | 写在格子的孩子上：图表、时间网格、滚动视口跟着格子长高                                                                                                                        |
| 角落几何线                     | 格子里放一个 [bd-corner](components/corner.md)                                                                                                                                |

格子用容器查询判断自己的宽度：托盘、表单会按格子宽度换列数，不看窗口宽度。≤640 时内边距统一 16、内部间距 12。收束元素本身是一个组件（上传区、步骤条）时，直接在组件上写 `data-part="foot"`。

## 对照

```html do
<article class="bd-tile">
  <header class="bd-head">
    <h2>本月费用</h2>
    <p>11 月 1 日 – 30 日</p>
  </header>
  <dl class="bd-spec">…</dl>
  <footer data-part="foot">
    <p>预计月底 ¥2,184.60</p>
    <a data-part="link" href="#">查看明细</a>
  </footer>
</article>
```

```html dont
<article class="bd-tile" style="padding: 24px; border: 1px solid #e5e7eb">
  <h2>本月费用</h2>
  <dl class="bd-spec" style="flex: 1">…</dl>
  <div style="margin-top: 40px"></div>
  <div class="footer">预计月底 ¥2,184.60</div>
</article>
```

内边距和间距由格子决定，不画描边；标题写在 `bd-head` 里才有编号；不要拉伸内容去填高度，也不要用空 `div` 占位，矮了就按 [构图](guides/layout.md) 调整组合，收束行写 `data-part="foot"`。

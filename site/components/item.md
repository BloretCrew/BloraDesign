---
title: 条目
summary: 托盘小格里的一行：左边图标、头像或圆点，中间名称和说明，右边等宽数值、时间、状态或操作。资源、动态、成员、开关、排行、时间线都用它。
---

## 名称、说明和数值

最常见的一行：左边 32px 图标底 `<span data-part="icon">`（可加 `data-tone`，也可以放 1–2 个等宽字母），中间 `<div><strong>名称</strong><small>说明</small></div>`，右边 `<span data-part="end">` 是等宽数值。放在 [bd-tray](components/tray.md) 里时，图标底自动变成和小格同心的 7 圆角。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span data-part="icon" data-tone="blush">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2v20" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    </span>
    <div><strong>计算实例</strong><small>24 台 · 按小时计费</small></div>
    <span data-part="end">¥1,842.60</span>
  </li>
  <li class="bd-item">
    <span data-part="icon" data-tone="sand">Go</span>
    <div><strong>构建</strong><small>412 分钟 · 超出 0 分钟</small></div>
    <span data-part="end">¥164.60</span>
  </li>
  <li class="bd-item">
    <span data-part="icon">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5V19A9 3 0 0 0 21 19V5" />
        <path d="M3 12A9 3 0 0 0 21 12" />
      </svg>
    </span>
    <div><strong>存储与备份</strong><small>320 GB · 每日快照</small></div>
    <span data-part="end">¥137.80</span>
  </li>
</ul>
```

## 动态

第一行写 `<p>` 时是普通字重，用 `<b>` 强调主语，适合动态、审计日志；右边放 `<time>`。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span data-part="icon" data-tone="rose">
      <svg data-icon width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
    </span>
    <div>
      <p><b>web-edge-03</b> CPU 持续高于 90%</p>
      <small>ap-sg-02 · 自动扩容已排队</small>
    </div>
    <time>8 分钟前</time>
  </li>
  <li class="bd-item">
    <span data-part="icon" data-tone="sand">
      <svg data-icon width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
    <div>
      <p><b>api-gateway-01</b> 部署成功</p>
      <small>提交 <code>a3f9c21</code> · 用时 48 秒</small>
    </div>
    <time>32 分钟前</time>
  </li>
  <li class="bd-item">
    <span data-part="icon" data-tone="blush">
      <svg data-icon width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </span>
    <div>
      <p><b>林舟</b> 加入了工作区</p>
      <small>角色：开发者 · 由宋晴邀请</small>
    </div>
    <time>2 小时前</time>
  </li>
</ul>
```

## 成员和操作

左边放 [bd-avatar](components/avatar.md)，右边放状态 [bd-pill](components/pill.md) 和一颗小号图标按钮。有的行没有操作时，用 `<span data-part="slot">` 占住按钮的位置，各行的状态标签才能对齐。名称里次要的部分写 `<span data-part="muted">`。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span class="bd-avatar" data-tone="sand">RH</span>
    <div>
      <strong>Rhedar <span data-part="muted">（你）</span></strong>
      <small>rhedar@blora.dev</small>
    </div>
    <span class="bd-pill" data-tone="blush" data-dot>所有者</span>
    <span data-part="slot"></span>
  </li>
  <li class="bd-item">
    <span class="bd-avatar" data-tone="blush">LZ</span>
    <div><strong>林舟</strong><small>lin.zhou@blora.dev</small></div>
    <span class="bd-pill" data-dot>开发者</span>
    <button
      type="button"
      class="bd-button"
      data-variant="ghost"
      data-shape="icon"
      data-size="sm"
      aria-label="林舟的更多操作"
    >
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
        <circle cx="5" cy="12" r="1" />
      </svg>
    </button>
  </li>
  <li class="bd-item">
    <span class="bd-avatar">?</span>
    <div>
      <strong data-part="muted">chen.yu@blora.dev</strong>
      <small>邀请已发送 · 3 天后过期</small>
    </div>
    <span class="bd-pill" data-tone="sand">待接受</span>
    <button
      type="button"
      class="bd-button"
      data-variant="ghost"
      data-shape="icon"
      data-size="sm"
      aria-label="重新发送邀请"
    >
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
      </svg>
    </button>
  </li>
</ul>
```

## 设置项

第一行写 `<span>` 是设置项标题（可以换行），说明在下面；右边放 [bd-switch](components/switch.md)。

```html preview
<div class="bd-tray">
  <div class="bd-item">
    <div><span>推送后自动部署</span><small>main 分支有新提交时构建并发布到生产环境</small></div>
    <button
      type="button"
      class="bd-switch"
      role="switch"
      aria-checked="true"
      aria-label="推送后自动部署"
    ></button>
  </div>
  <div class="bd-item">
    <div><span>为拉取请求生成预览</span><small>每个 PR 一个独立地址，合并后自动回收</small></div>
    <button
      type="button"
      class="bd-switch"
      role="switch"
      aria-checked="true"
      aria-label="为拉取请求生成预览"
    ></button>
  </div>
  <div class="bd-item">
    <div><span>失败时通知所有成员</span><small>默认只通知触发部署的人</small></div>
    <button
      type="button"
      class="bd-switch"
      role="switch"
      aria-checked="false"
      aria-label="失败时通知所有成员"
    ></button>
  </div>
</div>
```

## 用量和排行

右边放 96 宽的 [bd-progress](components/progress.md)，后面跟一个 `data-part="end"` 百分比，各行的进度条和百分比自动对齐成两列。排行用 `<span data-part="index">01</span>` 做行首序号。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span data-part="index">01</span>
    <div><strong>ap-hk-01</strong><small>亚太 · 香港</small></div>
    <span class="bd-progress" aria-label="ap-hk-01 流量占比" aria-valuenow="46"></span>
    <span data-part="end">46%</span>
  </li>
  <li class="bd-item">
    <span data-part="index">02</span>
    <div><strong>ap-sg-02</strong><small>亚太 · 新加坡</small></div>
    <span class="bd-progress" aria-label="ap-sg-02 流量占比" aria-valuenow="31"></span>
    <span data-part="end">31%</span>
  </li>
  <li class="bd-item">
    <span data-part="index">03</span>
    <div><strong>ap-tyo-02</strong><small>亚太 · 东京</small></div>
    <span class="bd-progress" aria-label="ap-tyo-02 流量占比" aria-valuenow="8"></span>
    <span data-part="end">8%</span>
  </li>
</ul>
```

## 数值和变化量

数值后面可以跟一个变化量 `<span data-part="delta">+12%</span>`：暖杏浅底的小块，和[指标格](components/stats.md)里的变化量同一个样式。变坏的写 `data-tone="rose"`（流失、延迟上升）；是好是坏由业务决定，不看正负号。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <div><strong>小红书 · 种草笔记</strong><small>访客 → 下单</small></div>
    <span data-part="end">4.8%</span>
    <span data-part="delta">+0.6 pt</span>
  </li>
  <li class="bd-item">
    <div><strong>搜索广告</strong><small>访客 → 下单</small></div>
    <span data-part="end">3.1%</span>
    <span data-part="delta">+0.2 pt</span>
  </li>
  <li class="bd-item">
    <div><strong>短信召回</strong><small>访客 → 下单</small></div>
    <span data-part="end">1.2%</span>
    <span data-part="delta" data-tone="rose">−0.4 pt</span>
  </li>
</ul>
```

## 可点的整行

整行进入详情时用 `<a class="bd-item">` 或 `<button class="bd-item">`（托盘写成 `<div>`），末尾放 `<svg data-icon data-part="go">` 箭头。悬停时名称变成雾粉墨色、箭头右移 2px，小格不换底色。

```html preview
<div class="bd-tray">
  <a class="bd-item" href="#">
    <span data-part="icon" data-tone="blush" data-size="lg">
      <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="M10 9H8" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
      </svg>
    </span>
    <div><strong>快速上手文档</strong><small>10 分钟了解核心概念</small></div>
    <svg data-icon data-part="go" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </a>
  <a class="bd-item" href="#">
    <span data-part="icon" data-tone="sand" data-size="lg">
      <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="18" height="7" x="3" y="3" rx="1" />
        <rect width="9" height="7" x="3" y="14" rx="1" />
        <rect width="5" height="7" x="16" y="14" rx="1" />
      </svg>
    </span>
    <div><strong>示例仓库</strong><small>Next.js、Go、Django 等 24 个</small></div>
    <svg data-icon data-part="go" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </a>
  <a class="bd-item" href="#">
    <span data-part="icon" data-tone="rose" data-size="lg">
      <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    </span>
    <div><strong>社区与支持</strong><small>工作日 2 小时内回复</small></div>
    <svg data-icon data-part="go" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </a>
</div>
```

## 时间线

时间线也进托盘：行首是带底色的 `<span data-part="dot" data-tone>`，先后顺序用时间标签表达，不画连接线。说明要换行时整行写 `data-align="start"`（顶部对齐），允许换行的那一行写 `data-wrap`。

```html preview
<ol class="bd-tray">
  <li class="bd-item" data-align="start">
    <span data-part="dot" data-tone="sand"></span>
    <div>
      <strong>发布到生产环境</strong>
      <small data-wrap>api-gateway-01 灰度 10% → 100%，期间错误率保持在 0.02% 以下</small>
    </div>
    <time>14:32</time>
  </li>
  <li class="bd-item" data-align="start">
    <span data-part="dot" data-tone="blush"></span>
    <div>
      <strong>预览环境验收</strong>
      <small data-wrap>宋晴确认账单页改动，评审意见 3 条已全部处理</small>
    </div>
    <time>11:05</time>
  </li>
  <li class="bd-item" data-align="start">
    <span data-part="dot"></span>
    <div>
      <strong>构建完成</strong>
      <small data-wrap>提交 a3f9c21 · 用时 48 秒</small>
    </div>
    <time>10:47</time>
  </li>
</ol>
```

## 写法

| 位置         | 写法                                                                                                                                                                                |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 容器         | `class="bd-item"`，一般是 `<li>`；整行可点时用 `<a>` / `<button>`                                                                                                                   |
| 左           | `<span data-part="icon" data-tone>`（32px，`data-size="lg"` 36px）、`bd-avatar`、`<span data-part="dot" data-tone>`、`<span data-part="index">`，或一个不带底色的 `<svg data-icon>` |
| 中           | `<div><strong>名称</strong><small>说明</small></div>`；第一行也可以是 `<p>`（动态，`<b>` 强调）或 `<span>`（设置项）                                                                |
| 右           | `<span data-part="end">` 等宽数值、`<time>`、`bd-pill`、`bd-progress`（96 宽）、按钮、`bd-switch`                                                                                   |
| 右           | `<span data-part="delta">` 变化量，跟在数值后面；变坏的写 `data-tone="rose"`                                                                                                        |
| 右           | `<svg data-icon data-part="go">` 进入箭头；`<span data-part="slot">` 按钮占位                                                                                                       |
| `data-tone`  | 图标底、圆点：`blush` `sand` `rose`；不写是中性                                                                                                                                     |
| `data-align` | `start`：多行条目顶部对齐；可换行的那一行写 `data-wrap`                                                                                                                             |
| 文字         | `<span data-part="muted">` 次要部分；`<code>` 行内等宽小块（配置项、提交号）                                                                                                        |

条目可以单独使用，但三条及以上同类条目要放进 [bd-tray](components/tray.md)。图例、日程条目里的 8px 实心色点写 `<span data-part="swatch" data-tone>`，见 [bd-legend](components/legend.md)。

## 对照

```html do
<a class="bd-item" href="#">
  <span data-part="icon" data-tone="blush">N</span>
  <div><strong>Next.js 应用</strong><small>SSR · 边缘缓存</small></div>
  <span data-part="end">1.2k 次</span>
</a>
```

```html dont
<a class="bd-item bd-tray" href="#">
  <span class="icon blush">N</span>
  <strong>Next.js 应用</strong>
  <small>SSR · 边缘缓存</small>
  <span style="margin-left: auto">1.2k 次</span>
</a>
```

名称和说明要包在一个无类名的 `<div>` 里，才会撑开并在过长时省略；部位用 `data-part`、色调用 `data-tone`，不拼类名；一个元素只写一个 `bd-` 类。

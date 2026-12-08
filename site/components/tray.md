---
title: 托盘
design: 托盘（Tray）
summary: 凹槽底的容器，里面每个直接子元素是一个白色小格。同一个格子里有三条及以上同类条目时，就放进托盘。
---

## 基本用法

托盘是 tray 底色、12 圆角、5 内缩；每个直接子元素自动变成白色小格（7 圆角，小格之间 4px）。小格里通常放一行 [bd-item](components/item.md)：左边是名称，右边是等宽数值。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span data-part="icon" data-tone="blush">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" />
      </svg>
    </span>
    <div><strong>api-gateway-01</strong><small>ap-hk-01 · 4 vCPU / 8 GB</small></div>
    <span data-part="end">42%</span>
  </li>
  <li class="bd-item">
    <span data-part="icon" data-tone="sand">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" />
      </svg>
    </span>
    <div><strong>web-edge-03</strong><small>ap-sg-02 · 2 vCPU / 4 GB</small></div>
    <span data-part="end">91%</span>
  </li>
  <li class="bd-item">
    <span data-part="icon">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5V19A9 3 0 0 0 21 19V5" />
        <path d="M3 12A9 3 0 0 0 21 12" />
      </svg>
    </span>
    <div><strong>pg-main</strong><small>ap-hk-01 · PostgreSQL 16</small></div>
    <span data-part="end">27%</span>
  </li>
</ul>
```

## 分栏

`data-cols="2"`、`"3"`、`"4"` 把小格排成固定列数，≤640 都变成一列（页面模式需要手机上保留两列时自己覆盖，如日程的图例）；`data-cols="auto"` 跟着格子宽度走，格子够宽（≥ 660）时两列，否则一列。列表很长、格子又很宽时，用分栏让格子变矮。

```html preview
<div class="bd-tray" data-cols="2">
  <button type="button" class="bd-item">
    <span data-part="icon">N</span>
    <div><strong>Next.js 应用</strong><small>SSR · 边缘缓存</small></div>
    <span data-part="end">1.2k 次</span>
  </button>
  <button type="button" class="bd-item">
    <span data-part="icon" data-tone="sand">Go</span>
    <div><strong>Go API 服务</strong><small>Gin · PostgreSQL</small></div>
    <span data-part="end">860 次</span>
  </button>
  <button type="button" class="bd-item">
    <span data-part="icon" data-tone="blush">Py</span>
    <div><strong>Django 后台</strong><small>Celery 任务队列 · Redis</small></div>
    <span data-part="end">540 次</span>
  </button>
  <button type="button" class="bd-item">
    <span data-part="icon" data-tone="rose">S</span>
    <div><strong>静态站点</strong><small>Astro · 全球 CDN</small></div>
    <span data-part="end">2.3k 次</span>
  </button>
</div>
```

## 横排短块

只装短小块（热门搜索词、筛选块）时写 `data-flow="wrap"`：小格横排、自动换行，每块 28 高；里面是 `<button>` 或 `<a>` 时，悬停变成雾粉浅底。块可以按下（多选筛选）或单选（时间段）时，见[选择块](components/chips.md)。

```html preview
<div class="bd-tray" data-flow="wrap">
  <button type="button">自定义域名</button>
  <button type="button">环境变量</button>
  <button type="button">回滚部署</button>
  <button type="button">构建缓存</button>
  <button type="button"><code>BLORA_DEPLOY_HOOK_SECRET</code></button>
</div>
```

## 分组

格子里有几组托盘时，每组写成 `<div data-part="group">`：`<header>` 是托盘上方的小标签，右边可以放一个轻量操作；组与组之间自动拉开 14px。

```html preview
<div data-part="group">
  <header>生产环境 <span data-part="tag">3 个实例</span></header>
  <ul class="bd-tray" data-density="compact">
    <li class="bd-item">
      <div><strong>api-gateway-01</strong></div>
      <span data-part="end">ap-hk-01</span>
    </li>
    <li class="bd-item">
      <div><strong>web-edge-03</strong></div>
      <span data-part="end">ap-sg-02</span>
    </li>
    <li class="bd-item">
      <div><strong>pg-main</strong></div>
      <span data-part="end">ap-hk-01</span>
    </li>
  </ul>
</div>
<div data-part="group">
  <header>预览环境 <span data-part="tag">1 个实例</span></header>
  <ul class="bd-tray" data-density="compact">
    <li class="bd-item">
      <div><strong>preview-feat-billing</strong></div>
      <span data-part="end">ap-tyo-02</span>
    </li>
  </ul>
</div>
```

## 可选中的小格

小格写成 `role="option"`（外层 `role="listbox"`），或者是包着复选框的 `<label>` 时，整格可点：悬停浮起一点，选中的小格整格雾粉浅底、去掉投影。选中状态由业务写 `aria-selected`，复选框是勾选状态本身。每格是一个带价格、说明的选项（套餐、方案）时，见[选项卡片](components/cards.md)。

```html preview
<div class="bd-tray" role="listbox" aria-label="通知渠道">
  <div class="bd-item" role="option" aria-selected="true">
    <div><strong>邮件</strong><small>rhedar@blora.dev</small></div>
    <span data-part="end">默认</span>
  </div>
  <div class="bd-item" role="option" aria-selected="false">
    <div><strong>企业微信</strong><small>Blora 运维群</small></div>
    <span data-part="end">已连接</span>
  </div>
  <div class="bd-item" role="option" aria-selected="false">
    <div><strong>Webhook</strong><small>hooks.blora.dev/alerts</small></div>
    <span data-part="end">未验证</span>
  </div>
</div>
```

## 写法

| 写在哪         | 写法                                                                               |
| -------------- | ---------------------------------------------------------------------------------- |
| 容器           | `class="bd-tray"`，`<ul>` / `<div>` 都可以；每个直接子元素是一个小格               |
| `data-cols`    | `2` `3` `4` 固定列数；`auto` 格子 ≥ 660 时两列                                     |
| `data-flow`    | `wrap`：横排短块，自动换行，每块 28 高                                             |
| `data-density` | `compact`：小格 7 / 10 内边距、至少 32 高（规格行、表格行）；也可以写在外层容器上  |
| 小格           | 一般是 [bd-item](components/item.md)；也可以是 `bd-empty`（空列、清空的收件箱）    |
| 可选中         | 小格写 `role="option" aria-selected`，或 `<label>` 包住 `.bd-checkbox`             |
| 分组           | `<div data-part="group"><header>分组名</header><div class="bd-tray">…</div></div>` |

规格（标签 — 值）用 [bd-spec](components/spec.md)，它本身就是托盘语法；对比表、DNS 记录用 [托盘表格](components/table.md)。一两条同类条目不需要托盘。

## 对照

```html do
<ul class="bd-tray">
  <li class="bd-item">
    <div><strong>构建</strong><small>本月已用</small></div>
    <span data-part="end">412 / 1,000 分钟</span>
  </li>
  <li class="bd-item">
    <div><strong>出网流量</strong><small>本月已用</small></div>
    <span data-part="end">86 / 200 GB</span>
  </li>
  <li class="bd-item">
    <div><strong>日志存储</strong><small>保留 7 天</small></div>
    <span data-part="end">3.2 GB</span>
  </li>
</ul>
```

```html dont
<ul class="bd-tray" style="flex: 1">
  <li><div class="bd-tray">构建 412 分钟</div></li>
  <li style="border-bottom: 1px solid #eee">出网流量 86 GB</li>
  <li class="active">日志存储 3.2 GB</li>
</ul>
```

托盘不拉伸去填格子的空白，也不套第二层托盘；小格之间靠 4px 缝隔开，不画分隔线；选中用 `aria-selected`，不用 `.active`。

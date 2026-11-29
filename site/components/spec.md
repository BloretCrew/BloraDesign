---
title: 规格行
design: 规格行（Spec rows）
summary: 「标签 — 值」的规格行，托盘语法：左边是标签，右边是等宽值。用它代替自由文字清单，多张卡并排时每张的字段完全一致。
---

## 基本用法

`<dl class="bd-spec">` 里每一行是 `<div><dt>标签</dt><dd>值</dd></div>`。规格行本身就是托盘：凹槽底，每一行是一个白色小格，标签 12 / 600 / ink-tertiary，值是等宽 12 / 560，过长时省略。

```html preview
<dl class="bd-spec">
  <div>
    <dt>代码仓库</dt>
    <dd>github.com/blora-labs · 3 个</dd>
  </div>
  <div>
    <dt>默认区域</dt>
    <dd>ap-hk-01 · 亚太 · 香港</dd>
  </div>
  <div>
    <dt>套餐</dt>
    <dd>团队版 · 试用剩 12 天</dd>
  </div>
</dl>
```

## 两列、文字值和复制按钮

`data-cols="2"` 排成两列（≤640 变一列），实例详情这类字段多的地方用它。区域、镜像名这类文字值写 `<dd data-font="sans">`；值后面可以放一个复制按钮 `<button data-part="copy" aria-label>`，值本身包一层 `<span>`，过长时省略的是值而不是按钮。

```html preview
<dl class="bd-spec" data-cols="2">
  <div>
    <dt>实例 ID</dt>
    <dd>
      <span>ins-7f3a9c</span>
      <button type="button" data-part="copy" aria-label="复制实例 ID">
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
    </dd>
  </div>
  <div>
    <dt>区域</dt>
    <dd data-font="sans">亚太 · 香港 (ap-hk-01)</dd>
  </div>
  <div>
    <dt>规格</dt>
    <dd>2 vCPU / 4 GB</dd>
  </div>
  <div>
    <dt>系统镜像</dt>
    <dd data-font="sans">Ubuntu 24.04 LTS</dd>
  </div>
  <div>
    <dt>内网 IP</dt>
    <dd>10.24.3.18</dd>
  </div>
  <div>
    <dt>公网 IP</dt>
    <dd>43.198.12.207</dd>
  </div>
</dl>
```

## 紧凑

套餐卡、浮层里的规格写 `data-density="compact"`：小格 7 / 10 内边距，标签普通字重，值 11.5。几张套餐卡并排时，每张都列同样的几行。

```html preview
<dl class="bd-spec" data-density="compact">
  <div>
    <dt>实例</dt>
    <dd>5 · 独享 CPU</dd>
  </div>
  <div>
    <dt>构建</dt>
    <dd>1,000 分钟 / 月</dd>
  </div>
  <div>
    <dt>日志保留</dt>
    <dd>7 天</dd>
  </div>
  <div>
    <dt>支持</dt>
    <dd>工单 · 1 个工作日</dd>
  </div>
</dl>
```

## 写法

| 写在哪         | 写法                                                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 容器           | `<dl class="bd-spec">`                                                                                                        |
| 行             | `<div><dt>标签</dt><dd>值</dd></div>`                                                                                         |
| `data-cols`    | `2`：两列，≤640 变一列                                                                                                        |
| `data-density` | `compact`：7 / 10 内边距，值 11.5；也可以写在外层容器上                                                                       |
| `<dd>` 上      | `data-font="sans"`：文字值用无衬线                                                                                            |
| `<dd>` 里      | `<span>` 包住值、`<button type="button" data-part="copy" aria-label>` 复制按钮；也可以放 `bd-tag`、`bd-avatar data-size="sm"` |

点复制按钮时，运行时把这一格 `<dd>` 里按钮以外的文字写进剪贴板，按钮的 `aria-label` 暂时变成「已复制」，并在 `bd-spec` 上发出 `bd-copy`（`detail.text` 是复制的文字）；需要更明显的反馈时在 `bd-copy` 里调用 `toast()`。手机上点击区域自动扩到 24。规格行里不放 [bd-ring](components/ring.md)；名称、说明、数值三段的条目用 [bd-tray](components/tray.md) + [bd-item](components/item.md)，格子底部几格并排的对比读数用 [bd-stats](components/stats.md)。

## 对照

```html do
<dl class="bd-spec" data-density="compact">
  <div>
    <dt>实例</dt>
    <dd>1 · 共享 CPU</dd>
  </div>
  <div>
    <dt>构建</dt>
    <dd>100 分钟 / 月</dd>
  </div>
  <div>
    <dt>日志保留</dt>
    <dd>1 天</dd>
  </div>
  <div>
    <dt>支持</dt>
    <dd>社区论坛</dd>
  </div>
</dl>
```

```html dont
<ul>
  <li>1 个实例（共享 CPU）</li>
  <li>每月 100 分钟构建，超出后按量计费</li>
  <li><b>日志保留：</b><span style="color: #999">1 天</span></li>
</ul>
```

对比性的信息写成规格行，不写成长短不一的自由文字清单；并排的卡片字段要一致，颜色交给 `dt` / `dd` 自己。

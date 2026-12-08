---
title: 格子标题
design: 格子标题语法
summary: 格子的标题行：左边是自动生成的编号和标题，下面一行说明，右边一个槽位放操作、等宽标签或状态。编号由 CSS 生成，不写进标记。
---

## 标题和说明

`<header class="bd-head">` 里放一个 `<h2>`–`<h4>`（标题，14 / 650）和一个可选的 `<p>`（说明，12 号，和标题文字左对齐、缩进 32px）。编号是 24px 的雾粉圆：每行第一个格子编 01、02…，同一行的其他格子编 1B、1C…。

```html canvas
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>构建队列</h2>
      <p>3 个构建正在排队，平均等待 42 秒</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>web-edge-03</span><small>main · a3f9c21</small></div>
        <span data-part="end">运行中</span>
      </li>
      <li class="bd-item">
        <div><span>api-gateway</span><small>release/4.2 · 7be01d4</small></div>
        <span data-part="end">排队</span>
      </li>
    </ul>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>构建缓存</h2>
      <p>命中率按过去 24 小时计算</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>依赖缓存</span><small>node_modules · 1.2 GB</small></div>
        <span data-part="end">92%</span>
      </li>
      <li class="bd-item">
        <div><span>镜像层缓存</span><small>12 层 · 3.4 GB</small></div>
        <span data-part="end">78%</span>
      </li>
    </ul>
  </article>
</section>
```

## 右侧槽位

右侧写 `<div data-part="end">`，**只放一种东西**：最多 2 个 ghost 或中性按钮、一个等宽大写标签 `data-part="tag"`、一个 [bd-pill](components/pill.md)、不超过 3 段的 [bd-segmented](components/segmented.md) 或图表图例 [bd-legend](components/legend.md)。槽位跨标题和说明两行、竖向居中。

```html canvas
<section class="bd-mosaic" data-cols="3">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>发票</h2>
      <p>2026 年</p>
      <div data-part="end"><span data-part="tag">MTD · 5 ITEMS</span></div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>已支付</dt>
        <dd>¥18,420.00</dd>
      </div>
      <div>
        <dt>待支付</dt>
        <dd>¥2,184.60</dd>
      </div>
    </dl>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>支付方式</h2>
      <p>自动扣款</p>
      <div data-part="end"><span class="bd-pill" data-tone="sand">已验证</span></div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>银行卡</dt>
        <dd>•••• 4242</dd>
      </div>
      <div>
        <dt>有效期</dt>
        <dd>08 / 28</dd>
      </div>
    </dl>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>开票信息</h2>
      <p>增值税专用发票</p>
      <div data-part="end">
        <button type="button" class="bd-button" data-variant="ghost" data-size="sm">编辑</button>
      </div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>抬头</dt>
        <dd>Blora Labs</dd>
      </div>
      <div>
        <dt>邮箱</dt>
        <dd>billing@blora.dev</dd>
      </div>
    </dl>
  </article>
</section>
```

## 切换和比例

筛选或切换视图用不超过 3 段的分段控件。整个格子讲的就是一个比例时（入门进度、配额），右侧可以放一个 32px 的行内环形读数 `bd-ring data-size="sm"`。≤640 放不下时，槽位自动换到标题下面、占满宽度。

```html canvas
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>错误率</h2>
      <p>所有实例 · 5xx 占比</p>
      <div data-part="end">
        <div class="bd-segmented" role="radiogroup" aria-label="时间范围">
          <button type="button" role="radio">24 小时</button>
          <button type="button" role="radio" aria-checked="true">7 天</button>
          <button type="button" role="radio">30 天</button>
        </div>
      </div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>平均</dt>
        <dd>0.12%</dd>
      </div>
      <div>
        <dt>峰值</dt>
        <dd>1.8% · 周二 14:20</dd>
      </div>
    </dl>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>开始使用</h2>
      <p>还差两步就能上线第一个服务</p>
      <div data-part="end">
        <div
          class="bd-ring"
          data-size="sm"
          aria-label="入门进度"
          aria-valuenow="33"
          aria-valuemax="100"
        ></div>
      </div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>代码仓库</dt>
        <dd>已连接 · 3 个</dd>
      </div>
      <div>
        <dt>第一个实例</dt>
        <dd>未创建</dd>
      </div>
    </dl>
  </article>
</section>
```

## 编号范围

编号由 CSS 计数器生成，按可见的格子计数。哪些格子编号由所在的容器决定：

| 情况                                                                           | 编号                                       |
| ------------------------------------------------------------------------------ | ------------------------------------------ |
| 拼图里带 `bd-head` 的格子                                                      | 每行第一个 01、02…，其他 1B、1C…           |
| 页头格、指标格                                                                 | 不编号（它们没有 `bd-head`）               |
| `bd-mosaic data-index="none"` 里的同类卡片                                     | 不编号                                     |
| 步骤卡（`data-variant="step"`）                                                | 用自己的序号，不叠加计数器                 |
| [bd-stack](components/stack.md) 里的格子                                       | 延续这一行：1B、1C…                        |
| [bd-layout](components/layout.md) 的主栏 / 右栏                                | 主栏每个格子一节 01、02…；右栏 1B、1C…     |
| 一行第一个格子没有标题                                                         | 下一个有标题的格子从 0N 开始               |
| [官网类页面](components/page.md#官网类页面)的段落标题（直接放在 `bd-page` 里） | 不编号：26 号标题、14.5 号说明，不在格子里 |

标题里的版本号写 `<code>`（`<h2><code>v4.2.0</code><span>分支级环境变量</span></h2>`），等宽显示。

## 写法

| 写在哪            | 写法                                                                |
| ----------------- | ------------------------------------------------------------------- |
| `<header>`        | `class="bd-head"`，格子的第一个孩子                                 |
| `<h2>`–`<h4>`     | 标题，一个；编号自动加在前面                                        |
| `<p>`             | 说明，可选，一个                                                    |
| `data-part="end"` | 右侧槽位，可选，只放一种东西                                        |
| `data-wrap`       | 手机上槽位放不下时（搜索框、两颗文字按钮）：≤640 换到标题下面、靠左 |
| `data-part="tag"` | 等宽大写标签（`MTD · 5 ITEMS`）                                     |
| `<code>`          | 标题里的版本号                                                      |

## 对照

```html do
<header class="bd-head">
  <h2>发票</h2>
  <p>2026 年</p>
  <div data-part="end"><span data-part="tag">MTD · 5 ITEMS</span></div>
</header>
```

```html dont
<header class="bd-head">
  <span class="index">01</span>
  <h2>发票</h2>
  <p>2026 年</p>
  <div data-part="end">
    <span class="bd-pill">已支付</span>
    <button class="bd-button" data-variant="primary">下载</button>
    <button class="bd-button">导出</button>
    <button class="bd-button">打印</button>
  </div>
</header>
```

编号由 CSS 生成，不要自己写；右侧槽位只放一种东西，按钮最多 2 个、用 ghost 或中性按钮，主按钮放到收束行里。

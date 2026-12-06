---
title: 拼图
design: 网格与细缝
summary: 页面里的一行格子。`data-cols` 定列数，格子之间 6px 细缝，圆角自动分配（外角 20、缝角 6），列数随宽度自动减少。
---

## 列数

`<section class="bd-mosaic" data-cols="3">` 是一行三个等宽格子。列数写 1–6；格子之间、行与行之间都是 6px，格子的圆角由拼图按位置分配，不要自己写。同一行的格子会被拉成一样高，所以要装分量相当的内容（见 [构图](guides/layout.md)）。

```html canvas
<section class="bd-mosaic" data-cols="3">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>生产环境</h2>
      <p>ap-hk-01</p>
      <div data-part="end"><span class="bd-pill" data-tone="sand">正常</span></div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>实例</dt>
        <dd>12</dd>
      </div>
      <div>
        <dt>请求</dt>
        <dd>4.2 M / 天</dd>
      </div>
      <div>
        <dt>P95 延迟</dt>
        <dd>182 ms</dd>
      </div>
    </dl>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>预览环境</h2>
      <p>ap-sg-02</p>
      <div data-part="end"><span class="bd-pill" data-tone="sand">正常</span></div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>实例</dt>
        <dd>8</dd>
      </div>
      <div>
        <dt>请求</dt>
        <dd>310 K / 天</dd>
      </div>
      <div>
        <dt>P95 延迟</dt>
        <dd>240 ms</dd>
      </div>
    </dl>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>测试环境</h2>
      <p>eu-fra-01</p>
      <div data-part="end"><span class="bd-pill" data-tone="rose">异常</span></div>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>实例</dt>
        <dd>4</dd>
      </div>
      <div>
        <dt>请求</dt>
        <dd>58 K / 天</dd>
      </div>
      <div>
        <dt>P95 延迟</dt>
        <dd>1,240 ms</dd>
      </div>
    </dl>
  </article>
</section>
```

## 列宽比例

列宽不等时在拼图上写 `style="--bd-columns: …"`，值就是 `grid-template-columns`。它只在桌面列数下生效：列数减少以后（如 ≤900 变成一列）自动回到等分，不用另写。比例只作用于写它的这一行。

```html canvas
<section class="bd-mosaic" data-cols="2" style="--bd-columns: minmax(0, 1.6fr) minmax(0, 1fr)">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>最近部署</h2>
      <p>过去 24 小时</p>
      <div data-part="end"><span data-part="tag">3 次</span></div>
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

## 顶部对齐

长度由数据决定的内容（看板列、筛选后的列表）写 `data-align="start"`：格子顶部对齐、按自己的内容高低，底边参差。参差处露出的是画布，不算格子里的空白，也不要往短的一列里塞填充物。

```html canvas
<section class="bd-mosaic" data-cols="3" data-align="start">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>待处理</h2>
      <div data-part="end"><span data-part="tag">3</span></div>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>迁移日志存储到对象存储</span><small>林舟 · 周五截止</small></div>
      </li>
      <li class="bd-item">
        <div><span>预览环境自动休眠</span><small>陈一 · 下周一</small></div>
      </li>
      <li class="bd-item">
        <div><span>账单导出支持 CSV</span><small>未分配</small></div>
      </li>
    </ul>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>进行中</h2>
      <div data-part="end"><span data-part="tag">2</span></div>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>构建缓存命中率优化</span><small>周言 · 今天</small></div>
      </li>
      <li class="bd-item">
        <div><span>新加坡区域扩容</span><small>林舟 · 明天</small></div>
      </li>
    </ul>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>已完成</h2>
      <div data-part="end"><span data-part="tag">1</span></div>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>自定义域名自动续期</span><small>陈一 · 11 月 24 日</small></div>
      </li>
    </ul>
  </article>
</section>
```

## 不编号

一行里是并列的同类卡片（套餐卡、分类卡、步骤卡、上一篇 / 下一篇）时写 `data-index="none"`：它们是并列项目，不是章节，不显示 01、1B 这样的编号。

```html canvas
<section class="bd-mosaic" data-cols="3" data-index="none">
  <a class="bd-tile" href="#">
    <header class="bd-head">
      <h2>部署与构建</h2>
      <p>构建配置、环境变量、回滚</p>
      <div data-part="end"><span data-part="tag">18 篇</span></div>
    </header>
  </a>
  <a class="bd-tile" href="#">
    <header class="bd-head">
      <h2>域名与证书</h2>
      <p>自定义域名、HTTPS、DNS 记录</p>
      <div data-part="end"><span data-part="tag">9 篇</span></div>
    </header>
  </a>
  <a class="bd-tile" href="#">
    <header class="bd-head">
      <h2>账单与套餐</h2>
      <p>升级、发票、用量上限</p>
      <div data-part="end"><span data-part="tag">12 篇</span></div>
    </header>
  </a>
</section>
```

## 铺满高度

`data-grow` 让这一行撑满页面剩余的高度，**只用于弹性内容**：图表、日程网格、可滚动列表、日志查看器，这些内容变高时信息量随之增加。表单、规格、卡片行这类固定内容不铺满，一行里只要有一个格子是固定内容，这一行就不铺满。格子里跟着长高的那一块写 `data-grow`（见 [bd-tile](components/tile.md)）。

`data-grow="fit"` 用于主从视图（收件箱）：这一行正好填满窗口剩余高度（至少 580），不被内容撑高，两栏各自用 [bd-scroll](components/scroll.md) 滚动。≤900 变成一列以后，两栏改成固定高度（默认 400 / 640，≤640 是 380 / 620），可以用 `--bd-fit-rows` 改。

```html
<section
  class="bd-mosaic"
  data-cols="2"
  data-grow="fit"
  style="--bd-columns: minmax(0, 1fr) minmax(0, 1.6fr)"
>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>收件箱</h2>
      <p>12 条未读</p>
    </header>
    <div class="bd-scroll" data-grow>
      <div class="bd-tray" role="listbox" aria-label="消息">…</div>
    </div>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>构建失败：worker-02</h2>
      <p>周言 · 10 分钟前</p>
    </header>
    <div class="bd-scroll" data-grow>…正文…</div>
  </article>
</section>
```

## 窄屏

列数随宽度自动减少，圆角跟着重新分配。改成单列以后要重新检查空白：并排时等量，上下排时不一定不空。

| `data-cols` | 桌面 | ≤1100 | ≤900  | ≤640  |
| ----------- | ---- | ----- | ----- | ----- |
| 1           | 1    | 1     | 1     | 1     |
| 2           | 2    | 2     | 1     | 1     |
| 3           | 3    | 3     | 1     | 1     |
| 4           | 4    | 2 × 2 | 2 × 2 | 2 × 2 |
| 5           | 5    | 3     | 2     | 1     |
| 6           | 6    | 3     | 2     | 2     |

指标行（4 列）在手机上保持 2 × 2，其余行在 ≤900 变成单列。宽表格加右侧叠放、两张宽表单并排这类在 1100 以下就挤不下的行，写 `data-collapse="1100"`：≤1100 提前变成单列。

## 写法

| 写在哪          | 写法                                                                         |
| --------------- | ---------------------------------------------------------------------------- |
| `<section>`     | `class="bd-mosaic"`；`<nav>`（上一篇 / 下一篇）也可以                        |
| `data-cols`     | `1`–`6`，必写                                                                |
| `--bd-columns`  | 桌面列数下的列宽比例，写在 `style` 里，如 `minmax(0, 1.75fr) minmax(0, 1fr)` |
| `data-align`    | `start`：顶部对齐、底边参差（看板）                                          |
| `data-index`    | `none`：这一行不编号（同类卡片）                                             |
| `data-collapse` | `1100`：≤1100 就变成单列（默认是 ≤900）                                      |
| `data-grow`     | 撑满剩余高度（只用于弹性内容）；`fit`：正好填满窗口，两栏各自滚动            |
| `--bd-fit-rows` | `data-grow="fit"` 在 ≤900 时两栏的高度，默认 `400px 640px`                   |
| 孩子            | [bd-tile](components/tile.md)，或上下叠放的 [bd-stack](components/stack.md)  |

编号按行计：每行第一个有标题的格子编 01、02…，同一行其他格子编 1B、1C…，叠放组里的格子延续这一行（见 [bd-head](components/head.md)）。

## 对照

```html do
<section class="bd-mosaic" data-cols="2" style="--bd-columns: minmax(0, 1.6fr) minmax(0, 1fr)">
  <article class="bd-tile">…</article>
  <article class="bd-tile">…</article>
</section>
```

```html dont
<section class="bd-mosaic" style="grid-template-columns: 2fr 1fr; gap: 16px">
  <article class="bd-tile" style="border-radius: 20px 6px 6px 20px">…</article>
  <article class="bd-tile" style="border-radius: 6px 20px 20px 6px">…</article>
</section>
```

列数写 `data-cols`，比例写 `--bd-columns`（窄屏会自动回到等分）；不要改细缝，也不要自己写圆角，拼图会按位置和断点重新分配。

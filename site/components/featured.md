---
title: 强调格
design: 强调，代替渐变
code: bd-tile data-featured
summary: 一行同类格子里突出一个（推荐的套餐、最新的版本、今天的日程）：不加装饰，只把标题前的编号徽标或图标底换成主色实底。一个视图最多一个。
---

## 推荐的套餐

在 [bd-tile](components/tile.md) 上写 `data-featured`。标题前的编号徽标（拼图和 [bd-layout](components/layout.md) 里的 `01`、`1B`）变成主色实底、白色数字，其余和普通格子一样；再配一个「推荐」[状态标签](components/pill.md)，这一行里只有它用主按钮。不画装饰线，不加底色。

```html canvas
<section class="bd-mosaic" data-cols="3">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>个人版</h2>
      <p>一个人的副业项目</p>
      <div data-part="end"><span data-part="tag">¥0 / 月</span></div>
    </header>
    <dl class="bd-spec" data-density="compact">
      <div>
        <dt>实例</dt>
        <dd>3</dd>
      </div>
      <div>
        <dt>构建</dt>
        <dd>300 分钟 / 月</dd>
      </div>
      <div>
        <dt>支持</dt>
        <dd>社区</dd>
      </div>
    </dl>
    <button type="button" class="bd-button" data-part="foot" disabled>当前套餐</button>
  </article>
  <article class="bd-tile" data-featured>
    <header class="bd-head">
      <h2>团队版</h2>
      <p>多人协作和预览环境</p>
      <div data-part="end"><span class="bd-pill" data-tone="blush">推荐</span></div>
    </header>
    <dl class="bd-spec" data-density="compact">
      <div>
        <dt>实例</dt>
        <dd>30</dd>
      </div>
      <div>
        <dt>构建</dt>
        <dd>3,000 分钟 / 月</dd>
      </div>
      <div>
        <dt>支持</dt>
        <dd>邮件 · 1 工作日</dd>
      </div>
    </dl>
    <button type="button" class="bd-button" data-variant="primary" data-part="foot">
      升级到团队版
    </button>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>企业版</h2>
      <p>私有部署与合规审计</p>
      <div data-part="end"><span data-part="tag">按需报价</span></div>
    </header>
    <dl class="bd-spec" data-density="compact">
      <div>
        <dt>实例</dt>
        <dd>不限</dd>
      </div>
      <div>
        <dt>构建</dt>
        <dd>不限</dd>
      </div>
      <div>
        <dt>支持</dt>
        <dd>专属 · 1 小时</dd>
      </div>
    </dl>
    <button type="button" class="bd-button" data-part="foot">联系销售</button>
  </article>
</section>
```

## 标题行带图标

标题行是 [bd-item](components/item.md)（图标底 + 名称）时，图标底变成主色实底、白色图标。

```html canvas
<section class="bd-mosaic" data-cols="2" data-index="none">
  <article class="bd-tile">
    <header class="bd-item">
      <span data-part="icon"
        ><svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" /></svg
      ></span>
      <div><strong>专业版</strong><small>独立开发者</small></div>
    </header>
    <p>超出部分按量计费，随时可以取消。</p>
  </article>
  <article class="bd-tile" data-featured>
    <header class="bd-item">
      <span data-part="icon"
        ><svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg
      ></span>
      <div><strong>团队版</strong><small>多人协作</small></div>
      <span class="bd-pill" data-tone="blush">推荐</span>
    </header>
    <p>预览环境、更高的可用性保障。</p>
  </article>
</section>
```

## 写法

| 写在哪          | 写法                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------- |
| `data-featured` | 写在 [bd-tile](components/tile.md) 上；一个视图最多一个                                                 |
| 编号徽标        | 标题前的 `01`、`1B` 变成主色实底、白字（拼图写 `data-index="none"` 时没有编号）                         |
| 图标底          | 标题行 `<header class="bd-item">`（或格子里第一个 bd-item）的 `data-part="icon"` 变成主色实底、白色图标 |
| 读数            | [指标格](components/stats.md)（`data-variant="metric"`）的 `data-part="value"` 用雾粉墨色               |
| 页面模式        | 套餐卡 `data-pattern="plan-card"` 的价格用雾粉墨色                                                      |
| 配合            | 「推荐」「最新」写成雾粉 [bd-pill](components/pill.md)；这一行里只有强调格用主按钮                      |

编号徽标和图标底都没有的格子（拼图写了 `data-index="none"`、标题行没有图标），强调格只改读数的颜色，这时用状态标签就够了。

需要强调时按顺序选：状态标签够用就只写标签；一行同类格子里要突出其中一个时用强调格；环形读数 [bd-ring](components/ring.md) 只用于真实的比例数据。窄屏上照样显示。没有运行时。

## 对照

```html do
<article class="bd-tile" data-featured>
  <header class="bd-head">
    <h2>团队版</h2>
    <div data-part="end"><span class="bd-pill" data-tone="blush">推荐</span></div>
  </header>
  …
</article>
```

```html dont
<article class="bd-tile" style="background: linear-gradient(135deg, #fbe7ee, #fff)" data-featured>
  <header class="bd-head"><h2>团队版</h2></header>
</article>
<article class="bd-tile" data-featured style="box-shadow: 0 0 0 2px #dc8a78">
  <header class="bd-head"><h2>企业版</h2></header>
</article>
```

不要用渐变、底色块或描边做强调，也不要自己画角标；一行里不止一个格子写 `data-featured` 就等于没有强调。

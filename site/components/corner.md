---
title: 角落几何线
design: 几何标记，代替渐变
summary: 格子右上角的三道同心细弧和一颗小点，标出一行里需要被注意的那一个格子（推荐、当前、异常）。一个视图最多一处，只画线。
---

## 标出推荐的格子

在格子里放一个空的 `<span class="bd-corner"></span>`，运行时画出三道 1px 细弧和一颗小点：圆心在格子右上角外面，颜色是雾粉的 fill / track，位于格子文字之下。弧线可以从右上角的标签后面穿出。它替代渐变和大色块，是状态标签之后的第二档强调。

```html canvas
<section class="bd-mosaic" data-cols="3" data-index="none">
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
        <dt>日志保留</dt>
        <dd>1 天</dd>
      </div>
      <div>
        <dt>支持</dt>
        <dd>社区</dd>
      </div>
    </dl>
    <button type="button" class="bd-button" data-part="foot" disabled>当前套餐</button>
  </article>
  <article class="bd-tile">
    <span class="bd-corner"></span>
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
        <dt>日志保留</dt>
        <dd>30 天</dd>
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
        <dt>日志保留</dt>
        <dd>365 天</dd>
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

## 什么时候用

需要强调一个格子时，按顺序选：

1. 状态标签 [bd-pill](components/pill.md)：大多数情况够用。
2. 角落几何线 `bd-corner`：一行同类格子里要突出其中一个（推荐的套餐、最新的版本、今天的日程）。
3. 环形读数 [bd-ring](components/ring.md)：只用于真实的比例数据。

一个视图里最多一处几何线，标记不能压住文字；≤640 时自动隐藏。

## 写法

| 写在哪   | 写法                                                                                   |
| -------- | -------------------------------------------------------------------------------------- |
| `<span>` | `class="bd-corner"`，空元素，作为 [bd-tile](components/tile.md) 的直接孩子，写在最前面 |
| 位置     | 固定在格子右上角，80 × 56，在格子内容下面，不占位置、不响应点击                        |
| 颜色     | 雾粉 fill / track，最外一道弧上一颗实心小点；深色模式自动切换                          |
| 窄屏     | ≤640 隐藏                                                                              |

## 运行时

运行时往空的 `bd-corner` 里写入弧线的 `<svg>`，并加上 `aria-hidden="true"`；里面已经有 `<svg>` 时不覆盖。没有事件，也不需要调用接口。

## 对照

```html do
<article class="bd-tile">
  <span class="bd-corner"></span>
  <header class="bd-head">
    <h2>团队版</h2>
    <div data-part="end"><span class="bd-pill" data-tone="blush">推荐</span></div>
  </header>
  …
</article>
```

```html dont
<article class="bd-tile" style="background: linear-gradient(135deg, #fbe7ee, #fff)">
  <span class="bd-corner"></span>
  <header class="bd-head"><h2>团队版</h2></header>
</article>
<article class="bd-tile">
  <span class="bd-corner"></span>
  <header class="bd-head"><h2>企业版</h2></header>
</article>
```

不要用渐变或底色块做强调；几何线一个视图只用一处，同一行里的每个格子都加就等于没有强调。

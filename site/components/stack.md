---
title: 叠放
design: 内容等量原则（最重要）
summary: 把两三个矮格子上下叠起来，和一行里的高格子并排。格子之间 6px，最后一个吃掉剩余高度，底边和整行对齐。
---

## 一高两矮

一个格子比同一行的其他格子高很多时，不要把矮格子拉高去填，改成把两个矮格子叠起来：`<div class="bd-stack">` 占拼图的一列，里面的格子上下排列。圆角自动分配：叠放组的外侧是 20，组内相邻的一侧是 6；编号延续这一行（1B、1C）。

```html canvas
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">
    <header class="bd-head">
      <h2>成员</h2>
      <p>12 位成员，2 个邀请等待接受</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <span class="bd-avatar" data-tone="blush">LZ</span>
        <div><span>林舟</span><small>lin@blora.dev</small></div>
        <span class="bd-pill" data-tone="blush">所有者</span>
      </li>
      <li class="bd-item">
        <span class="bd-avatar" data-tone="sand">ZY</span>
        <div><span>周言</span><small>zhou@blora.dev</small></div>
        <span class="bd-pill">管理员</span>
      </li>
      <li class="bd-item">
        <span class="bd-avatar">CY</span>
        <div><span>陈一</span><small>chen@blora.dev</small></div>
        <span class="bd-pill">开发者</span>
      </li>
      <li class="bd-item">
        <span class="bd-avatar">HW</span>
        <div><span>何畏</span><small>he@blora.dev</small></div>
        <span class="bd-pill">开发者</span>
      </li>
    </ul>
  </article>
  <div class="bd-stack">
    <article class="bd-tile">
      <header class="bd-head">
        <h2>席位</h2>
        <p>团队版 · 15 个席位</p>
      </header>
      <dl class="bd-spec">
        <div>
          <dt>已用</dt>
          <dd>12 / 15</dd>
        </div>
      </dl>
    </article>
    <article class="bd-tile">
      <header class="bd-head">
        <h2>邀请</h2>
        <p>7 天内有效</p>
      </header>
      <ul class="bd-tray">
        <li class="bd-item">
          <div><span>song@blora.dev</span><small>开发者 · 2 天前</small></div>
          <button type="button" class="bd-button" data-variant="ghost" data-size="sm">重发</button>
        </li>
      </ul>
      <footer data-part="foot">
        <p>还可以邀请 3 人</p>
        <a data-part="link" href="#">邀请成员</a>
      </footer>
    </article>
  </div>
</section>
```

## 三列里叠放

叠放组可以放在任意一列。最后一个格子吃掉剩余高度，所以把收束行写在它上面，底边才和整行对齐；如果叠起来仍然比旁边矮很多，就减少高格子的内容或换一种组合，不要拉伸托盘。

```html canvas
<section class="bd-mosaic" data-cols="3">
  <div class="bd-stack">
    <article class="bd-tile">
      <header class="bd-head">
        <h2>CPU</h2>
        <p>4 vCPU</p>
        <div data-part="end"><span data-part="tag">42%</span></div>
      </header>
      <div class="bd-progress" aria-label="CPU 使用率" aria-valuenow="42"></div>
      <dl class="bd-spec">
        <div>
          <dt>1 小时峰值</dt>
          <dd>61% · 14:20</dd>
        </div>
      </dl>
    </article>
    <article class="bd-tile">
      <header class="bd-head">
        <h2>内存</h2>
        <p>8 GB</p>
        <div data-part="end"><span data-part="tag">71%</span></div>
      </header>
      <div class="bd-progress" data-tone="sand" aria-label="内存使用率" aria-valuenow="71"></div>
      <dl class="bd-spec">
        <div>
          <dt>1 小时峰值</dt>
          <dd>7.1 GB · 13:05</dd>
        </div>
      </dl>
    </article>
  </div>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>运行信息</h2>
      <p>web-edge-03</p>
    </header>
    <dl class="bd-spec">
      <div>
        <dt>区域</dt>
        <dd>ap-hk-01</dd>
      </div>
      <div>
        <dt>镜像</dt>
        <dd>node:22-alpine</dd>
      </div>
      <div>
        <dt>启动于</dt>
        <dd>11-28 09:12</dd>
      </div>
      <div>
        <dt>副本</dt>
        <dd>3 / 3</dd>
      </div>
      <div>
        <dt>版本</dt>
        <dd>a3f9c21</dd>
      </div>
    </dl>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>最近事件</h2>
      <p>过去 24 小时</p>
    </header>
    <ul class="bd-tray">
      <li class="bd-item">
        <div><span>滚动更新完成</span><small>a3f9c21</small></div>
        <time>09:12</time>
      </li>
      <li class="bd-item">
        <div><span>健康检查恢复</span><small>/healthz</small></div>
        <time>08:40</time>
      </li>
      <li class="bd-item">
        <div><span>内存超过 70%</span><small>持续 5 分钟</small></div>
        <time>08:31</time>
      </li>
    </ul>
  </article>
</section>
```

## 写法

| 写在哪  | 写法                                                                      |
| ------- | ------------------------------------------------------------------------- |
| `<div>` | `class="bd-stack"`，直接放在 [bd-mosaic](components/mosaic.md) 里，占一列 |
| 孩子    | 两三个 [bd-tile](components/tile.md)；格子之间 6px                        |
| 高度    | 前面的格子按内容高度，最后一个吃掉剩余高度；收束行写在最后一个格子上      |
| 圆角    | 自动：叠放组的外侧跟着拼图，组内相邻的一侧是 6                            |
| 编号    | 延续这一行：叠放组在第一列时，第一个格子编 0N，其余 1B、1C…               |

拼图变成一列以后，叠放组里的格子照常上下排，看起来就是连续的几行格子。

## 对照

```html do
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">…四条成员…</article>
  <div class="bd-stack">
    <article class="bd-tile">…席位…</article>
    <article class="bd-tile">…邀请…</article>
  </div>
</section>
```

```html dont
<section class="bd-mosaic" data-cols="2">
  <article class="bd-tile">…四条成员…</article>
  <article class="bd-tile">
    <header class="bd-head"><h2>席位</h2></header>
    <ul class="bd-tray" style="flex: 1">
      …一条…
    </ul>
  </article>
</section>
```

旁边的格子高很多时，不要用 `flex: 1` 把托盘拉高去填（被拉高的托盘里空着的部分算空白），改成叠放两个矮格子。

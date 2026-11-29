---
title: 滚动区域
design: 数据决定长度的内容（例外）
summary: 固定高度、需要滚动的区域。原生滚动条全部隐藏，运行时叠加一条 4px 的细滑块；滚动本身仍是原生的，触控板惯性、键盘和读屏都不受影响。
---

## 固定高度的列表

`<div class="bd-scroll">` 包住要滚动的内容，高度由外面给：写在主从视图里跟着格子长高（`data-grow`），或者像这里一样给一个最大高度。滚动时右侧出现细滑块，停下 0.9 秒后淡出；鼠标移到区域上也会出现，可以拖动。内容不需要滚动时没有滑块。

```html preview
<div class="bd-scroll" style="max-height: 236px">
  <ul class="bd-tray">
    <li class="bd-item">
      <div><span>滚动更新完成</span><small>web-edge-03 · a3f9c21</small></div>
      <time>09:12</time>
    </li>
    <li class="bd-item">
      <div><span>健康检查恢复</span><small>web-edge-03 · /healthz</small></div>
      <time>08:40</time>
    </li>
    <li class="bd-item">
      <div><span>内存超过 70%</span><small>web-edge-03 · 持续 5 分钟</small></div>
      <time>08:31</time>
    </li>
    <li class="bd-item">
      <div><span>构建成功</span><small>api-gateway · release/4.2</small></div>
      <time>08:02</time>
    </li>
    <li class="bd-item">
      <div><span>证书已续期</span><small>checkout.blora.app · 90 天</small></div>
      <time>07:45</time>
    </li>
    <li class="bd-item">
      <div><span>预览环境休眠</span><small>preview-209 · 闲置 30 分钟</small></div>
      <time>07:30</time>
    </li>
    <li class="bd-item">
      <div><span>构建失败</span><small>worker-02 · feat/log-stream</small></div>
      <time>06:58</time>
    </li>
    <li class="bd-item">
      <div><span>扩容到 4 个副本</span><small>api-gateway · 自动伸缩</small></div>
      <time>06:20</time>
    </li>
  </ul>
</div>
```

## 跟着格子长高

主从视图（收件箱）里，拼图写 `data-grow="fit"`，格子里的滚动区域写 `data-grow`：它吃掉格子剩下的高度，两栏各自滚动。滚动区域里的内容从顶部开始排；列表为空时放 [bd-empty](components/empty.md)，不要留一块空白。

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
      <div class="bd-tray" role="listbox" aria-label="消息">
        <button type="button" class="bd-item" role="option" aria-selected="true">
          <div><span>构建失败：worker-02</span><small>周言 · 10 分钟前</small></div>
        </button>
        <button type="button" class="bd-item" role="option">
          <div><span>发票已开具：INV-2026-1128</span><small>账单 · 1 小时前</small></div>
        </button>
      </div>
    </div>
  </article>
  <article class="bd-tile">
    <header class="bd-head">
      <h2>构建失败：worker-02</h2>
      <p>周言 · 10 分钟前</p>
    </header>
    <div class="bd-scroll" data-grow>
      <p>feat/log-stream 分支的第 3 步测试没有通过，日志里有两条超时。</p>
    </div>
  </article>
</section>
```

## 页面滚动条

整个页面的滚动条由运行时自动接管：原生滚动条隐藏，视口右侧固定一条同样的细滑块，不需要写任何标记。横向滚动的区域（比如列很多的表格放在 `bd-scroll` 里）底部也会出现一条横向滑块。

## 写法

| 写在哪                  | 写法                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------- |
| `<div>`                 | `class="bd-scroll"`：`overflow: auto`，滚动到头不带动外层（`overscroll-behavior: contain`） |
| 高度                    | 外面给：格子里写 `data-grow` 跟着长高，或者 `style` 里写 `height` / `max-height`            |
| 里面                    | 托盘、表格、正文都可以；内容从顶部开始排                                                    |
| `data-part="scrollbar"` | 运行时加的滑块，不要自己写                                                                  |

固定高度的 flex 容器里，子元素一律不被压扁（`flex-shrink: 0`），超出就滚动。格子本身已经遵守这一条，自己写的容器也要遵守。

## 运行时

运行时为每个 `bd-scroll` 加两条滑块 `<span data-part="scrollbar" data-axis="y|x" aria-hidden="true">`，为整个页面加一条 `data-scope="page"` 的滑块。滑块的状态写在 `data-state` 上：`idle`（内容不需要滚动，不显示）、`visible`（正在滚动或悬停）、`dragging`（正在拖动）。内容增删、展开折叠导致尺寸变化时自动重新计算。没有事件，也不需要调用接口；动态插入的 `bd-scroll` 也会自动接管。

## 对照

```html do
<div class="bd-scroll" data-grow>
  <ul class="bd-tray">
    …
  </ul>
</div>
```

```html dont
<div style="overflow-y: scroll; height: 300px; scrollbar-width: thin">
  <ul class="bd-tray">
    …
  </ul>
</div>
```

需要滚动的区域写 `bd-scroll`，不要自己写 `overflow` 或调原生滚动条的样式：原生滚动条在 Blora 里全部隐藏，自己写的区域就看不出能滚动。

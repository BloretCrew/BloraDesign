---
title: 侧栏
design: 外壳与构图
summary: 应用左边的胶囊形主导航：Logo、分区标题、导航项、底部用量和收起按钮。≤1280 自动收起，≤900 变成横向导航条，同一份标记。
---

## 完整结构

侧栏放在 [bd-app](components/app.md) 里，是外壳的第一个孩子。它吸顶、占满窗口高度，所以文档页里不放实时预览，效果见[示例页面](pages/index.md)（左边这一条就是 `bd-rail`）。

```html
<nav class="bd-rail" aria-label="主导航">
  <a data-part="brand" href="/">
    <span data-part="logo">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle
          cx="10"
          cy="10"
          r="7"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-dasharray="34.98 9"
          stroke-linecap="round"
          transform="rotate(-4 10 10)"
        />
        <circle cx="10" cy="10" r="2.6" fill="currentColor" />
        <circle cx="15.5" cy="5.2" r="1.8" fill="currentColor" />
      </svg>
    </span>
    <span>Blora Cloud</span>
  </a>

  <p data-part="section">工作区</p>
  <a href="/overview" aria-current="page">
    <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
    <span>总览</span>
  </a>
  <a href="/instances">
    <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <path d="M6 6h.01" />
      <path d="M6 18h.01" />
    </svg>
    <span>实例</span>
    <span data-part="count">24</span>
  </a>

  <p data-part="section">账户</p>
  <a href="/billing">
    <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <path d="M2 10h20" />
    </svg>
    <span>账单</span>
  </a>
  <a href="/settings">
    <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <circle cx="17" cy="17" r="3" />
      <circle cx="7" cy="7" r="3" />
    </svg>
    <span>设置</span>
  </a>

  <div data-part="foot">
    <div data-part="note">
      <span>团队版 · 本月用量</span><data value="68">68%</data>
      <div class="bd-progress" aria-label="本月用量" aria-valuenow="68"></div>
    </div>
    <button type="button" data-part="collapse" aria-expanded="true" aria-label="收起侧栏">
      <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M9 3v18" />
        <path d="m16 15-3-3 3-3" />
      </svg>
      <span>收起侧栏</span>
    </button>
  </div>
</nav>
```

## 导航项

侧栏里**没有 `data-part` 的 `<a>` 和 `<button>`** 就是导航项：一个 19px 图标加一个 `<span>` 文字，可选一个 `<span data-part="count">` 计数。当前项写 `aria-current="page"`，选中底是一块连续滑动的雾粉滑块。

- 链接型（多页应用）：`aria-current` 由页面或路由设置，运行时不改。
- 按钮型（单页应用切换场景）：点击后运行时把 `aria-current="page"` 移到被点的那一项，并发出 `bd-change`；侧栏上写 `data-bd-controlled` 时只发事件、不改状态。有详情页这类不在侧栏里的场景时用 `data-bd-controlled`，由页面决定哪一项亮；完整的场景切换（侧栏、视图、面包屑、地址栏一起改）见 [bd-page · 切换场景](components/page.md)。

```html
<nav class="bd-rail" aria-label="主导航">
  <button type="button" aria-current="page">
    <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
    <span>总览</span>
  </button>
  <button type="button">
    <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <path d="M6 6h.01" />
      <path d="M6 18h.01" />
    </svg>
    <span>实例</span>
    <span data-part="count">24</span>
  </button>
</nav>
```

## 收起和窄屏

收起按钮 `<button data-part="collapse">` 放在 `data-part="foot"` 里，状态写在它的 `aria-expanded` 上。收起后侧栏是 60 宽，导航项变成 40 × 40 的正圆，文字、分区标题和用量淡出，箭头转 180°。运行时把用户的选择记在 `localStorage`（键名 `bd-rail`），下次打开直接按上次的状态显示，不播放动画。

| 宽度  | 侧栏                                                                 |
| ----- | -------------------------------------------------------------------- |
| ≥1281 | 204 宽；收起按钮可用                                                 |
| ≤1280 | 自动收起到 60，收起按钮隐藏，不能手动展开                            |
| ≤900  | 顶栏下方的横向导航条：只留文字胶囊，Logo、分区标题、计数和底部都隐藏 |

## 写法

| 写在哪                 | 写法                                                                                     |
| ---------------------- | ---------------------------------------------------------------------------------------- |
| `<nav>`                | `class="bd-rail"`，写 `aria-label`；放在 `bd-app` 里、`bd-page` 前面                     |
| `data-part="brand"`    | 顶部的 `<a>`：`<span data-part="logo">`（44 圆底的 Logo）+ `<span>` 产品名               |
| `data-part="section"`  | 分区标题 `<p>`，收起时隐藏                                                               |
| 导航项                 | 没有 `data-part` 的 `<a>` / `<button>`：`<svg data-icon>` + `<span>` 文字                |
| `data-part="count"`    | 导航项里的计数，当前项上是白底                                                           |
| `aria-current="page"`  | 当前项                                                                                   |
| `data-part="foot"`     | 底部，推到最下面；里面放用量和收起按钮                                                   |
| `data-part="note"`     | 底部用量：`<span>` 标签 + `<data>` 数值 + 可选一条 [bd-progress](components/progress.md) |
| `data-part="collapse"` | 收起按钮，写 `aria-expanded` 和 `aria-label`                                             |
| `data-bd-controlled`   | 按钮型导航项只发事件、不改 `aria-current`                                                |

## 运行时

| 事件        | 什么时候                       | `detail`                                                 |
| ----------- | ------------------------------ | -------------------------------------------------------- |
| `bd-change` | 点击导航项（链接和按钮都会发） | `{ item }`：被点的元素。可以 `preventDefault()` 阻止切换 |
| `bd-toggle` | 点击收起按钮                   | `{ expanded }`：切换后是否展开                           |

```js
const rail = document.querySelector('.bd-rail');
rail.addEventListener('bd-change', (event) => {
  showScene(event.detail.item.dataset.go);
});
rail.addEventListener('bd-toggle', (event) => {
  console.log(event.detail.expanded ? '已展开' : '已收起');
});
```

**多页面网站**：导航项是链接、每点一次换一个页面时，选中底也会从上一页的位置滑到新位置（运行时在离开页面时记下位置，新页面从那里滑过去；支持跨文档视图过渡的浏览器里，页面其余部分交叉淡入）。要让新页面第一帧就有选中底，引入运行时的 `<script>` 加 `blocking="render"`：

```html
<script
  type="module"
  src="/node_modules/@bloret-crew/blora-design/dist/blora.js"
  blocking="render"
></script>
```

开启「减少动效」时直接换页。单页应用（路由切换不换文档）不需要这一条，选中底照常滑动。

**遮罩和拖动**：选中底上盖着一层选中样式的副本，滑块里面是选中样式、外面是普通样式，滑到两项之间时一项被切成两半；用鼠标按住当前项可以把选中底拖到别的项上，松手即选中（链接会跳转）。副本在封闭的 shadow root 里，`querySelector` 和测试工具都看不到，页面脚本照常只操作真正的各项。

## 对照

```html do
<nav class="bd-rail" aria-label="主导航">
  <a href="/overview" aria-current="page">
    <svg data-icon width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
    <span>总览</span>
  </a>
</nav>
```

```html dont
<nav class="bd-rail">
  <a href="/overview" class="active" title="总览"> <svg data-icon>…</svg>总览 </a>
  <div class="bd-rail-item">实例</div>
</nav>
```

当前项写 `aria-current="page"`，不加 `.active`；文字包在 `<span>` 里，收起时才能淡出；不要用 `title` 当收起后的提示；导航项只能是 `<a>` 或 `<button>`。

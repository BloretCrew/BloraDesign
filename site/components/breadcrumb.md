---
title: 面包屑
design: 页签、分页、导航、目录树、步骤条
summary: 当前页面在层级里的位置。一行链接，最后一项是当前页；分隔符 / 由 CSS 画，不写进标记。
---

## 当前位置

`<nav class="bd-breadcrumb" aria-label="位置">` 里依次放上级页面的链接，最后一项是当前页 `<span aria-current="page">`，加粗、墨色。分隔符 `/` 由 CSS 画在每一项前面，不要自己写。

```html preview
<nav class="bd-breadcrumb" aria-label="位置">
  <a href="#">Blora Labs</a>
  <a href="#">实例</a>
  <span aria-current="page">web-edge-03</span>
</nav>
```

## 层级更深时

几层都按同样的写法往后排。当前页的名字太长时，它自己截断成省略号，上级链接保持完整。单页应用里切换场景的上级可以写成 `<button type="button">`，外观和链接一样。

```html preview
<nav class="bd-breadcrumb" aria-label="位置">
  <button type="button">帮助中心</button>
  <button type="button">域名与网络</button>
  <span aria-current="page">绑定自定义域名并自动签发 HTTPS 证书</span>
</nav>
```

## 写法

| 写在哪 | 写法                                                           |
| ------ | -------------------------------------------------------------- |
| 容器   | `<nav class="bd-breadcrumb" aria-label="位置">`                |
| 上级   | 直接子元素 `<a href>`，或单页应用里的 `<button type="button">` |
| 当前页 | 最后一项 `<span aria-current="page">`，不是链接                |
| 分隔符 | CSS 自动画在第二项起每一项前面，不写进标记                     |

面包屑放在 [bd-topbar](components/topbar.md) 的左侧，右侧是 `data-part="end"`（搜索、通知）。链接在手机上会自动上下扩出点击区域，不需要另外加内边距。面包屑没有运行时行为，切换页面时由业务重写里面的链接。

## 对照

```html do
<nav class="bd-breadcrumb" aria-label="位置">
  <a href="/instances">实例</a>
  <span aria-current="page">web-edge-03</span>
</nav>
```

```html dont
<div class="bd-breadcrumb">
  <a href="/instances">实例</a> /
  <a href="/instances/web-edge-03" class="active">web-edge-03</a>
</div>
```

外层用 `<nav>` 并写 `aria-label`；分隔符不要写进标记（CSS 已经画了，会出现两个）；当前页用 `aria-current="page"` 的 `<span>`，不要做成指向自己的链接、也不要用 `.active`。面包屑只表示「在哪」，同级之间切换用 [bd-nav](components/nav.md) 或 [bd-tabs](components/tabs.md)。

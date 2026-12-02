---
title: 标签
design: 小块
summary: 雾粉浅底的胶囊标签，表示已选的筛选条件、关键词，可以带一颗移除按钮；方角标签块用在分类、技能、看板卡片上。
---

## 可移除的标签

默认是雾粉浅底的胶囊。已选的筛选条件、收件人这类「可以去掉」的标签，在文字后面放一颗只有图标的 `<button>`，写 `aria-label`。按钮看起来只有 11px，点击区域会向外扩到 25px。

```html preview
<span class="bd-tag">ap-hk-01</span>
<span class="bd-tag">
  边缘网关
  <button type="button" aria-label="移除 边缘网关">
    <svg data-icon width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  </button>
</span>
<span class="bd-tag">
  状态：运行中
  <button type="button" aria-label="移除 状态：运行中">
    <svg data-icon width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  </button>
</span>
```

## 方角标签块

`data-shape="square"` 是 21 高、6 圆角的方角块，默认中性（凹槽底 + 次级墨色），`data-tone="blush"` / `"sand"` 换成雾粉 / 暖杏浅底。用在分类（更新类型、文章栏目、告警严重程度）、技能、看板卡片的标签上。严重程度是分类，不是状态：严重 `blush`、警告 `sand`、提示不写色调；「已触发」这类当前状态用 [bd-pill](components/pill.md)。

```html preview
<span class="bd-tag" data-shape="square" data-tone="blush">新功能</span>
<span class="bd-tag" data-shape="square" data-tone="sand">改进</span>
<span class="bd-tag" data-shape="square">修复</span>
<span class="bd-tag" data-shape="square">前端</span>
<span class="bd-tag" data-shape="square">支付</span>
```

## 大号方角块

`data-size="lg"` 是 28 高的方角块，用在成员资料里的技能、搜索为空时的推荐词。推荐词可以点击，写成 `<button class="bd-tag">`。

```html preview
<button type="button" class="bd-tag" data-shape="square" data-size="lg">域名</button>
<button type="button" class="bd-tag" data-shape="square" data-size="lg">环境变量</button>
<button type="button" class="bd-tag" data-shape="square" data-size="lg">回滚</button>
<button type="button" class="bd-tag" data-shape="square" data-size="lg">发票</button>
<span class="bd-tag" data-shape="square" data-size="lg" data-tone="sand">TypeScript</span>
<span class="bd-tag" data-shape="square" data-size="lg" data-tone="blush">Rust</span>
```

## 一组标签

几个标签放在一起（推荐词、技能、过滤条件）时，用 `<div data-part="tags">` 包起来：横排、间距 6、放不下自动换行，不用自己写布局。

```html preview
<div data-part="tags">
  <button type="button" class="bd-tag" data-shape="square" data-size="lg">域名</button>
  <button type="button" class="bd-tag" data-shape="square" data-size="lg">环境变量</button>
  <button type="button" class="bd-tag" data-shape="square" data-size="lg">回滚</button>
  <button type="button" class="bd-tag" data-shape="square" data-size="lg">发票</button>
  <button type="button" class="bd-tag" data-shape="square" data-size="lg">自定义域名</button>
  <button type="button" class="bd-tag" data-shape="square" data-size="lg">构建缓存</button>
</div>
```

## 写法

| 写在哪       | 写法                                                                              |
| ------------ | --------------------------------------------------------------------------------- |
| 元素         | `<span class="bd-tag">`；可点击的推荐词写 `<button type="button" class="bd-tag">` |
| 移除按钮     | 文字后面放 `<button type="button" aria-label="移除 …">` + 11px 的 X 图标          |
| `data-shape` | `square`：方角标签块（21 高、6 圆角）                                             |
| `data-tone`  | 只对方角块生效：`blush` `sand`；不写是中性                                        |
| `data-size`  | `lg`：方角块 28 高                                                                |
| 一组标签     | `<div data-part="tags">` 包住：横排、间距 6、自动换行                             |

移除按钮没有内置行为：点击时由你从列表里去掉这个条件。[bd-select](components/select.md) 的多选会自己生成可移除的标签，不用手写。

状态（运行中、已完成、失败）用 [bd-pill](components/pill.md)，不用标签；分类用方角块，「修复」这类分类用中性，不用蔷薇色。

## 对照

```html do
<span class="bd-tag">
  边缘网关
  <button type="button" aria-label="移除 边缘网关">
    <svg data-icon width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  </button>
</span>
<span class="bd-tag" data-shape="square" data-tone="blush">新功能</span>
```

```html dont
<span class="bd-tag">
  边缘网关
  <span onclick="this.parentElement.remove()" title="移除">×</span>
</span>
<span class="bd-tag bd-tag--square">新功能</span>
```

移除按钮用真正的 `<button>` 加 `aria-label`，不要用可点击的 `<span>` 和 `title`；方角块用 `data-shape="square"`，不要拼类名。

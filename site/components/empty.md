---
title: 空状态
design: 空状态
summary: 列表、表格、搜索结果没有内容时的占位：一个图标底、一行文字、一个操作，居中摆放；另有横排的凹槽卡片。
---

## 居中

`bd-empty` 竖排居中：36px 的图标底 `<span data-part="icon">`、一句说明 `<p>`、一颗小号按钮。文字只写一行，说清楚「为什么是空的、接下来做什么」。

```html preview
<div class="bd-empty">
  <span data-part="icon">
    <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  </span>
  <p>没有找到匹配的实例，换个关键词或清除筛选。</p>
  <button type="button" class="bd-button" data-size="sm">清除筛选</button>
</div>
```

## 短标题

只需要一个短标题时，把 `<p>` 换成加粗的 `<b>`。标题和说明二选一，不同时出现两行。

```html preview
<div class="bd-empty">
  <span data-part="icon">
    <svg data-icon width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path
        d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
      />
    </svg>
  </span>
  <b>还没有发票</b>
  <button type="button" class="bd-button" data-size="sm">设置开票信息</button>
</div>
```

## 推荐词

搜索没有结果时，操作可以是一组推荐词：把几个可点击的方角标签 [bd-tag](components/tag.md) 放进一个 `<div>`，整组算作一个操作。

```html preview
<div class="bd-empty">
  <span data-part="icon">
    <svg data-icon width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m13.5 8.5-5 5" />
      <path d="m8.5 8.5 5 5" />
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  </span>
  <p>没有找到相关文档，换一个更短的关键词试试。</p>
  <div>
    <button type="button" class="bd-tag" data-shape="square" data-size="lg">域名</button>
    <button type="button" class="bd-tag" data-shape="square" data-size="lg">环境变量</button>
    <button type="button" class="bd-tag" data-shape="square" data-size="lg">回滚</button>
    <button type="button" class="bd-tag" data-shape="square" data-size="lg">发票</button>
  </div>
</div>
```

## 横排卡片

`data-variant="inline"` 是横排的凹槽卡片：左边图标和文字，右边操作。文字写 `<span data-part="text"><b>标题</b><span>说明</span></span>`，用在列表上方或托盘里。窄屏上操作换到下一行。

```html preview
<div class="bd-empty" data-variant="inline">
  <span data-part="icon">
    <svg data-icon width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path
        d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
      />
    </svg>
  </span>
  <span data-part="text"><b>暂无待审批的迁移任务</b><span>所有区域的配额均已自动平衡</span></span>
  <button type="button" class="bd-button" data-variant="elevated" data-size="sm">立即巡检</button>
</div>
```

## 放在托盘里

托盘小格里的空状态（看板的空列、清空的收件箱）间距更紧凑，说明最多 230 宽。

```html preview
<div class="bd-tray">
  <div class="bd-empty">
    <span data-part="icon">
      <svg data-icon width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 7 17l-5-5" />
        <path d="m22 10-7.5 7.5L13 16" />
      </svg>
    </span>
    <p>评审通过后点推进，工单会排在这里。</p>
    <button type="button" class="bd-button" data-size="sm">查看评审中</button>
  </div>
</div>
```

## 写法

| 写在哪         | 写法                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------- |
| 外壳           | `<div class="bd-empty">`                                                                    |
| 图标底         | `<span data-part="icon">` + 16–17px 的图标                                                  |
| 文字           | 一句说明 `<p>`，或一个短标题 `<b>`，二选一                                                  |
| 操作           | 一颗 `data-size="sm"` 的按钮；一组推荐词（`bd-tag`）也算一个操作                            |
| `data-variant` | `inline`：横排凹槽卡片，文字写 `<span data-part="text"><b>标题</b><span>说明</span></span>` |

空状态的高度要和它替代的内容相同；做不到时，用 `animateHeight` 把列表换成空状态，不能让整行跳变。表格里的空状态放进一个跨满所有列的单元格（`<td colspan="6">`）。

## 对照

```html do
<div class="bd-empty">
  <span data-part="icon">
    <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  </span>
  <p>没有找到匹配的实例，换个关键词或清除筛选。</p>
  <button type="button" class="bd-button" data-size="sm">清除筛选</button>
</div>
```

```html dont
<div class="bd-empty">
  <img src="empty-illustration.png" width="240" />
  <b>空空如也</b>
  <p>这里什么都没有哦～</p>
  <button type="button" class="bd-button" data-variant="primary">新建实例</button>
  <button type="button" class="bd-button">导入实例</button>
</div>
```

不放大插画，只用 36px 的图标底；文字只写一行，说明原因和下一步，不卖萌；只放一个操作。

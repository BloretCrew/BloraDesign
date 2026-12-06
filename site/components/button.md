---
title: 按钮
design: 按钮
summary: 胶囊形按钮，默认 35 高。七种变体分出主次；一个格子里最多一个实心主按钮。
---

## 变体

`data-variant` 决定主次。不写是中性的凹槽底按钮；`primary` 是一个格子里唯一的主操作，`rose` 只用于删除这类危险操作。

```html preview
<button type="button" class="bd-button" data-variant="primary">部署</button>
<button type="button" class="bd-button" data-variant="blush">预览</button>
<button type="button" class="bd-button" data-variant="sand">导出</button>
<button type="button" class="bd-button">取消</button>
<button type="button" class="bd-button" data-variant="ghost">稍后提醒</button>
<button type="button" class="bd-button" data-variant="rose">删除实例</button>
<button type="button" class="bd-button" disabled>不可用</button>
```

## 尺寸和图标

`data-size="sm"` 是 29 高，`"lg"` 是 40 高。图标写在文字前面；只有图标时加 `data-shape="icon"`，并且必须写 `aria-label`。

```html preview
<button type="button" class="bd-button" data-size="sm">小号</button>
<button type="button" class="bd-button">默认</button>
<button type="button" class="bd-button" data-size="lg">大号</button>
<button type="button" class="bd-button" data-variant="blush">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
  <span>新建实例</span>
</button>
<button type="button" class="bd-button" data-shape="icon" aria-label="刷新">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
  </svg>
</button>
```

## 忙碌、计数和提醒点

忙碌时写 `aria-busy="true"`，图标换成转圈的 `<svg data-icon data-spin>`。计数放 `<span data-part="count">`；未读提醒在按钮上写 `data-dot`，右上角出现一个雾粉小点。

```html preview
<button type="button" class="bd-button" data-variant="primary" aria-busy="true">
  <svg data-icon data-spin width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
  <span>部署中</span>
</button>
<button type="button" class="bd-button">待审批<span data-part="count">3</span></button>
<button type="button" class="bd-button" data-shape="icon" data-dot aria-label="通知，有未读">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
    <path
      d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
    />
  </svg>
</button>
```

## 开关按钮

点赞、收藏、关注这类「按下 / 抬起」的按钮写 `aria-pressed`：按下时雾粉浅底、雾粉墨字。数量写在按钮里的 `<data value="14">14</data>`，等宽数字，不另画底。运行时点击切换 `aria-pressed`，并把数量加一或减一。

```html preview
<button type="button" class="bd-button" data-variant="ghost" data-size="sm" aria-pressed="true">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 10v12" />
    <path
      d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"
    />
  </svg>
  <span>赞</span>
  <data value="15">15</data>
</button>
<button type="button" class="bd-button" data-variant="ghost" data-size="sm" aria-pressed="false">
  <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
  <span>收藏</span>
  <data value="4">4</data>
</button>
<button type="button" class="bd-button" data-size="sm" aria-pressed="false">关注</button>
```

数量以服务端为准（请求失败要退回）时，在按钮上写 `data-bd-controlled`：运行时只发 `bd-change`，由页面改 `aria-pressed` 和数量。互斥的一对（「有帮助 / 没帮助」）也写 `data-bd-controlled`，由页面决定哪一颗按下。

## 链接按钮

跳转到别的页面时用 `<a class="bd-button">`，外观和按钮一样。

```html preview
<a class="bd-button" data-variant="ghost" href="#">查看全部实例</a>
```

## 写法

| 写在哪            | 写法                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| `<button>`、`<a>` | `class="bd-button"`；`<button>` 写 `type="button"`（提交表单的写 `type="submit"`）                    |
| `data-variant`    | `primary` `blush` `sand` `elevated` `ghost` `rose`；不写是中性                                        |
| `data-size`       | `sm`（29）`lg`（40）                                                                                  |
| `data-shape`      | `icon`：只有图标，必须写 `aria-label`                                                                 |
| `data-dot`        | 右上角的未读小点                                                                                      |
| 状态              | `disabled`；忙碌 `aria-busy="true"`                                                                   |
| `aria-pressed`    | 开关按钮（点赞、收藏、关注）：`"true"` 按下；数量写 `<data value="…">`；`data-bd-controlled` 只发事件 |
| 内部              | `<svg data-icon>` 图标、`<span data-part="count">` 计数、`bd-kbd` 快捷键                              |

`elevated` 是白底浮起的按钮，用在凹槽底（托盘、按钮组）里。几个小号按钮挤在一块凹槽里时用 [bd-group](components/group.md)；「一组里选一个」用 [bd-segmented](components/segmented.md)，不是按钮组。

## 运行时

写了 `aria-pressed` 的按钮：点击时先在按钮上发出可取消的 `bd-change`，`detail` 是 `{ pressed, value, item, count }`（`count` 是切换后的数量，没有 `<data>` 时没有这一项），没有被取消、也没写 `data-bd-controlled` 时再切换 `aria-pressed` 和数量。

```js
document.addEventListener('bd-change', async (event) => {
  const button = event.target.closest('[data-post-like]');
  if (!button) return;
  await fetch(`/api/posts/${button.dataset.postLike}/like`, {
    method: event.detail.pressed ? 'PUT' : 'DELETE',
  });
});
```

## 对照

```html do
<footer data-part="foot">
  <div data-part="actions">
    <button type="button" class="bd-button" data-variant="ghost">取消</button>
    <button type="button" class="bd-button" data-variant="primary">保存</button>
  </div>
</footer>
```

```html dont
<footer>
  <button class="bd-button bd-button--primary">保存</button>
  <button class="bd-button" data-variant="primary">发布</button>
  <button class="bd-button" title="保存草稿"><svg>…</svg></button>
</footer>
```

一个格子里只有一个实心主按钮；变体用 `data-variant`，不要拼类名；只有图标的按钮写 `aria-label`，不要写 `title`。

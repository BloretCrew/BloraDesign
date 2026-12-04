---
title: 头像
design: 小块
summary: 34px 的圆形头像，写成员姓名的缩写；相邻的头像自动叠放，末尾可以跟一个「+3」。
---

## 底色

`bd-avatar` 里写一到两个字的缩写（拉丁字母或姓）。`data-tone` 选雾粉 / 暖杏 / 蔷薇的 fill 底，不写是中性的浅底；同一个人在所有页面上用同一种颜色。

```html preview
<span class="bd-avatar" data-tone="sand">RH</span>
<span class="bd-avatar" data-tone="blush">LZ</span>
<span class="bd-avatar" data-tone="rose">SQ</span>
<span class="bd-avatar">CY</span>
<span class="bd-avatar" data-size="sm" data-tone="sand">RH</span>
<span class="bd-avatar" data-size="sm" data-tone="blush">林</span>
<span class="bd-avatar" data-size="sm">宋</span>
```

## 叠放

相邻的头像自动叠在一起（默认 4px，小号 3px，叠得浅，两个字母的缩写不会被切掉），叠放时每个头像外面有一圈格子色的投影把它们分开；单独的头像不画这一圈。还有更多人时，最后放一个中性头像写「+3」，或者跟一个 `<span data-part="more">+3</span>` 文字。

叠放的头像之间不能有空白（空格会把叠放撑开），所以换行写在标签的 `>` 前面，再用一个 `<span>` 包住整组：包住两个以上头像的 `<span>` 自动横排、竖向居中，放在弹性布局里也不会被压扁。

```html preview
<span
  ><span class="bd-avatar" data-tone="sand">RH</span
  ><span class="bd-avatar" data-tone="blush">LZ</span
  ><span class="bd-avatar" data-tone="rose">SQ</span><span class="bd-avatar">+4</span></span
>
<span
  ><span class="bd-avatar" data-size="sm" data-tone="sand">RH</span
  ><span class="bd-avatar" data-size="sm" data-tone="blush">LZ</span
  ><span class="bd-avatar" data-size="sm">CY</span><span data-part="more">+3</span></span
>
```

## 成员列表

放进托盘里的 [bd-item](components/item.md) 时，头像和小格同心，变成 7 圆角。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <span class="bd-avatar" data-tone="sand">RH</span>
    <div><strong>Rhedar</strong><small>rhedar@blora.dev</small></div>
    <span class="bd-pill" data-tone="blush" data-dot>所有者</span>
  </li>
  <li class="bd-item">
    <span class="bd-avatar" data-tone="blush">LZ</span>
    <div><strong>林舟</strong><small>lin.zhou@blora.dev</small></div>
    <span class="bd-pill" data-dot>开发者</span>
  </li>
  <li class="bd-item">
    <span class="bd-avatar" data-tone="rose">SQ</span>
    <div><strong>宋晴</strong><small>song.qing@blora.dev</small></div>
    <span class="bd-pill" data-dot>管理员</span>
  </li>
</ul>
```

## 写法

| 写在哪      | 写法                                                                            |
| ----------- | ------------------------------------------------------------------------------- |
| `<span>`    | `class="bd-avatar"`，里面写一到两个字的缩写                                     |
| `data-tone` | `blush` `sand` `rose`；不写是中性                                               |
| `data-size` | `sm`：24px（卡片、规格行、看板卡片里的参与人）                                  |
| 叠放        | 相邻的头像自动叠放，之间不要留空白；末尾可跟 `<span data-part="more">+3</span>` |
| 托盘里      | `.bd-tray > .bd-item > .bd-avatar` 自动变成 7 圆角                              |

悬停时要显示全名，写 `data-tip="林舟"`（悬浮提示），不要写 `title`。

## 对照

```html do
<span
  ><span class="bd-avatar" data-size="sm" data-tone="sand" data-tip="Rhedar">RH</span
  ><span class="bd-avatar" data-size="sm" data-tone="blush" data-tip="林舟">LZ</span
  ><span data-part="more">+3</span></span
>
```

```html dont
<span style="display: flex; gap: 4px">
  <img class="bd-avatar" src="rh.png" style="border: 2px solid #fff" title="Rhedar" />
  <img class="bd-avatar" src="lz.png" style="border: 2px solid #fff" title="林舟" />
</span>
```

叠放和分隔由框架处理：不要加 `gap`，也不要用白色描边隔开（深色模式下会露出白圈）；名字写 `data-tip`，不写 `title`。

---
title: 提醒
design: 提醒格（Alert）
summary: 格子里的一行提醒用 bd-alert；到期、失败、配额告警这类要单独占一格的提醒用提醒格。都不把整块染成警示色。
---

## 提醒条

`bd-alert` 是格子里的一行提醒：soft 底 + ink 字。不写 `data-tone` 是雾粉（已完成、已同步），`sand` 是暖杏（接近上限、计划维护），`rose` 是蔷薇（失败、即将过期）。图标写在文字前面，15px。

```html preview
<div class="bd-alert">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
  <span>配额同步已完成，3 个区域已切到新的路由表。</span>
</div>
<div class="bd-alert" data-tone="sand">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
  <span>本月用量已达 85%，接近团队版上限。</span>
</div>
<div class="bd-alert" data-tone="rose">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </svg>
  <span>web-edge-03 健康检查连续失败 3 次，已暂停向它转发流量。</span>
</div>
```

## 提醒格

整格提醒写 `<article class="bd-tile" data-variant="alert">`，它是普通的白色格子：左边 34px 图标底 `<span data-part="icon">`，中间 `<div data-part="body">` 放标题（前面一个状态标签）和一行说明，右边 `<div data-part="actions">` 放操作和关闭按钮。点 `data-part="close"` 时格子用高度动画收起；它独占一行拼图时，连这一行和下方的细缝一起收掉。

```html canvas
<section class="bd-mosaic" data-cols="1">
  <article class="bd-tile" data-variant="alert">
    <span data-part="icon">
      <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    </span>
    <div data-part="body">
      <h3><span class="bd-pill" data-tone="sand">即将到期</span>团队版将在 3 天后续费</h3>
      <p>续费金额 ¥1,280，将从尾号 4242 的卡扣款。</p>
    </div>
    <div data-part="actions">
      <button type="button" class="bd-button" data-variant="blush" data-size="sm">管理订阅</button>
      <button
        type="button"
        class="bd-button"
        data-variant="ghost"
        data-shape="icon"
        data-size="sm"
        data-part="close"
        aria-label="关闭提醒"
      >
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  </article>
</section>
```

## 图标底的颜色

图标底默认是暖杏；`data-tone="rose"` 用于失败、超限，`data-tone="blush"` 用于进行中的通知。颜色只落在图标底和状态标签上，格子本身保持白色。

```html canvas
<section class="bd-mosaic" data-cols="1">
  <article class="bd-tile" data-variant="alert">
    <span data-part="icon" data-tone="rose">
      <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </svg>
    </span>
    <div data-part="body">
      <h3><span class="bd-pill" data-tone="rose">失败</span>checkout-service 部署失败</h3>
      <p>构建步骤 <code>pnpm build</code> 在 2 分 14 秒时退出，线上仍是上一个版本。</p>
    </div>
    <div data-part="actions">
      <button type="button" class="bd-button" data-size="sm">查看日志</button>
      <button type="button" class="bd-button" data-variant="blush" data-size="sm">重新部署</button>
    </div>
  </article>
</section>
```

## 写法

| 写在哪                      | 写法                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------- |
| 提醒条                      | `<div class="bd-alert">`，里面是 `<svg data-icon>` 和一段 `<span>` 文字                     |
| 提醒条 `data-tone`          | `sand` `rose`；不写是雾粉                                                                   |
| 提醒格                      | `<article class="bd-tile" data-variant="alert">`，放在 [bd-mosaic](components/mosaic.md) 里 |
| `<span data-part="icon">`   | 34px 图标底，`data-tone="rose"` / `"blush"`；不写是暖杏                                     |
| `<div data-part="body">`    | 标题 `<h2>` / `<h3>` / `<b>`（里面先放一个 [bd-pill](components/pill.md)）+ 一行 `<p>`      |
| `<div data-part="actions">` | 小号按钮；关闭按钮写 `data-part="close"` 和 `aria-label`                                    |

≤640 时提醒格的操作换到下一行，和正文左对齐。会自动消失、不占版面的反馈用 [toast()](components/toast.md)；需要用户回答的用 [bd-modal](components/modal.md) 或 `confirm()`。

## 运行时

提醒格的关闭由运行时接管，不用写脚本：

- 点 `data-part="close"`：先在格子上发出 `bd-close`（冒泡），然后高度收起、淡出，结束后移除元素；
- 提醒格是所在 `bd-mosaic` 里唯一的格子时，整行和下方的细缝一起收掉，下面的内容平滑上移；
- 用户开启「减少动效」时直接移除。

```js
document.addEventListener('bd-close', (e) => {
  if (e.target.matches('.bd-tile[data-variant="alert"]')) {
    // 记住用户已经关掉这条提醒，下次不再显示
  }
});
```

提醒条 `bd-alert` 没有运行时行为。

## 对照

```html do
<div class="bd-alert" data-tone="sand">
  <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  <span>本月用量已达 85%，接近团队版上限。</span>
</div>
```

```html dont
<div class="bd-tile bd-alert" style="background: #f7e3c8">
  <span class="warning">⚠ 本月用量已达 85%！！</span>
</div>
```

不要把整个格子染成警示色，也不要一个元素挂两个组件类、写死颜色；颜色用 `data-tone`，图标用 Lucide 线性图标。

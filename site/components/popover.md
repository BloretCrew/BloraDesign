---
title: 浮层
design: 浮层与反馈
summary: 触发按钮旁边弹出的一块白色面板，里面可以放任意内容：一组规格、最近的通知、一段说明。
---

## 按钮 + 面板

`bd-popover` 里是触发按钮和 `<div data-part="panel" popover>`。面板是 15 圆角的白色浮层，从按钮下方展开；点外部或按 Esc 关闭。面板里的内容自己排，常见的是一小段 [bd-spec](components/spec.md) 规格行。

```html preview
<div class="bd-popover">
  <button type="button" class="bd-button" data-part="trigger">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <path d="M6 6h.01" />
      <path d="M6 18h.01" />
    </svg>
    <span>checkout-service</span>
  </button>
  <div data-part="panel" popover>
    <dl class="bd-spec" data-density="compact">
      <div>
        <dt>区域</dt>
        <dd>亚太 · 香港</dd>
      </div>
      <div>
        <dt>规格</dt>
        <dd>均衡 4 vCPU / 8 GB</dd>
      </div>
      <div>
        <dt>上次部署</dt>
        <dd>12 分钟前 · a3f9c21</dd>
      </div>
    </dl>
  </div>
</div>
```

触发按钮和面板不需要写 `id`：运行时会给面板生成 `id`，并在按钮上写好 `popovertarget`、`aria-controls` 和 `aria-expanded`。

## 一组通知

面板里也可以放一个 [bd-tray](components/tray.md)，每一行是一个 [bd-item](components/item.md)，比如顶栏铃铛弹出的最近通知。触发按钮只有图标时必须写 `aria-label`；有未读时写 `data-dot`。按钮靠右（顶栏、行尾）时在 `bd-popover` 上写 `data-align="end"`，面板和按钮右对齐。

```html preview
<div class="bd-popover" data-popover-demo="inbox">
  <button
    type="button"
    class="bd-button"
    data-shape="icon"
    data-dot
    data-part="trigger"
    aria-label="通知，有 2 条未读"
  >
    <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path
        d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
      />
    </svg>
  </button>
  <div data-part="panel" popover>
    <ul class="bd-tray">
      <li class="bd-item">
        <span data-part="icon" data-tone="rose">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
        </span>
        <div>
          <strong>web-edge-03 健康检查失败</strong>
          <small>5 分钟前</small>
        </div>
      </li>
      <li class="bd-item">
        <span data-part="icon" data-tone="blush">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M19 8v6" />
            <path d="M22 11h-6" />
          </svg>
        </span>
        <div>
          <strong>林夏 接受了团队邀请</strong>
          <small>1 小时前</small>
        </div>
      </li>
    </ul>
  </div>
</div>
<script type="module">
  const host = document.querySelector('[data-popover-demo="inbox"]');
  host.querySelector('[data-part="panel"]').addEventListener('toggle', (e) => {
    if (e.newState !== 'open') return;
    const bell = host.querySelector('[data-part="trigger"]');
    bell.removeAttribute('data-dot');
    bell.setAttribute('aria-label', '通知');
  });
</script>
```

## 写法

| 写在哪   | 写法                                                                   |
| -------- | ---------------------------------------------------------------------- |
| 外壳     | `<div class="bd-popover">`；`data-align="end"` 面板右对齐              |
| 触发按钮 | `bd-button` + `data-part="trigger"`（不写时取外壳里第一个 `<button>`） |
| 面板     | `<div data-part="panel" popover>`，至少 210 宽，内边距 7               |
| 内容     | 任意：规格行 `bd-spec`、托盘 `bd-tray`、说明 `<p>`                     |

面板里是一组操作时用 [bd-menu](components/menu.md)；只是确认一次危险操作用 [bd-popconfirm](components/popconfirm.md)；只有一行说明、不需要点的用 [data-tip](components/tooltip.md)。内容多到需要标题和底部按钮时，改用 [bd-modal](components/modal.md) 或 [bd-drawer](components/drawer.md)。

## 运行时

- 面板用原生 `popover`（`auto`）：点触发按钮开关，点外部或按 Esc 关闭；同一时间只开一个；
- 面板默认放在按钮下方 7px，下方放不下时翻到上方，左右不出窗口；内容变高、页面滚动、窗口缩放时重新定位；
- 展开时从上方 4px、0.97 倍连续展开，关闭时反向收起；
- 打开时焦点留在按钮上，Tab 进入面板；开关时面板发出原生的 `toggle` 事件，按钮的 `aria-expanded` 同步更新。

```js
panel.addEventListener('toggle', (e) => {
  if (e.newState === 'open') loadDeployInfo();
});
panel.hidePopover(); // 从代码关闭
```

## 对照

```html do
<div class="bd-popover">
  <button type="button" class="bd-button" data-part="trigger">部署详情</button>
  <div data-part="panel" popover>…</div>
</div>
```

```html dont
<div class="bd-popover">
  <button type="button" class="bd-button" onclick="panel.style.display = 'block'">部署详情</button>
  <div class="panel" style="position: absolute; border: 1px solid #ddd">…</div>
</div>
```

不要自己写显示隐藏和定位，也不要给面板画边框：面板写 `data-part="panel" popover`，顶层显示、点外部关闭、Esc 和定位都由浏览器和运行时负责。

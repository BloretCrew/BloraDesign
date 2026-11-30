---
title: 分页
design: 页签、分页、导航、目录树、步骤条
summary: 列表和表格底部的页码。托盘形，页码 30 × 30，当前页由连续滑动的雾粉滑块垫底；放在格子的收束行里。
---

## 页码

`<nav class="bd-pager" aria-label="分页">` 里放页码按钮，当前页 `aria-current="page"`。上一页 / 下一页写 `data-part="prev"` / `"next"`，只有图标，必须写 `aria-label`；到头了写 `disabled`。页数多时中间用 `<span data-part="gap">…</span>` 省略（写法见「对照」）。

```html preview
<nav class="bd-pager" aria-label="分页">
  <button type="button" data-part="prev" aria-label="上一页" disabled>
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  </button>
  <button type="button" aria-current="page">1</button>
  <button type="button">2</button>
  <button type="button">3</button>
  <button type="button">4</button>
  <button type="button">5</button>
  <button type="button" data-part="next" aria-label="下一页">
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </button>
</nav>
<nav class="bd-pager" aria-label="分页">
  <button type="button">1</button>
  <button type="button" aria-current="page">2</button>
  <button type="button">3</button>
</nav>
```

## 放在收束行里

列表、表格的分页放在格子底部的 `<footer data-part="foot">`：左边一句「显示 1–3，共 12 个」，右边是分页。

```html canvas
<article class="bd-tile">
  <header class="bd-head">
    <h2>实例</h2>
    <p>按创建时间倒序</p>
  </header>
  <ul class="bd-tray">
    <li class="bd-item">
      <div><span>web-edge-03</span><small>亚太 · 香港 · 4 vCPU / 8 GB</small></div>
      <span class="bd-pill" data-tone="sand" data-dot>运行中</span>
    </li>
    <li class="bd-item">
      <div><span>api-gateway</span><small>亚太 · 新加坡 · 2 vCPU / 4 GB</small></div>
      <span class="bd-pill" data-tone="sand" data-dot>运行中</span>
    </li>
    <li class="bd-item">
      <div><span>worker-02</span><small>欧洲 · 法兰克福 · 2 vCPU / 4 GB</small></div>
      <span class="bd-pill" data-dot>已暂停</span>
    </li>
  </ul>
  <footer data-part="foot">
    <p>显示 1–3，共 12 个</p>
    <nav class="bd-pager" aria-label="实例分页">
      <button type="button" data-part="prev" aria-label="上一页" disabled>
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button type="button" aria-current="page">1</button>
      <button type="button">2</button>
      <button type="button">3</button>
      <button type="button">4</button>
      <button type="button" data-part="next" aria-label="下一页">
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </nav>
  </footer>
</article>
```

## 写法

| 写在哪         | 写法                                                                             |
| -------------- | -------------------------------------------------------------------------------- |
| 容器           | `<nav class="bd-pager" aria-label="分页">`                                       |
| 页码           | 直接子元素 `<button type="button">`；服务端分页可以写 `<a href="?page=2">`       |
| 当前页         | `aria-current="page"`                                                            |
| 上一页、下一页 | `data-part="prev"` / `"next"`，13 的箭头图标 + `aria-label`；到头了写 `disabled` |
| 省略号         | `<span data-part="gap">…</span>`                                                 |

页码用等宽数字，宽度随位数变化（至少 30）。分页本身是一块凹槽底的托盘，页码透明；不要再把它放进 [bd-tray](components/tray.md) 或 [bd-group](components/group.md)。

## 运行时

- 点页码把 `aria-current="page"` 移过去，雾粉滑块连续滑过去；焦点在页码上时 ←→ / Home / End 也能切换。上一页、下一页和省略号不参与选择。
- 选中底是遮罩式的：滑块里面是选中样式、外面是普通样式，滑到两项之间时一项被切成两半。用鼠标按住当前项可以把选中底拖到别的项上，松手即选中（和点击一样会发出 `bd-change`）。
- 当前页变化前，分页上发出可取消的 `bd-change`，`detail` 是 `{ value, item }`：`value` 依次取 `data-value`、`value` 属性、页码文字。写 `data-bd-controlled` 时只发事件，由业务重新渲染页码。
- **上一页 / 下一页、省略号的展开和 `disabled` 都由业务处理**：运行时只管页码之间的切换。下面的例子在点上一页 / 下一页时点一下相邻的页码，并更新两头的 `disabled`。

```html preview
<p data-demo="audit-range">第 1–25 条，共 120 条审计记录</p>
<nav class="bd-pager" aria-label="审计记录分页" data-demo="audit-pager">
  <button type="button" data-part="prev" aria-label="上一页" disabled>
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  </button>
  <button type="button" aria-current="page">1</button>
  <button type="button">2</button>
  <button type="button">3</button>
  <button type="button">4</button>
  <button type="button">5</button>
  <button type="button" data-part="next" aria-label="下一页">
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </button>
</nav>
<script type="module">
  const pager = document.querySelector('[data-demo="audit-pager"]');
  const range = document.querySelector('[data-demo="audit-range"]');
  const pages = () => [...pager.querySelectorAll('button:not([data-part])')];
  const update = (page) => {
    const last = pages().length;
    pager.querySelector('[data-part="prev"]').disabled = page === 1;
    pager.querySelector('[data-part="next"]').disabled = page === last;
    range.textContent = `第 ${(page - 1) * 25 + 1}–${Math.min(page * 25, 120)} 条，共 120 条审计记录`;
  };
  pager.addEventListener('bd-change', (e) => update(Number(e.detail.value)));
  pager.addEventListener('click', (e) => {
    const step = e.target.closest('[data-part="prev"]')
      ? -1
      : e.target.closest('[data-part="next"]')
        ? 1
        : 0;
    if (!step) return;
    const all = pages();
    const i = all.findIndex((b) => b.getAttribute('aria-current') === 'page');
    all[i + step]?.click();
  });
</script>
```

## 对照

```html do
<nav class="bd-pager" aria-label="分页">
  <button type="button" data-part="prev" aria-label="上一页" disabled>
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  </button>
  <button type="button" aria-current="page">1</button>
  <button type="button">2</button>
  <button type="button">3</button>
  <span data-part="gap">…</span>
  <button type="button">12</button>
  <button type="button" data-part="next" aria-label="下一页">
    <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </button>
</nav>
```

```html dont
<div class="bd-pager">
  <button class="bd-button" title="上一页">‹</button>
  <button class="bd-button active">1</button>
  <button class="bd-button">2</button>
  <button class="bd-button" title="下一页">›</button>
</div>
```

页码不是按钮组件，不要加 `bd-button`；当前页写 `aria-current="page"`，不要用 `.active`；上一页 / 下一页用 `data-part` 和 Lucide 箭头图标，写 `aria-label`，不要用字符和 `title`。外层用 `<nav>` 并写 `aria-label`。

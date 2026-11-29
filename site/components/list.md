---
title: 连贯列表
design: 表格与列表
summary: 一组可选的行，没有托盘底、没有横线；选中的行雾粉浅底，相邻的选中行连成一整块。用于挂载服务、筛选项这类「从一列里挑几个」。
---

## 单选

`role="listbox"` 里每一行是 `role="option"`，`aria-selected` 标出选中项。点一行就选中它，其他行取消；悬停是凹槽底。右侧的等宽元信息写 `<span data-part="meta">`。

```html preview
<ul class="bd-list" role="listbox" aria-label="部署区域">
  <li role="option" aria-selected="true">
    <span>亚太 · 香港 <span data-part="meta">ap-hk-01</span></span>
    <span data-part="meta">11 ms</span>
  </li>
  <li role="option" aria-selected="false">
    <span>亚太 · 新加坡 <span data-part="meta">ap-sg-02</span></span>
    <span data-part="meta">38 ms</span>
  </li>
  <li role="option" aria-selected="false">
    <span>亚太 · 东京 <span data-part="meta">ap-tyo-02</span></span>
    <span data-part="meta">52 ms</span>
  </li>
  <li role="option" aria-selected="false">
    <span>美西 · 硅谷 <span data-part="meta">us-sv-01</span></span>
    <span data-part="meta">164 ms</span>
  </li>
</ul>
```

## 多选

列表写 `aria-multiselectable="true"` 时，点一行切换它自己的选中状态。相邻的选中行之间的 2px 缝会被填上，连成一块；末尾可以放一个对勾图标。

```html preview
<ul class="bd-list" role="listbox" aria-multiselectable="true" aria-label="挂载服务">
  <li role="option" aria-selected="true">
    <span>核心调度服务 <span data-part="meta">v2.4</span></span>
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </li>
  <li role="option" aria-selected="true">
    <span>边缘路由网关 <span data-part="meta">v1.9</span></span>
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </li>
  <li role="option" aria-selected="false">
    <span>身份认证中心 <span data-part="meta">v3.1</span></span>
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </li>
  <li role="option" aria-selected="true">
    <span>动态快照归档 <span data-part="meta">v1.6</span></span>
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </li>
</ul>
```

## 只读列表

不写 `role="listbox"` 时是一列普通的行（`<li>`），没有点击行为，适合展示一组带元信息的名称。

```html preview
<ul class="bd-list">
  <li><span>BLORA_DATABASE_URL</span><span data-part="meta">生产 · 2 天前</span></li>
  <li><span>BLORA_REDIS_URL</span><span data-part="meta">全部环境 · 9 天前</span></li>
  <li><span>STRIPE_SECRET_KEY</span><span data-part="meta">生产 · 1 个月前</span></li>
</ul>
```

## 写法

| 写在哪                 | 写法                                                                               |
| ---------------------- | ---------------------------------------------------------------------------------- |
| 容器                   | `class="bd-list"`；可选时 `role="listbox"` 并写 `aria-label`                       |
| `aria-multiselectable` | `true`：多选，点一行切换它自己                                                     |
| 行                     | `<li role="option" aria-selected="false">`，选中写 `"true"`；只读列表写普通 `<li>` |
| `data-part="meta"`     | 右侧或名称后的等宽元信息；选中行里自动变成半透明的雾粉墨色                         |
| `data-bd-controlled`   | 写在列表上：只发 `bd-change`，不改 `aria-selected`，由业务决定选中谁               |

三条以上的同类条目要展示名称、说明和数值时用 [bd-tray](components/tray.md) + [bd-item](components/item.md)；成行成列的数据用 [bd-table](components/table.md)。

## 运行时

点击一行时在列表上发出可取消的 `bd-change`，`detail` 是 `{ item, selected }`：`item` 是被点的那一行，`selected` 是它将要变成的状态。调用 `preventDefault()` 可以阻止这次选中。

```js
document.querySelector('.bd-list[aria-label="挂载服务"]').addEventListener('bd-change', (e) => {
  const { item, selected } = e.detail;
  if (!selected && e.currentTarget.querySelectorAll('[aria-selected="true"]').length === 1) {
    e.preventDefault(); // 至少保留一个服务
  }
});
```

## 对照

```html do
<ul class="bd-list" role="listbox" aria-label="部署区域">
  <li role="option" aria-selected="true">
    <span>亚太 · 香港</span><span data-part="meta">11 ms</span>
  </li>
  <li role="option" aria-selected="false">
    <span>亚太 · 东京</span><span data-part="meta">52 ms</span>
  </li>
</ul>
```

```html dont
<ul class="bd-list">
  <li class="selected" onclick="pick(this)">亚太 · 香港 11 ms</li>
  <li style="border-top: 1px solid #eee" onclick="pick(this)">亚太 · 东京 52 ms</li>
</ul>
```

选中状态写 `aria-selected`，不用 `.selected`；可选列表要有 `role="listbox"` / `role="option"`，运行时才会接管点击；行之间不画分隔线。

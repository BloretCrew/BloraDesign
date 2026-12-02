---
title: 批量操作栏
design: 表格与列表
summary: 表格上方的一条雾粉浅底操作栏：有勾选的行时展开，显示选中数和批量操作；没有时收起。
---

## 跟着勾选展开

`bd-bulk` 放在一张带勾选列的 [bd-table](components/table.md) 前面，和它配对（隔开放时写 `data-for="表格 id"`）。运行时接管之后它先收起；勾选任意一行时高度展开，`<span data-part="count">` 里的数字跟着变；全部取消时收起。勾选下面的实例试试。

```html preview
<div class="bd-bulk" data-for="bulk-demo-instances">
  <span>已选择 <span data-part="count">0</span> 个实例</span>
  <span data-part="actions">
    <button type="button" class="bd-button" data-variant="elevated" data-bulk-demo="重启">
      重启
    </button>
    <button type="button" class="bd-button" data-variant="elevated" data-bulk-demo="停止">
      停止
    </button>
    <button type="button" class="bd-button" data-variant="ghost" data-part="clear">清空选择</button>
  </span>
</div>
<table class="bd-table" id="bulk-demo-instances">
  <thead>
    <tr>
      <th><input type="checkbox" class="bd-checkbox" aria-label="全选" /></th>
      <th>实例</th>
      <th>状态</th>
      <th>区域</th>
      <th data-align="end">CPU</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 checkout-service" /></td>
      <td><strong>checkout-service</strong></td>
      <td><span class="bd-pill" data-tone="sand" data-dot>运行中</span></td>
      <td><code>ap-hk-01</code></td>
      <td data-align="end">42%</td>
    </tr>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 api-gateway" /></td>
      <td><strong>api-gateway</strong></td>
      <td><span class="bd-pill" data-tone="sand" data-dot>运行中</span></td>
      <td><code>ap-sg-02</code></td>
      <td data-align="end">67%</td>
    </tr>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 report-worker" /></td>
      <td><strong>report-worker</strong></td>
      <td><span class="bd-pill" data-dot>已暂停</span></td>
      <td><code>ap-tyo-02</code></td>
      <td data-align="end">0%</td>
    </tr>
  </tbody>
</table>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  const table = document.querySelector('[data-for="bulk-demo-instances"] + .bd-table');
  document.querySelector('[data-for="bulk-demo-instances"]').addEventListener('click', (e) => {
    const action = e.target.closest('[data-bulk-demo]')?.dataset.bulkDemo;
    if (!action) return;
    const n = table.querySelectorAll('tbody .bd-checkbox:checked').length;
    toast(`已对 ${n} 个实例执行${action}`);
  });
</script>
```

批量栏紧挨着放在表格（或包着表格的 [bd-scroll](components/scroll.md)）前面时，不用写 `data-for`，自动和这张表配对。两者隔开放时靠 `id` 配对：`<table class="bd-table" id="instances">` 和 `<div class="bd-bulk" data-for="instances">`。

## 批量栏里的按钮

批量栏高 43，里面的 `bd-button` 自动比小号再矮一档（27 高），不用写 `data-size`。批量操作用 `data-variant="elevated"`（白底浮起，在雾粉浅底上读得清）；`data-part="clear"` 的按钮清空全部勾选，写成 `ghost`。危险操作（批量删除）也放在这里时用 `rose`，并在执行前用 `confirm()` 确认。

```js
import { confirm, toast } from '@bloret-crew/blora-design';

bulk.querySelector('[data-action="delete"]').addEventListener('click', async () => {
  const rows = table.querySelectorAll('tbody tr[aria-selected="true"]');
  const ok = await confirm({
    title: `删除 ${rows.length} 个实例？`,
    description: '实例和它们的快照会被永久移除。',
    confirmText: '删除',
    tone: 'rose',
  });
  if (ok) toast(`已删除 ${rows.length} 个实例`);
});
```

## 写法

| 写在哪 | 写法                                                                  |
| ------ | --------------------------------------------------------------------- |
| 批量栏 | `<div class="bd-bulk" data-for="表格 id">`，放在表格正上方            |
| 表格   | `bd-table`，写 `id`，第一列是 `.bd-checkbox`（表头那一个是全选）      |
| 左边   | 一句话，选中数写在 `<span data-part="count">` 里                      |
| 右边   | `<span data-part="actions">` 里放按钮；清空选择写 `data-part="clear"` |
| 按钮   | `data-variant="elevated"`；清空用 `ghost`；不写 `data-size`           |

≤640 时批量栏允许换行，操作排到第二行。

## 运行时

- 表格接管时把批量栏设为 `hidden`；选中数从 0 变成大于 0、或回到 0 时，用高度动画切换 `hidden`；
- 每次勾选变化都更新 `data-part="count"` 的数字，选中的行标上 `aria-selected="true"`；
- 点 `data-part="clear"`：取消全部勾选并收起；
- 选择变化时表格发出 `bd-change`，`e.detail.selected` 是选中的 `<tr>` 数组（清空时是空数组）。

```js
table.addEventListener('bd-change', (e) => {
  if (!e.detail.selected) return; // 排序也会发出 bd-change，detail 里是 sort
  const names = e.detail.selected.map((tr) => tr.querySelector('strong').textContent);
  console.log('当前选中', names);
});
```

## 对照

```html do
<div class="bd-bulk" data-for="instances">
  <span>已选择 <span data-part="count">0</span> 个实例</span>
  <span data-part="actions">
    <button type="button" class="bd-button" data-variant="elevated">重启</button>
    <button type="button" class="bd-button" data-variant="ghost" data-part="clear">清空选择</button>
  </span>
</div>
<table class="bd-table" id="instances">
  …
</table>
```

```html dont
<div class="bd-bulk" style="display: none">
  <span>已选择 <b class="count">2</b> 项</span>
  <button class="bd-button" data-variant="primary" data-size="sm">批量重启</button>
</div>
<table class="bd-table">
  …
</table>
```

不写 `data-for` 或表格没有 `id`，批量栏就不会跟着勾选展开；选中数放在 `data-part="count"` 里由运行时更新；显示和隐藏交给运行时，不要自己写 `display: none`。

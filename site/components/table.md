---
title: 数据表
design: 表格与列表
summary: 真正的 `<table>`，保留表格语义。默认是无横线的数据表，悬停整行凹槽底；`data-variant="tray"` 是托盘语法的界面表格，用于对比表、DNS 记录。
---

## 数据表

主列写 `<strong>名称</strong><small>ID</small>` 两行（有这种行时行高收紧到约 50），其余列是次级墨色；规格写 `<code>`、时间写 `<time>`，数值列写 `data-align="end"`。列宽用 `<colgroup>` 的 `<col style="width: …">`，主列不写宽度、吃掉剩下的空间。

```html preview
<table class="bd-table" aria-label="实例">
  <colgroup>
    <col />
    <col style="width: 16%" />
    <col style="width: 20%" data-hide="sm" />
    <col style="width: 16%" />
  </colgroup>
  <thead>
    <tr>
      <th>名称</th>
      <th>状态</th>
      <th data-hide="sm">规格</th>
      <th data-align="end">月费用</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>api-gateway-01</strong><small>ins-7f3a9c</small></td>
      <td><span class="bd-pill" data-tone="sand" data-dot>运行中</span></td>
      <td data-hide="sm"><code>4 vCPU / 8 GB</code></td>
      <td data-align="end"><code>¥486.00</code></td>
    </tr>
    <tr>
      <td><strong>web-edge-03</strong><small>ins-2b81d0</small></td>
      <td><span class="bd-pill" data-tone="rose" data-dot>告警</span></td>
      <td data-hide="sm"><code>2 vCPU / 4 GB</code></td>
      <td data-align="end"><code>¥243.00</code></td>
    </tr>
    <tr>
      <td><strong>preview-feat-billing</strong><small>ins-c09e44</small></td>
      <td><span class="bd-pill" data-dot>已暂停</span></td>
      <td data-hide="sm"><code>1 vCPU / 2 GB</code></td>
      <td data-align="end"><code>¥0.00</code></td>
    </tr>
  </tbody>
</table>
```

## 勾选、排序和用量

第一列放 `.bd-checkbox` 就是勾选列：点整行也能勾选，选中的行自动标 `aria-selected="true"`、雾粉浅底，相邻的选中行连成一块；表头的复选框是全选，部分选中时显示半选。可排序的表头写 `aria-sort="none"` 并在里面放 `<button>`，点击后按这一列排序（数字按数值），行连续移动到新位置。用量写 `<span data-part="meter">`，行尾进入详情的箭头写 `<a data-part="go">`。

```html preview
<table class="bd-table" aria-label="节点">
  <colgroup>
    <col style="width: 38px" />
    <col />
    <col style="width: 20%" data-hide="sm" />
    <col style="width: 22%" data-hide="sm" />
    <col style="width: 18%" />
    <col style="width: 46px" />
  </colgroup>
  <thead>
    <tr>
      <th><input type="checkbox" class="bd-checkbox" aria-label="全选" /></th>
      <th aria-sort="none"><button type="button">节点</button></th>
      <th data-hide="sm">区域</th>
      <th data-hide="sm" aria-sort="none"><button type="button">CPU</button></th>
      <th data-align="end" aria-sort="none"><button type="button">延迟</button></th>
      <th><span hidden>操作</span></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <input type="checkbox" class="bd-checkbox" aria-label="选择 app-node-alpha" checked />
      </td>
      <td><strong>app-node-alpha</strong></td>
      <td data-hide="sm"><code>ap-hk-01</code></td>
      <td data-hide="sm">
        <span data-part="meter"
          ><span class="bd-progress" aria-label="CPU" aria-valuenow="42"></span>42%</span
        >
      </td>
      <td data-align="end"><code>11 ms</code></td>
      <td>
        <a href="#" data-part="go" aria-label="查看 app-node-alpha">
          <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </td>
    </tr>
    <tr>
      <td>
        <input type="checkbox" class="bd-checkbox" aria-label="选择 api-gateway-01" checked />
      </td>
      <td><strong>api-gateway-01</strong></td>
      <td data-hide="sm"><code>ap-hk-01</code></td>
      <td data-hide="sm">
        <span data-part="meter"
          ><span class="bd-progress" aria-label="CPU" aria-valuenow="67"></span>67%</span
        >
      </td>
      <td data-align="end"><code>14 ms</code></td>
      <td>
        <a href="#" data-part="go" aria-label="查看 api-gateway-01">
          <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </td>
    </tr>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 auth-service-04" /></td>
      <td><strong>auth-service-04</strong></td>
      <td data-hide="sm"><code>ap-tyo-02</code></td>
      <td data-hide="sm">
        <span data-part="meter"
          ><span class="bd-progress" aria-label="CPU" aria-valuenow="18"></span>18%</span
        >
      </td>
      <td data-align="end"><code>52 ms</code></td>
      <td>
        <a href="#" data-part="go" aria-label="查看 auth-service-04">
          <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </td>
    </tr>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 web-edge-03" /></td>
      <td><strong>web-edge-03</strong></td>
      <td data-hide="sm"><code>ap-sg-02</code></td>
      <td data-hide="sm">
        <span data-part="meter"
          ><span class="bd-progress" aria-label="CPU" aria-valuenow="91" data-tone="rose"></span
          >91%</span
        >
      </td>
      <td data-align="end"><code>38 ms</code></td>
      <td>
        <a href="#" data-part="go" aria-label="查看 web-edge-03">
          <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </td>
    </tr>
  </tbody>
</table>
```

## 批量操作

勾选列配一条 [bd-bulk](components/bulk.md)：写 `data-for="表格 id"`，有选中行时展开、没有时收起，`<span data-part="count">` 显示选中数，`data-part="clear"` 的按钮清空选择。批量栏要靠表格的 `id` 找到它，所以这里只给代码。

```html
<div class="bd-bulk" data-for="instances">
  <span>已选择 <span data-part="count">0</span> 个实例</span>
  <span data-part="actions">
    <button type="button" class="bd-button" data-variant="elevated" data-size="sm">重启</button>
    <button type="button" class="bd-button" data-variant="elevated" data-size="sm">停止</button>
    <button type="button" class="bd-button" data-variant="ghost" data-size="sm" data-part="clear">
      取消选择
    </button>
  </span>
</div>
<table class="bd-table" id="instances">
  <thead>
    <tr>
      <th><input type="checkbox" class="bd-checkbox" aria-label="全选" /></th>
      <th>名称</th>
      <th>区域</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 api-gateway-01" /></td>
      <td><strong>api-gateway-01</strong></td>
      <td><code>ap-hk-01</code></td>
    </tr>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 web-edge-03" /></td>
      <td><strong>web-edge-03</strong></td>
      <td><code>ap-sg-02</code></td>
    </tr>
  </tbody>
</table>
```

## 单元格里的下拉、不能勾选的行

单元格里可以直接放 [bd-select](components/select.md)（改角色、改状态），触发按钮的 `aria-label` 写清是哪一行的哪一项。某一行不能被勾选（所有者、受保护的资源）时，在它的复选框上写 `disabled`：这一行点不中，「全选」也不会选它。

```html preview
<table class="bd-table" aria-label="成员">
  <colgroup>
    <col style="width: 38px" />
    <col />
    <col style="width: 180px" />
  </colgroup>
  <thead>
    <tr>
      <th><input type="checkbox" class="bd-checkbox" aria-label="全选" /></th>
      <th>成员</th>
      <th>角色</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 林舟" disabled /></td>
      <td><strong>林舟</strong><small>lin.zhou@blora.dev</small></td>
      <td>
        <div class="bd-select">
          <button type="button" data-part="trigger" aria-label="林舟 的角色">
            <span data-part="value">所有者</span>
            <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div data-part="panel" popover>
            <div role="listbox" aria-label="林舟 的角色">
              <div role="option" data-value="owner" aria-selected="true">所有者</div>
              <div role="option" data-value="admin">管理员</div>
              <div role="option" data-value="member">成员</div>
              <div role="option" data-value="viewer">只读</div>
            </div>
          </div>
        </div>
      </td>
    </tr>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 沈其" /></td>
      <td><strong>沈其</strong><small>shen.qi@blora.dev</small></td>
      <td>
        <div class="bd-select">
          <button type="button" data-part="trigger" aria-label="沈其 的角色">
            <span data-part="value">管理员</span>
            <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div data-part="panel" popover>
            <div role="listbox" aria-label="沈其 的角色">
              <div role="option" data-value="owner">所有者</div>
              <div role="option" data-value="admin" aria-selected="true">管理员</div>
              <div role="option" data-value="member">成员</div>
              <div role="option" data-value="viewer">只读</div>
            </div>
          </div>
        </div>
      </td>
    </tr>
    <tr>
      <td><input type="checkbox" class="bd-checkbox" aria-label="选择 宋晴" /></td>
      <td><strong>宋晴</strong><small>song.qing@blora.dev</small></td>
      <td>
        <div class="bd-select">
          <button type="button" data-part="trigger" aria-label="宋晴 的角色">
            <span data-part="value">成员</span>
            <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div data-part="panel" popover>
            <div role="listbox" aria-label="宋晴 的角色">
              <div role="option" data-value="owner">所有者</div>
              <div role="option" data-value="admin">管理员</div>
              <div role="option" data-value="member" aria-selected="true">成员</div>
              <div role="option" data-value="viewer">只读</div>
            </div>
          </div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
```

## 当前行

主从视图里，左边列表正在右边打开的那一行写 `aria-current="true"`：雾粉浅底，主列变成雾粉墨色。当前行只有一行；它和勾选是两回事，不要用 `aria-selected` 代替。

```html preview
<table class="bd-table" aria-label="部署记录">
  <thead>
    <tr>
      <th>版本</th>
      <th data-align="end">耗时</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>v2.14.0</strong><small>a3f9c21</small></td>
      <td data-align="end"><data>48 秒</data></td>
    </tr>
    <tr aria-current="true">
      <td><strong>v2.13.2</strong><small>9be04d7</small></td>
      <td data-align="end"><data>52 秒</data></td>
    </tr>
    <tr>
      <td><strong>v2.13.1</strong><small>17c2e80</small></td>
      <td data-align="end"><data>1 分 06 秒</data></td>
    </tr>
  </tbody>
</table>
```

## 托盘表格

对比表、DNS 记录这类界面表格写 `data-variant="tray"`：表头是托盘外的一行标签，`<tbody>` 是托盘，每一行是一个白色小格。列宽写在表格上：`style="--bd-table-columns: …"`（grid 列模板）。

```html preview
<table
  class="bd-table"
  data-variant="tray"
  aria-label="DNS 记录"
  style="--bd-table-columns: minmax(0, 1.2fr) minmax(0, 0.8fr) minmax(0, 1.6fr) minmax(0, 0.6fr)"
>
  <thead>
    <tr>
      <th>场景</th>
      <th>类型</th>
      <th>记录值</th>
      <th>TTL</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>子域名</td>
      <td><code>CNAME</code></td>
      <td><code>edge.blora.app</code></td>
      <td><code>600</code></td>
    </tr>
    <tr>
      <td>根域名</td>
      <td><code>A</code></td>
      <td><code>76.223.18.40</code></td>
      <td><code>600</code></td>
    </tr>
    <tr>
      <td>根域名 IPv6</td>
      <td><code>AAAA</code></td>
      <td><code>2600:1f18::40</code></td>
      <td><code>600</code></td>
    </tr>
  </tbody>
</table>
```

## 分组的对比表

托盘表格里，分组名写成 `<tbody data-part="group"><tr><th colspan>`，是托盘上方的小标签，不单独占一个白色小格；分组后面紧跟一个装数据行的 `<tbody>`。`data-align="center"` 让第一列以外的列居中。

```html preview
<table
  class="bd-table"
  data-variant="tray"
  data-align="center"
  aria-label="套餐对比"
  style="--bd-table-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr))"
>
  <thead>
    <tr>
      <th>功能</th>
      <th>免费版</th>
      <th>专业版</th>
      <th>团队版</th>
    </tr>
  </thead>
  <tbody data-part="group">
    <tr>
      <th colspan="4" scope="colgroup">计算与部署</th>
    </tr>
  </tbody>
  <tbody>
    <tr>
      <td>实例</td>
      <td>1</td>
      <td>5</td>
      <td>不限</td>
    </tr>
    <tr>
      <td>构建分钟</td>
      <td>100</td>
      <td>1,000</td>
      <td>5,000</td>
    </tr>
  </tbody>
  <tbody data-part="group">
    <tr>
      <th colspan="4" scope="colgroup">协作与支持</th>
    </tr>
  </tbody>
  <tbody>
    <tr>
      <td>成员</td>
      <td>1</td>
      <td>3</td>
      <td>10</td>
    </tr>
    <tr>
      <td>日志保留</td>
      <td>1 天</td>
      <td>7 天</td>
      <td>30 天</td>
    </tr>
  </tbody>
</table>
```

## 写法

| 写在哪           | 写法                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| `<table>`        | `class="bd-table"`，写 `aria-label`                                                               |
| `data-variant`   | `tray`：托盘表格；列宽 `style="--bd-table-columns: …"`                                            |
| `data-align`     | 单元格上 `end`：数值列右对齐；托盘表格上 `center`：第一列以外居中                                 |
| `data-hide`      | `md`（≤1100 收起）`sm`（≤640 收起）；`<col>`、表头和这一列的每个单元格都要写                      |
| 勾选列           | 第一列 `<input type="checkbox" class="bd-checkbox" aria-label>`；表头那个是全选                   |
| 排序             | `<th aria-sort="none"><button type="button">列名</button></th>`；单元格的排序值可以写 `data-sort` |
| 主列             | `<strong>名称</strong><small>ID</small>`                                                          |
| 单元格内容       | `<code>` 规格、`<time>` 时间、`bd-pill` 状态、`<span data-part="muted">` 次要文字                 |
| 用量             | `<span data-part="meter"><span class="bd-progress" aria-valuenow>…</span>42%</span>`              |
| 行尾             | `<a href data-part="go" aria-label>` 进入详情                                                     |
| 不能勾选的行     | 这一行的复选框写 `disabled`：点不中，「全选」跳过它                                               |
| 当前行           | `<tr aria-current="true">`：主从视图里正在打开的那一行                                            |
| 单元格里的下拉   | 直接放 `bd-select`，触发按钮的 `aria-label` 写清是哪一行                                          |
| 分组（托盘表格） | `<tbody data-part="group"><tr><th colspan="列数">分组名</th></tr></tbody>`                        |

选中状态由运行时根据复选框写到行上，不需要手写 `aria-selected`。一列可选的名称用 [bd-list](components/list.md)，三五条带说明的条目用 [bd-tray](components/tray.md)。

## 运行时

- 勾选（含全选、点整行）后在表格上发出 `bd-change`，`detail.selected` 是选中的 `<tr>` 数组；批量栏的「清空」也会发出，`selected` 为空数组。
- 排序后发出 `bd-change`，`detail.sort` 是 `{ column, direction }`：`column` 是列序号，`direction` 是 `ascending` 或 `descending`。
- 业务重画了 `<tbody>`（翻页、筛选）时，运行时会自动重新同步选中状态和批量栏。

```js
document.querySelector('#instances').addEventListener('bd-change', (e) => {
  if (e.detail.sort) loadPage({ orderBy: e.detail.sort.column, dir: e.detail.sort.direction });
  if (e.detail.selected) console.log(`已选 ${e.detail.selected.length} 个实例`);
});
```

## 对照

```html do
<table class="bd-table" aria-label="实例">
  <thead>
    <tr>
      <th>名称</th>
      <th data-align="end">月费用</th>
    </tr>
  </thead>
  <tbody>
    <tr aria-selected="true">
      <td><strong>api-gateway-01</strong><small>ins-7f3a9c</small></td>
      <td data-align="end"><code>¥486.00</code></td>
    </tr>
  </tbody>
</table>
```

```html dont
<div class="bd-table">
  <div class="row selected" style="border-bottom: 1px solid #e5e5e5">
    <span>api-gateway-01</span>
    <span style="float: right">¥486.00</span>
  </div>
</div>
```

数据表要用真正的 `<table>`，排序、勾选和读屏都依赖它；行之间不画横线，选中用 `aria-selected`，数值列用 `data-align="end"` 而不是 `float`。

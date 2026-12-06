---
title: 分段控件
design: 分段控件（Segmented）
summary: 一组里选一个：时间范围、筛选、视图切换、规格档位。凹槽底，选中底是连续滑动的滑块；段数不超过 5。
---

## 时间范围和筛选

默认样式：凹槽底，选中项是白色浮起的滑块，项高 30。写 `role="radiogroup"` 和 `aria-label`，每一段是 `role="radio"` 的按钮，选中项 `aria-checked="true"`。

```html preview
<div class="bd-segmented" role="radiogroup" aria-label="时间范围">
  <button type="button" role="radio" aria-checked="false" data-value="24h">24 小时</button>
  <button type="button" role="radio" aria-checked="true" data-value="7d">7 天</button>
  <button type="button" role="radio" aria-checked="false" data-value="30d">30 天</button>
</div>
<div class="bd-segmented" role="radiogroup" aria-label="时区">
  <button type="button" role="radio" aria-checked="true" data-value="cst">UTC+8</button>
  <button type="button" role="radio" aria-checked="false" data-value="utc">UTC</button>
  <button type="button" role="radio" aria-checked="false" data-value="local">跟随系统</button>
</div>
```

## 视图切换

`data-shape="pill"` 是胶囊形，项高 29。只有图标的段是 31 宽的正圆，必须写 `aria-label`。

```html preview
<div class="bd-segmented" data-shape="pill" role="radiogroup" aria-label="视图">
  <button type="button" role="radio" aria-checked="true" aria-label="列表视图" data-value="list">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
      <path d="M3 6h.01" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M8 6h13" />
    </svg>
  </button>
  <button type="button" role="radio" aria-checked="false" aria-label="网格视图" data-value="grid">
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  </button>
</div>
<div class="bd-segmented" data-shape="pill" role="radiogroup" aria-label="看板分组">
  <button type="button" role="radio" aria-checked="true" data-value="status">按状态</button>
  <button type="button" role="radio" aria-checked="false" data-value="owner">按负责人</button>
  <button type="button" role="radio" aria-checked="false" data-value="due">按截止日</button>
</div>
```

## 规格档位

`data-tone="sand"` 是暖杏选中底，自动占满一行、各档等宽，用在新建实例、选套餐这类「选一个档位」的地方。

```html preview
<div class="bd-segmented" data-tone="sand" role="radiogroup" aria-label="内存规格">
  <button type="button" role="radio" aria-checked="false" data-value="2">轻量 2G</button>
  <button type="button" role="radio" aria-checked="true" data-value="4">均衡 4G</button>
  <button type="button" role="radio" aria-checked="false" data-value="8">高频 8G</button>
</div>
```

## 计数和小标签

段里可以放等宽计数 `<span data-part="count">` 和小标签 `<span data-part="delta">`。`data-block` 让中性样式也占满一行、各段等宽（列表上方的状态筛选）。

```html preview
<div class="bd-segmented" data-block role="radiogroup" aria-label="实例状态">
  <button type="button" role="radio" aria-checked="true" data-value="all">
    全部<span data-part="count">24</span>
  </button>
  <button type="button" role="radio" aria-checked="false" data-value="run">
    运行中<span data-part="count">19</span>
  </button>
  <button type="button" role="radio" aria-checked="false" data-value="stop">
    已停止<span data-part="count">3</span>
  </button>
  <button type="button" role="radio" aria-checked="false" data-value="warn">
    异常<span data-part="count">2</span>
  </button>
</div>
<div class="bd-segmented" role="radiogroup" aria-label="付费周期">
  <button type="button" role="radio" aria-checked="true" data-value="month">按月付</button>
  <button type="button" role="radio" aria-checked="false" data-value="year">
    按年付<span data-part="delta">省 17%</span>
  </button>
</div>
```

## 小号

`data-size="sm"` 项高 26，放在格子标题右侧的槽位里（`bd-head` 的 `data-part="end"`），这时不超过 3 段。

```html preview
<div class="bd-segmented" data-size="sm" role="radiogroup" aria-label="统计方式">
  <button type="button" role="radio" aria-checked="true" data-value="daily">按日</button>
  <button type="button" role="radio" aria-checked="false" data-value="cum">累计</button>
</div>
<div class="bd-segmented" data-size="sm" role="radiogroup" aria-label="排序">
  <button type="button" role="radio" aria-checked="true" data-value="rel">相关度</button>
  <button type="button" role="radio" aria-checked="false" data-value="new">最新</button>
</div>
```

## 写法

| 写在哪       | 写法                                                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------- |
| 容器         | `<div class="bd-segmented" role="radiogroup" aria-label="…">`                                                             |
| 每一段       | `<button type="button" role="radio">`，选中项 `aria-checked="true"`、其余 `"false"`；`data-value` 是发给 `bd-change` 的值 |
| 段数         | 2–5 段；更多选项用 [bd-select](components/select.md)，要切换面板用 [bd-tabs](components/tabs.md)                          |
| `data-shape` | `pill`：胶囊形，只有图标的段是正圆（写 `aria-label`）                                                                     |
| `data-tone`  | `sand`：暖杏选中底，占满一行、各档等宽                                                                                    |
| `data-block` | 占满一行、各段等宽                                                                                                        |
| 手机上       | 页头格、工具条里的分段控件在 ≤640 自动占满一行、各段等分；放不下计数时由页面去掉                                          |
| `data-size`  | `sm`：项高 26，放在格子标题右侧                                                                                           |
| 段内         | `<span data-part="count">` 计数、`<span data-part="delta">` 小标签、`<svg data-icon>` 图标                                |
| 状态         | 不可选的段写 `disabled`，键盘和点击都会跳过它                                                                             |

也可以写成 `role="tablist"` + `role="tab" aria-selected`，外观相同；但要切换面板时用 [bd-tabs](components/tabs.md)。选中底由运行时插入的 `<span data-part="glide">` 画，JS 加载之前选中项自己显示选中底，不会闪。

## 运行时

- 点击一段把它选中；整组只有选中项能用 Tab 进入，←→ / ↑↓ 在组内移动并选中，Home / End 跳到第一段 / 最后一段。
- 选中底是遮罩式的：滑块里面是选中样式、外面是普通样式，滑到两项之间时一项被切成两半。用鼠标按住当前项可以把选中底拖到别的项上，松手即选中（和点击一样会发出 `bd-change`）。
- 选中项变化前，组上发出可取消的 `bd-change`，`detail` 是 `{ value, item }`：`value` 依次取 `data-value`、`value` 属性、文字内容，`item` 是被点的那一段。调用 `preventDefault()` 就不切换。
- 组上写 `data-bd-controlled` 时运行时只发事件、不改 `aria-checked`，由业务自己写回状态。
- 没写 `aria-checked` 的段会被补上 `aria-checked="false"`，屏幕阅读器读得出「未选中」。

```html preview
<div class="bd-segmented" role="radiogroup" aria-label="日志级别" data-demo="log-level">
  <button type="button" role="radio" aria-checked="true" data-value="all">全部</button>
  <button type="button" role="radio" aria-checked="false" data-value="warn">警告</button>
  <button type="button" role="radio" aria-checked="false" data-value="error">错误</button>
</div>
<span class="bd-pill" data-demo="log-level-out">显示全部日志</span>
<script type="module">
  const seg = document.querySelector('[data-demo="log-level"]');
  const out = document.querySelector('[data-demo="log-level-out"]');
  const text = { all: '显示全部日志', warn: '只看警告', error: '只看错误' };
  seg.addEventListener('bd-change', (e) => {
    out.textContent = text[e.detail.value];
  });
</script>
```

## 对照

```html do
<div class="bd-segmented" role="radiogroup" aria-label="时间范围">
  <button type="button" role="radio" aria-checked="false">24 小时</button>
  <button type="button" role="radio" aria-checked="true">7 天</button>
  <button type="button" role="radio" aria-checked="false">30 天</button>
</div>
```

```html dont
<div class="bd-group">
  <button class="bd-button">24 小时</button>
  <button class="bd-button active">7 天</button>
  <button class="bd-button">30 天</button>
</div>
<select>
  <option>24 小时</option>
  <option>7 天</option>
</select>
```

「一组里选一个」是分段控件，不是按钮组；选中状态写在 `aria-checked` 上，不要用 `.active`；也不要用原生 `<select>`。超过 5 个选项用 [bd-select](components/select.md)；要切换下面的面板用 [bd-tabs](components/tabs.md)；跳转到别的页面或分区用 [bd-nav](components/nav.md)。

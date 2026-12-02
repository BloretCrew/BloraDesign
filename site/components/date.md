---
title: 日期
design: 表单
summary: 代替原生日期框和系统日期面板：外观和选择器一样的触发按钮，点开是 Blora 画的日历浮层。可以选一天，也可以选起止。
---

## 选一天

`data-mode="single"`，值写在 `data-value`（`YYYY-MM-DD`）。触发按钮里是日历图标和 `<span data-part="text">`，文字由运行时按值写好；日历由运行时画进空的 `data-part="panel"`，选中的那天雾粉实色，选完自动关闭。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <span data-part="label">生效日期</span>
    <div class="bd-date" data-mode="single" data-value="2026-12-01">
      <button type="button" data-part="trigger" aria-label="生效日期">
        <span data-part="value">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
          </svg>
          <span data-part="text">2026-12-01</span>
        </span>
      </button>
      <div data-part="panel" popover></div>
      <input type="hidden" name="effective" value="2026-12-01" />
    </div>
    <p data-part="hint">新套餐从这一天开始计费</p>
  </div>
  <div class="bd-field">
    <span data-part="label">维护窗口</span>
    <div class="bd-date" data-mode="single" data-placeholder="选择维护日期">
      <button type="button" data-part="trigger" aria-label="维护窗口">
        <span data-part="value">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
          </svg>
          <span data-part="text">选择维护日期</span>
        </span>
      </button>
      <div data-part="panel" popover></div>
      <input type="hidden" name="maintenance" />
    </div>
    <p data-part="hint">维护当天 02:00 – 04:00 暂停部署</p>
  </div>
</div>
```

没有值时显示 `data-placeholder`（默认「选择日期」）。

## 选起止

`data-mode="range"`，`data-value` 用 `/` 分隔起止两天。日历上起止两天雾粉实色，中间连成浅底胶囊带。触发按钮最后可以放一个 `<span class="bd-pill" data-part="badge">`，运行时在里面写天数。

```html preview
<div class="bd-form">
  <div class="bd-field" data-span="2">
    <span data-part="label">账单区间</span>
    <div class="bd-date" data-mode="range" data-value="2026-11-01/2026-11-28">
      <button type="button" data-part="trigger" aria-label="账单区间">
        <span data-part="value">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
          </svg>
          <span data-part="text">2026-11-01 → 11-28</span>
        </span>
        <span class="bd-pill" data-tone="sand" data-part="badge">28 天窗口</span>
      </button>
      <div data-part="panel" popover></div>
      <input type="hidden" name="period" value="2026-11-01/2026-11-28" />
    </div>
    <p data-part="hint">导出这段时间内的全部扣款记录</p>
  </div>
</div>
```

先点起点再点终点；终点早于起点时两者自动对调。只点了起点时，文字显示「→ 选择结束日」，天数标签显示「点选终点」。

## 写法

| 写在哪             | 写法                                                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| 容器               | `<div class="bd-date" data-mode="single">` 或 `data-mode="range"`                                                                   |
| `data-value`       | `2026-12-01`；区间 `2026-11-01/2026-11-28`；不写就是没有值                                                                          |
| `data-placeholder` | 没有值时触发按钮里的文字                                                                                                            |
| 触发按钮           | `<button type="button" data-part="trigger" aria-label="…">`，里面 `<span data-part="value">` 放日历图标和 `<span data-part="text">` |
| 天数标签           | 区间模式可选：触发按钮最后放 `<span class="bd-pill" data-tone="sand" data-part="badge">`                                            |
| 面板               | 空的 `<div data-part="panel" popover></div>`，日历由运行时画                                                                        |
| 表单提交           | `<input type="hidden" name="…">`，值和 `data-value` 相同                                                                            |

`data-part="text"` 里可以预先写好文字，脚本加载前也显示正确。放在 [bd-field](components/field.md) 里时宽度跟随字段；只需要「近 7 天 / 30 天」这类固定区间时用 [bd-segmented](components/segmented.md)。

## 运行时

- 点触发按钮打开日历浮层，和触发按钮右对齐，下方放不下时翻到上方；点外面或按 Esc 关闭。
- 打开时焦点落在选中的那天（没有值时是今天）。←→ 按天、↑↓ 按周移动，PageUp / PageDown 换月，Enter 或空格选中。
- 选完（单选点一天，区间点完终点）时组件上发出可取消的 `bd-change`，`detail.value` 和 `data-value` 格式相同；调用 `preventDefault()` 就不改。随后运行时更新 `data-value`、触发按钮的文字、天数标签和隐藏 `<input>`，关闭浮层。
- 写 `data-bd-controlled` 时运行时只发事件、不改值；业务确认后自己改 `data-value`，触发按钮、日历和隐藏 `<input>` 跟着更新。页面脚本直接改 `data-value`（比如「最近 7 天」这类快捷按钮）也一样。

```html preview
<div class="bd-form">
  <div class="bd-field" data-span="2">
    <span data-part="label">日志时间窗口</span>
    <div
      class="bd-date"
      data-mode="range"
      data-value="2026-11-22/2026-11-28"
      data-demo="log-window"
    >
      <button type="button" data-part="trigger" aria-label="日志时间窗口">
        <span data-part="value">
          <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
          </svg>
          <span data-part="text">2026-11-22 → 11-28</span>
        </span>
        <span class="bd-pill" data-tone="sand" data-part="badge">7 天窗口</span>
      </button>
      <div data-part="panel" popover></div>
    </div>
    <p data-part="hint" data-demo="log-window-out">查询 2026-11-22 至 2026-11-28 的日志</p>
  </div>
</div>
<script type="module">
  const date = document.querySelector('[data-demo="log-window"]');
  const out = document.querySelector('[data-demo="log-window-out"]');
  date.addEventListener('bd-change', (e) => {
    const [from, to] = e.detail.value.split('/');
    out.textContent = `查询 ${from} 至 ${to} 的日志`;
  });
</script>
```

## 对照

```html do
<div class="bd-date" data-mode="single" data-value="2027-01-15">
  <button type="button" data-part="trigger" aria-label="到期日">
    <span data-part="value">
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
      </svg>
      <span data-part="text">2027-01-15</span>
    </span>
  </button>
  <div data-part="panel" popover></div>
  <input type="hidden" name="expires" value="2027-01-15" />
</div>
```

```html dont
<input type="date" class="bd-input" name="expires" value="2027-01-15" />
<input type="text" class="bd-input" placeholder="2027-01-15" />
```

`type="date"`（以及 `time`、`datetime-local`、`month`、`week`）会露出浏览器的日历图标和系统日期面板，格式还随系统语言变化；手写日期的文本框容易输错格式。都换成 `bd-date`。

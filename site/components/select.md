---
title: 选择器
design: 表单
summary: 代替原生 `<select>` 的下拉选择：单选、多选、可搜索。面板是 Blora 画的浮层，值同步到隐藏的 `<input>`，表单照常提交。
---

## 单选

触发按钮 `data-part="trigger"` 里是 `<span data-part="value">` 和一个向下的箭头；面板 `data-part="panel"` 里是 `role="listbox"` 和一组 `role="option"`。选中项雾粉浅底、右侧带对勾；选完自动关闭。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <span data-part="label">默认区域</span>
    <div class="bd-select">
      <button type="button" data-part="trigger" aria-label="默认区域">
        <span data-part="value">亚太 · 香港</span>
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div data-part="panel" popover>
        <div role="listbox" aria-label="默认区域">
          <div role="option" data-value="ap-hk-01" aria-selected="true">亚太 · 香港</div>
          <div role="option" data-value="ap-sg-02">亚太 · 新加坡</div>
          <div role="option" data-value="ap-tyo-02">亚太 · 东京</div>
          <div role="option" data-value="eu-fra-01">欧洲 · 法兰克福</div>
          <div role="option" data-value="us-sjc-01" aria-disabled="true">北美 · 圣何塞（售罄）</div>
        </div>
      </div>
      <input type="hidden" name="region" value="ap-hk-01" />
    </div>
    <p data-part="hint">新建实例时预先选中</p>
  </div>
  <div class="bd-field">
    <span data-part="label">实例状态</span>
    <div class="bd-select">
      <button type="button" data-part="trigger" aria-label="实例状态">
        <span data-part="value"><span data-part="dot"></span>运行中</span>
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div data-part="panel" popover>
        <div role="listbox" aria-label="实例状态">
          <div role="option" data-value="running" aria-selected="true">
            <span data-part="dot"></span>运行中
          </div>
          <div role="option" data-value="paused"><span data-part="dot"></span>已暂停</div>
          <div role="option" data-value="stopped"><span data-part="dot"></span>已停止</div>
        </div>
      </div>
      <input type="hidden" name="status" value="running" />
    </div>
    <p data-part="hint">选项里的圆点、图标会原样带到触发按钮里</p>
  </div>
</div>
```

`<span data-part="value">` 里预先写好选中项的文字，脚本加载之前也是对的；不能选的选项写 `aria-disabled="true"`。

## 可搜索、多选

面板里放 `<input data-part="search">` 就能搜索，`<p data-part="empty">` 是没有结果时的提示。`role="listbox"` 上写 `aria-multiselectable="true"` 是多选：触发按钮里显示可以移除的标签，相邻的选中项连成一块，选择时面板不关闭。

```html preview
<div class="bd-form">
  <div class="bd-field" data-span="2">
    <span data-part="label">通知成员</span>
    <div class="bd-select" data-placeholder="选择要通知的成员">
      <button type="button" data-part="trigger" aria-label="通知成员">
        <span data-part="value"></span>
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div data-part="panel" popover>
        <input data-part="search" placeholder="搜索姓名或邮箱" aria-label="搜索成员" />
        <div role="listbox" aria-multiselectable="true" aria-label="通知成员">
          <div role="option" data-value="rhedar" aria-selected="true">Rhedar</div>
          <div role="option" data-value="lin.zhou" aria-selected="true">林舟</div>
          <div role="option" data-value="song.qing">宋晴</div>
          <div role="option" data-value="chen.yu" aria-selected="true">陈宇</div>
          <div role="option" data-value="he.miao">何淼</div>
        </div>
        <p data-part="empty">没有匹配的成员</p>
      </div>
      <input type="hidden" name="notify" />
    </div>
    <p data-part="hint">部署失败时同时发邮件和站内信</p>
  </div>
</div>
```

多选的初始值写在各个选项的 `aria-selected` 上，触发按钮里的标签由运行时生成，`<span data-part="value">` 留空即可。

## 写法

| 写在哪   | 写法                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------- |
| 容器     | `<div class="bd-select">`；`data-placeholder` 是没有选中项时的文字（默认「请选择…」）                   |
| 触发按钮 | `<button type="button" data-part="trigger" aria-label="…">`，里面 `<span data-part="value">` + 箭头图标 |
| 面板     | `<div data-part="panel" popover>`，里面 `<div role="listbox" aria-label="…">`                           |
| 选项     | `<div role="option" data-value="…">`；选中 `aria-selected="true"`，不可选 `aria-disabled="true"`        |
| 选项里   | `<span data-part="dot">` 星轨圆点、`<svg data-icon>` 图标；`<span data-part="label">` 指定显示的文字    |
| 多选     | `role="listbox"` 上写 `aria-multiselectable="true"`                                                     |
| 搜索     | 面板最前面 `<input data-part="search" aria-label="…">`；无结果提示 `<p data-part="empty">`              |
| 表单提交 | `<input type="hidden" name="…">`，放在组件里最后                                                        |

放在 [bd-field](components/field.md) 里时宽度跟随字段；放在 [bd-toolbar](components/toolbar.md) 里固定 150 宽。只有 2–4 个短选项、需要一眼看到全部时用 [bd-segmented](components/segmented.md)。

## 运行时

- 点触发按钮打开面板（原生 `popover`：点外面、按 Esc 关闭），面板至少和触发按钮一样宽，下方放不下时翻到上方。打开时焦点落在搜索框或当前选中项上。
- 键盘：↑↓ 在选项间移动，Enter / 空格选中；搜索框里按 Enter 选中第一个结果。
- 选中项变化前，组件上发出可取消的 `bd-change`：单选时 `detail.value` 是字符串，多选时是数组。调用 `preventDefault()` 就不改。
- 组件上写 `data-bd-controlled` 时运行时只发事件，由业务自己改选项的 `aria-selected`；触发按钮和隐藏 `<input>` 会跟着更新。
- 隐藏 `<input>` 的值是选中项的 `data-value`，多选用逗号连接。点标签上的 × 只移除这一项，不打开面板。

```html preview
<div class="bd-form">
  <div class="bd-field">
    <span data-part="label">账单年份</span>
    <div class="bd-select" data-demo="invoice-year">
      <button type="button" data-part="trigger" aria-label="账单年份">
        <span data-part="value">2026 年</span>
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div data-part="panel" popover>
        <div role="listbox" aria-label="账单年份">
          <div role="option" data-value="2026" aria-selected="true">2026 年</div>
          <div role="option" data-value="2025">2025 年</div>
          <div role="option" data-value="2024">2024 年</div>
        </div>
      </div>
    </div>
    <p data-part="hint" data-demo="invoice-year-out">2026 年共 11 张发票</p>
  </div>
</div>
<script type="module">
  const select = document.querySelector('[data-demo="invoice-year"]');
  const out = document.querySelector('[data-demo="invoice-year-out"]');
  const count = { 2026: 11, 2025: 12, 2024: 7 };
  select.addEventListener('bd-change', (e) => {
    out.textContent = `${e.detail.value} 年共 ${count[e.detail.value]} 张发票`;
  });
</script>
```

## 对照

```html do
<div class="bd-select">
  <button type="button" data-part="trigger" aria-label="国家 / 地区">
    <span data-part="value">中国大陆</span>
    <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
  <div data-part="panel" popover>
    <div role="listbox" aria-label="国家 / 地区">
      <div role="option" data-value="cn" aria-selected="true">中国大陆</div>
      <div role="option" data-value="hk">中国香港</div>
    </div>
  </div>
  <input type="hidden" name="country" value="cn" />
</div>
```

```html dont
<select class="bd-select" name="country">
  <option value="cn" selected>中国大陆</option>
  <option value="hk">中国香港</option>
</select>
<input class="bd-input" list="countries" />
<datalist id="countries">…</datalist>
```

原生 `<select>` 和 `<datalist>` 的下拉面板是浏览器和系统画的，颜色、圆角、字体都管不到，深色模式下还会露出系统的配色；用 `bd-select`，需要提交时放一个隐藏 `<input>`。

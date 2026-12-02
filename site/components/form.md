---
title: 表单
design: 表单
summary: 字段网格。按格子内容宽度自动排成三列、两列或一列；长字段用 `data-span` 跨列。
---

## 字段网格

`bd-form` 的每个直接子元素是一个 [bd-field](components/field.md)。列数看的是格子内容宽度，不是窗口：≥ 820 三列，≥ 480 两列，更窄一列。

```html preview
<form class="bd-form" novalidate>
  <div class="bd-field">
    <label data-part="label" for="ws-form-name">工作区名称</label>
    <input class="bd-input" id="ws-form-name" name="name" value="Blora Labs" />
    <p data-part="hint">显示在侧栏和邀请邮件中</p>
  </div>
  <div class="bd-field">
    <span data-part="label">工作区 ID</span>
    <div class="bd-input" data-readonly>
      <code>ws-blora-labs-7f3a</code>
      <button type="button" data-part="copy" aria-label="复制工作区 ID">
        <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
    </div>
    <p data-part="hint">调用 API 和 CLI 时使用，不可修改</p>
  </div>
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
        </div>
      </div>
      <input type="hidden" name="region" value="ap-hk-01" />
    </div>
    <p data-part="hint">新建实例时预先选中</p>
  </div>
  <div class="bd-field">
    <label data-part="label" for="ws-form-mail">账单邮箱</label>
    <label class="bd-input">
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
      <input id="ws-form-mail" name="mail" type="email" value="finance@blora-labs.com" />
    </label>
    <p data-part="hint">发票和扣款通知发到这里</p>
  </div>
  <div class="bd-field">
    <span data-part="label">时区</span>
    <div class="bd-segmented" role="radiogroup" aria-label="时区">
      <button type="button" role="radio" data-value="cst" aria-checked="true">UTC+8</button>
      <button type="button" role="radio" data-value="utc">UTC</button>
      <button type="button" role="radio" data-value="local">跟随系统</button>
    </div>
    <p data-part="hint">图表与日志使用的时间</p>
  </div>
  <div class="bd-field">
    <span data-part="label">保留天数</span>
    <div class="bd-stepper">
      <button type="button" data-part="dec" aria-label="减少保留天数">
        <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <span
        data-part="value"
        aria-label="日志保留天数"
        aria-valuenow="30"
        aria-valuemin="7"
        aria-valuemax="90"
        >30</span
      >
      <button type="button" data-part="inc" aria-label="增加保留天数">
        <svg data-icon width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
      </button>
      <input type="hidden" name="retention" value="30" />
    </div>
    <p data-part="hint">超过天数的日志自动归档</p>
  </div>
</form>
```

字段的 `<label data-part="label">` 和控件是兄弟元素，只能用 `for` / `id` 关联；同一页上每个 `id` 都要不同。没有可关联的原生控件时（只读字段、选择器、分段控件）写 `<span data-part="label">`，控件自己带 `aria-label`。

## 跨列和固定三列

公司名、地址这类长字段写 `data-span="2"` 或 `data-span="full"`；字段多、格子又够宽时，`data-cols="3"` 固定三列。格子窄到一列时跨列自动失效。

```html preview
<form class="bd-form" data-cols="3" novalidate>
  <div class="bd-field" data-span="2">
    <label data-part="label" for="addr-form-company">公司名称</label>
    <input
      class="bd-input"
      id="addr-form-company"
      name="company"
      value="上海晶格云计算科技有限公司"
    />
  </div>
  <div class="bd-field">
    <label data-part="label" for="addr-form-tax">纳税人识别号</label>
    <input class="bd-input" id="addr-form-tax" name="tax" value="91310115MA1K4QXR2T" />
  </div>
  <div class="bd-field">
    <span data-part="label">国家 / 地区</span>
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
          <div role="option" data-value="sg">新加坡</div>
          <div role="option" data-value="us">美国</div>
        </div>
      </div>
      <input type="hidden" name="country" value="cn" />
    </div>
  </div>
  <div class="bd-field">
    <label data-part="label" for="addr-form-city">城市</label>
    <input class="bd-input" id="addr-form-city" name="city" value="上海" />
  </div>
  <div class="bd-field">
    <label data-part="label" for="addr-form-zip">邮政编码</label>
    <input class="bd-input" id="addr-form-zip" name="zip" inputmode="numeric" value="201203" />
  </div>
  <div class="bd-field" data-span="full">
    <label data-part="label" for="addr-form-street">详细地址</label>
    <input
      class="bd-input"
      id="addr-form-street"
      name="street"
      value="浦东新区张江高科技园区碧波路 690 号 3 号楼 12 层"
    />
  </div>
</form>
```

## 开关行

表单里的开关（「扣款失败时换卡重试」「接收每周报告」）不做成带标签的字段，而是一行条目：左边设置名和一行说明，右边开关。几行开关放进一个托盘，写 `data-span="full"` 占满一行，跟在普通字段后面。

```html preview
<form class="bd-form" novalidate>
  <div class="bd-field">
    <label data-part="label" for="switch-form-email">账单邮箱</label>
    <input class="bd-input" id="switch-form-email" type="email" value="billing@blora.dev" />
  </div>
  <div class="bd-field">
    <label data-part="label" for="switch-form-limit">月度预算（元）</label>
    <input class="bd-input" id="switch-form-limit" inputmode="numeric" value="5000" />
  </div>
  <ul class="bd-tray" data-span="full">
    <li class="bd-item">
      <div>
        <span>扣款失败时换卡重试</span><small>主卡扣款失败后，24 小时内用备用卡再试一次</small>
      </div>
      <button
        type="button"
        class="bd-switch"
        role="switch"
        aria-checked="true"
        aria-label="扣款失败时换卡重试"
      ></button>
    </li>
    <li class="bd-item">
      <div><span>超出预算时提醒</span><small>本月用量到预算的 80% 和 100% 时发邮件</small></div>
      <button
        type="button"
        class="bd-switch"
        role="switch"
        aria-checked="false"
        aria-label="超出预算时提醒"
      ></button>
    </li>
  </ul>
</form>
```

## 写法

| 写在哪             | 写法                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------- |
| `<form>`           | `class="bd-form" novalidate`；不提交的展示型表单也可以用 `<div class="bd-form">`          |
| 子元素             | 每个字段一个 `<div class="bd-field">`；开关行放进 `<ul class="bd-tray" data-span="full">` |
| `data-cols`        | `3`：固定三列（格子 ≤ 480 时仍是一列）；不写按格子宽度自动排                              |
| 子元素 `data-span` | `2` 跨两列、`full` 占满一行                                                               |
| 保存按钮           | 不放进字段网格，写在格子的收束行 `<footer data-part="foot">` 里                           |

`bd-form` 只管排版：字段之间的间距是组间距 14，标签、控件、提示的写法见 [bd-field](components/field.md)。表单改动后需要一条「保存 / 撤销」的条用 [bd-savebar](components/savebar.md)。

## 运行时

`bd-form` 本身没有运行时；里面的控件各自的行为见各组件页。提交时需要知道：

- `bd-input`、`bd-textarea`、`bd-checkbox`、`bd-radio` 是原生元素，按 `name` 照常提交。
- `bd-select`、`bd-date`、`bd-stepper` 把值同步到组件里的 `<input type="hidden" name="…">`，写了它就会出现在 `FormData` 里。多选的值用逗号连接。
- `bd-switch`、`bd-slider`、`bd-segmented` 不是表单控件，不会被提交：监听它们的 `bd-change` 自己记下值。
- 所有控件的 `bd-change` 都会冒泡，在 `<form>` 上监听一次就能知道「有没有改过」。
- 运行时不会替你加 `novalidate`：写了 `required`、`type="email"` 的表单要自己写上，否则浏览器会弹出原生的校验气泡。校验失败时把错误写进字段的 `<p data-part="error">`，见 [bd-field](components/field.md)。

```html preview
<form class="bd-form" novalidate data-demo="notify-form">
  <div class="bd-field">
    <label data-part="label" for="notify-form-hook">Webhook 地址</label>
    <input
      class="bd-input"
      id="notify-form-hook"
      name="hook"
      type="url"
      value="https://hooks.blora.dev/deploy"
    />
    <p data-part="hint">部署完成后推送到这里</p>
  </div>
  <div class="bd-field">
    <span data-part="label">推送级别</span>
    <div class="bd-select">
      <button type="button" data-part="trigger" aria-label="推送级别">
        <span data-part="value">全部事件</span>
        <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div data-part="panel" popover>
        <div role="listbox" aria-label="推送级别">
          <div role="option" data-value="all" aria-selected="true">全部事件</div>
          <div role="option" data-value="fail">只推送失败</div>
          <div role="option" data-value="none">暂停推送</div>
        </div>
      </div>
      <input type="hidden" name="level" value="all" />
    </div>
    <p data-part="hint" data-demo="notify-form-out">还没有修改</p>
  </div>
</form>
<script type="module">
  const form = document.querySelector('[data-demo="notify-form"]');
  const out = document.querySelector('[data-demo="notify-form-out"]');
  const report = () => {
    const data = new FormData(form);
    out.textContent = `将提交 level=${data.get('level')}`;
  };
  form.addEventListener('bd-change', () => queueMicrotask(report));
  form.addEventListener('input', report);
</script>
```

`bd-change` 在状态写回之前发出（可以取消），所以要读新值时放进 `queueMicrotask`，或者直接读 `e.detail.value`。

## 对照

```html do
<form class="bd-form" novalidate>
  <div class="bd-field">
    <label data-part="label" for="ws-name">工作区名称</label>
    <input class="bd-input" id="ws-name" name="name" required />
    <p data-part="error" hidden>请填写工作区名称</p>
  </div>
  <div class="bd-field" data-span="full">
    <label data-part="label" for="ws-desc">说明</label>
    <textarea class="bd-textarea" id="ws-desc" name="desc"></textarea>
  </div>
</form>
```

```html dont
<form style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px">
  <label>工作区名称 <input class="bd-input" name="name" required /></label>
  <label
    >默认区域
    <select name="region">
      …
    </select></label
  >
  <button class="bd-button" data-variant="primary">保存</button>
</form>
```

列数交给 `bd-form` 按格子宽度决定，不要在页面里写 `grid-template-columns`；每个字段用 `bd-field` 排好标签和提示；没有 `novalidate` 时 `required` 会弹出浏览器的校验气泡；`<select>` 换成 [bd-select](components/select.md)；保存按钮放进格子的收束行。

---
title: 步骤条
design: 页签、分页、导航、目录树、步骤条
summary: 多步流程的进度：一排步骤块，当前步骤雾粉，它之前的自动显示为已完成（暖杏、对勾）。圆点里的序号由 CSS 生成。
---

## 发布进度

`<div class="bd-steps">` 里每一步是一个按钮，写 `<span data-part="title">` 和可选的 `<span data-part="desc">`。当前步骤写 `aria-current="step"`，**只标这一个**：它之前的步骤自动显示为已完成，之后的是未开始。

```html preview
<div class="bd-steps">
  <button type="button">
    <span data-part="title">镜像校验</span><span data-part="desc">SHA256 已签名</span>
  </button>
  <button type="button" aria-current="step">
    <span data-part="title">灰度发布</span><span data-part="desc">5% 流量 · 观察中</span>
  </button>
  <button type="button">
    <span data-part="title">全量切流</span><span data-part="desc">等待探针就绪</span>
  </button>
</div>
```

## 只有标题

说明可以不写；步骤多到四五个时，每步只写标题。宽度 ≤640 时步骤条自动改成竖排。

```html preview
<div class="bd-steps">
  <button type="button">
    <span data-part="title">创建工作区</span>
  </button>
  <button type="button">
    <span data-part="title">邀请成员</span>
  </button>
  <button type="button" aria-current="step">
    <span data-part="title">绑定域名</span>
  </button>
  <button type="button">
    <span data-part="title">首次部署</span>
  </button>
</div>
```

## 全部完成

整个流程走完以后，去掉 `aria-current`，在 `bd-steps` 上写 `data-complete`：每一步都显示为已完成（暖杏、对勾）。

```html preview
<div class="bd-steps" data-complete>
  <button type="button">
    <span data-part="title">镜像校验</span><span data-part="desc">SHA256 已签名</span>
  </button>
  <button type="button">
    <span data-part="title">灰度发布</span><span data-part="desc">5% 流量 · 无异常</span>
  </button>
  <button type="button">
    <span data-part="title">全量切流</span><span data-part="desc">10:42 完成</span>
  </button>
</div>
```

## 写法

| 写在哪   | 写法                                                                    |
| -------- | ----------------------------------------------------------------------- |
| 容器     | `<div class="bd-steps">`                                                |
| 每一步   | 直接子元素 `<button type="button">`                                     |
| 当前步骤 | `aria-current="step"`；之前的步骤自动显示为已完成，不需要另外标记       |
| 全部完成 | 去掉 `aria-current`，在 `bd-steps` 上写 `data-complete`                 |
| 内部     | `<span data-part="title">` 标题、`<span data-part="desc">` 说明（可选） |
| 序号     | 圆点里的数字由 CSS 计数器生成，已完成的步骤换成对勾；不写进标记         |

步骤条通常放在格子正文里，或者作为格子的收束行（`<div class="bd-steps" data-part="foot">`）。它不用滑块：状态变化时底色渐变，圆点从 0.55 倍弹回。

## 运行时

- 点击某一步，把 `aria-current="step"` 移过去；之前的步骤自动变成已完成。
- 只用来显示进度、不让用户点的步骤条（部署流水线），写 `data-bd-controlled`，由业务改 `aria-current`。
- 切换前，步骤条上发出可取消的 `bd-change`，`detail` 是 `{ item, index }`：`item` 是被点的那一步，`index` 是它的序号（从 0 开始）。`preventDefault()` 就不切换；写 `data-bd-controlled` 时只发事件，由业务改 `aria-current`。
- 步骤状态变化时（不管是点击还是业务改的 `aria-current`），圆点从 0.55 倍弹回；开启「减少动效」后只保留颜色渐变。

下面是一个新建实例的向导：只能点回已经完成的步骤，往后走用「下一步」。

```html preview
<div class="bd-steps" data-demo="wizard">
  <button type="button" aria-current="step">
    <span data-part="title">选择镜像</span><span data-part="desc">Ubuntu 24.04</span>
  </button>
  <button type="button">
    <span data-part="title">配置规格</span><span data-part="desc">均衡 4G</span>
  </button>
  <button type="button">
    <span data-part="title">网络与安全</span><span data-part="desc">默认安全组</span>
  </button>
  <button type="button">
    <span data-part="title">确认创建</span><span data-part="desc">预计 ¥0.42 / 小时</span>
  </button>
</div>
<button type="button" class="bd-button" data-variant="ghost" data-demo="wizard-back" disabled>
  上一步
</button>
<button type="button" class="bd-button" data-variant="primary" data-demo="wizard-next">
  下一步
</button>
<script type="module">
  const steps = document.querySelector('[data-demo="wizard"]');
  const back = document.querySelector('[data-demo="wizard-back"]');
  const next = document.querySelector('[data-demo="wizard-next"]');
  const all = [...steps.children];
  const current = () => all.findIndex((s) => s.getAttribute('aria-current') === 'step');
  const go = (i) => {
    for (const s of all) s.removeAttribute('aria-current');
    all[i].setAttribute('aria-current', 'step');
    back.disabled = i === 0;
    next.disabled = i === all.length - 1;
  };
  steps.addEventListener('bd-change', (e) => {
    e.preventDefault();
    if (e.detail.index < current()) go(e.detail.index);
  });
  back.addEventListener('click', () => go(current() - 1));
  next.addEventListener('click', () => go(current() + 1));
</script>
```

## 对照

```html do
<div class="bd-steps">
  <button type="button"><span data-part="title">镜像校验</span></button>
  <button type="button" aria-current="step"><span data-part="title">灰度发布</span></button>
  <button type="button"><span data-part="title">全量切流</span></button>
</div>
```

```html dont
<div class="bd-steps">
  <button type="button" class="done"><span>1</span><span data-part="title">镜像校验</span></button>
  <button type="button" class="active">
    <span>2</span><span data-part="title">灰度发布</span>
  </button>
  <button type="button"><span>3</span><span data-part="title">全量切流</span></button>
</div>
```

不要给每一步标 `.done`、`.active`：只在当前步骤写 `aria-current="step"`，已完成的状态由位置决定。序号和对勾都由 CSS 画，不要自己写数字。步骤条表示「走到哪一步了」，不是页签：切换同一位置的几块内容用 [bd-tabs](components/tabs.md)。

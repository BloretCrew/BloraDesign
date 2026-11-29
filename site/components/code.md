---
title: 代码块
design: 代码块、手风琴、骨架屏
summary: 12 圆角的凹槽底代码块，标题栏写语言、右侧一颗复制按钮；另有没有标题栏的命令行和日志两种变体。
---

## 带复制按钮

`<figure class="bd-code">` 里先是 `<figcaption>`（语言名 + 复制按钮），再是 `<pre>`。注释写 `<span data-tone="comment">`，命令提示符写 `<span data-part="prompt">$ </span>`：它不能被选中，复制时也会去掉。

```html preview
<figure class="bd-code">
  <figcaption>
    <span>bash</span>
    <button type="button" class="bd-button" data-variant="ghost" data-size="sm" data-part="copy">
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
      <span>复制</span>
    </button>
  </figcaption>
  <pre><span data-tone="comment"># 应该返回 edge.blora.app.</span>
<span data-part="prompt">$ </span>dig +short app.example.com CNAME
<span data-tone="comment"># 也可以用 CLI 立即触发一次校验</span>
<span data-part="prompt">$ </span>blora domains verify app.example.com --instance web-edge-03</pre>
</figure>
```

## 命令行

`data-variant="terminal"` 用在「开始使用」这类命令行示例：没有标题栏，文字是次级墨色。输出里成功的一行写 `<span data-tone="sand">`，警告写 `<span data-tone="rose">`。

```html preview
<figure class="bd-code" data-variant="terminal">
  <pre><span data-tone="comment"># 安装命令行工具</span>
<span data-part="prompt">$ </span>npm i -g blora-cli
<span data-part="prompt">$ </span>blora login
<span data-part="prompt">$ </span>blora deploy --region ap-hk-01
<span data-tone="comment">  构建完成 · 用时 38 秒</span>
<span data-tone="sand">  ✓ https://checkout.blora.app</span></pre>
</figure>
```

## 日志

`data-variant="log"` 是日志查看器：同样没有标题栏，行距放宽到 1.85，方便逐行扫读。时间戳写成注释色，级别用 `sand` / `rose` 区分。

```html preview
<figure class="bd-code" data-variant="log">
  <pre><span data-tone="comment">10:42:18</span> <span data-tone="sand">INFO</span>  server listening on :8080
<span data-tone="comment">10:42:19</span> <span data-tone="sand">INFO</span>  connected to postgres (pool=20)
<span data-tone="comment">10:43:02</span> <span data-tone="rose">WARN</span>  slow query 840ms · orders_by_region
<span data-tone="comment">10:43:05</span> <span data-tone="sand">INFO</span>  GET /api/regions 200 · 8ms</pre>
</figure>
```

## 写法

| 写在哪         | 写法                                                                                               |
| -------------- | -------------------------------------------------------------------------------------------------- |
| 外壳           | `<figure class="bd-code">`                                                                         |
| 标题栏         | `<figcaption>`：`<span>语言</span>` + 复制按钮                                                     |
| 复制按钮       | `<button class="bd-button" data-variant="ghost" data-size="sm" data-part="copy">`，文字放 `<span>` |
| 代码           | `<pre>`，内容顶格写，不要缩进                                                                      |
| 着色           | 注释 `<span data-tone="comment">`；成功 / 警告 `<span data-tone="sand">` / `"rose"`                |
| 提示符         | `<span data-part="prompt">$ </span>`：不能选中，不会被复制                                         |
| `data-variant` | `terminal`（命令行示例）、`log`（日志，行距 1.85）：都没有标题栏                                   |

在 [bd-prose](components/prose.md) 里，代码块前后自动留 14。

## 运行时

点击 `data-part="copy"` 时，运行时复制 `<pre>` 的文字（去掉所有命令提示符和末尾换行），把按钮里 `<span>` 的文字换成「已复制」，1.5 秒后换回来，并在 `bd-code` 上发出冒泡的 `bd-copy`，`detail.text` 是复制的内容。剪贴板不可用（比如非 HTTPS 页面）时什么也不做。

```js
document.addEventListener('bd-copy', (e) => {
  console.log('已复制', e.detail.text);
});
```

## 对照

```html do
<figure class="bd-code" data-variant="terminal">
  <pre><span data-part="prompt">$ </span>blora deploy --region ap-hk-01</pre>
</figure>
```

```html dont
<pre class="bd-code" style="background: #1e1e1e; color: #d4d4d4">
$ blora deploy --region ap-hk-01</pre>
```

代码块是 `<figure>` 外壳加 `<pre>`，不要直接把类名写在 `<pre>` 上，也不要换成深色底；提示符写进 `data-part="prompt"`，否则会跟着命令一起被复制。

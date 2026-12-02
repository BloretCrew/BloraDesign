---
title: 长文
design: 长文阅读
summary: 文档正文、文章、更新说明这类要读完的内容。普通的 HTML 标题、段落、列表、行内代码放进去就有长文排版，行高放宽、行宽限制在 720px。
---

## 正文

`bd-prose` 里直接写 `<h2>` `<h3>` `<p>` `<ul>` `<ol>` `<strong>` `<a>` `<code>`，不用给每个元素加类名。开头的导语写 `<p data-part="lead">`（15 号、次级墨色）。正文 14.5 / 1.75，段落之间 10，章节之间 28。

```html preview
<div class="bd-prose">
  <p data-part="lead">
    把 <code>app.example.com</code> 这样的自有域名指向 Blora
    上的实例后，访问者看到的就是你的品牌域名。HTTPS 证书由 Blora 自动签发和续期。
  </p>
  <h2>准备工作</h2>
  <ol>
    <li>确认你有域名 DNS 的管理权限，能够添加 CNAME 和 CAA 记录。</li>
    <li>在控制台打开目标实例，进入<strong>设置 › 域名</strong>，点击<strong>添加域名</strong>。</li>
  </ol>
  <h3>子域名（推荐）</h3>
  <p>
    子域名使用 CNAME 记录指向 <code>edge.blora.app</code>，Blora
    会按访问者所在区域选择最近的边缘节点。详细的记录类型见<a href="#">DNS 记录参考</a>。
  </p>
  <ul>
    <li>每个实例最多绑定 <strong>20</strong> 个域名。</li>
    <li>DNS 生效通常只需要几分钟，个别注册商最长需要 48 小时。</li>
  </ul>
</div>
```

## 提示和注意

提示框写 `<aside>`：浅底（tile-tint），开头一个 [bd-pill](components/pill.md) 状态标签，后面一段 `<p>`。不把整块染成彩色。提示用暖杏或雾粉，注意（会出问题的情况）用蔷薇。

```html preview
<div class="bd-prose">
  <p>修改解析记录之前，先确认旧平台上的域名已经解绑。</p>
  <aside>
    <span class="bd-pill" data-tone="sand">提示</span>
    <p>修改记录前先把 TTL 调低到 600 秒，出问题时可以更快地切回旧配置；确认稳定后再改回 3600。</p>
  </aside>
  <aside>
    <span class="bd-pill" data-tone="rose">注意</span>
    <p>
      如果域名设置了 CAA 记录但没有包含 <code>letsencrypt.org</code>，证书会一直停留在「签发中」。
    </p>
  </aside>
</div>
```

## 代码和问答

正文里可以直接放 [bd-code](components/code.md)、托盘表格 [bd-table](components/table.md) 和 [bd-accordion](components/accordion.md)，它们前后自动留 14。

```html preview
<div class="bd-prose">
  <p>添加记录后，可以用下面的命令确认解析是否已经生效：</p>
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
<span data-part="prompt">$ </span>dig +short app.example.com CNAME</pre>
  </figure>
  <p>如果命令没有返回结果，等几分钟再试；仍然没有，检查主机记录是否填成了完整域名。</p>
</div>
```

## 写法

| 写在哪 | 写法                                                             |
| ------ | ---------------------------------------------------------------- |
| 外壳   | `<div class="bd-prose">`，放在格子里；行宽上限 720px             |
| 导语   | `<p data-part="lead">`                                           |
| 标题   | `<h2>`（章节，前面 28）、`<h3>`（小节）                          |
| 正文   | `<p>` `<ul>` `<ol>` `<strong>` `<a>` 行内 `<code>`，不用加类名   |
| 提示框 | `<aside>` + 开头一个 `bd-pill` + `<p>`                           |
| 块     | `bd-code`、`table.bd-table[data-variant="tray"]`、`bd-accordion` |

`bd-prose` 是唯一放宽行高的地方：界面上其他文字仍是 1.55。屏幕更宽时，多出的宽度给右侧栏（文章信息、目录），不在正文两侧留白，格子内边距也不因为是长文而加大。

## 对照

```html do
<div class="bd-prose">
  <h2>准备工作</h2>
  <p>确认你有域名 DNS 的管理权限。</p>
  <aside>
    <span class="bd-pill" data-tone="sand">提示</span>
    <p>修改记录前先把 TTL 调低到 600 秒。</p>
  </aside>
</div>
```

```html dont
<div class="bd-prose" style="max-width: none; padding: 48px">
  <h2>准备工作</h2>
  <p>确认你有域名 DNS 的管理权限。</p>
  <div style="background: #fff4e5; border-left: 4px solid #f0a020">
    提示：修改记录前先把 TTL 调低到 600 秒。
  </div>
</div>
```

不要放开行宽、加大内边距；提示框用 `<aside>` 加状态标签，不要用整块彩色底和左侧色条。

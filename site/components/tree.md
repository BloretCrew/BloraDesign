---
title: 目录树
design: 页签、分页、导航、目录树、步骤条
summary: 可以展开收起的层级列表（配置文件、代码目录）。ARIA tree：文件夹写 aria-expanded，文件写 aria-selected，选中底连续滑动。
---

## 配置文件

`<ul class="bd-tree" role="tree">` 里每一项是 `<li role="treeitem">`，这一行写在 `<span data-part="node">` 里，子项放在 `<ul role="group">`。文件夹写 `aria-expanded`，前面是 11 的箭头（`data-part="chevron"`，收起时转向右）和 14 的文件夹图标（自动暖杏色）；文件写 `aria-selected`，图标 13。

```html preview
<ul class="bd-tree" role="tree" aria-label="配置文件">
  <li role="treeitem" aria-expanded="true">
    <span data-part="node">
      <svg
        data-icon
        data-part="chevron"
        width="11"
        height="11"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
        />
      </svg>
      <span>deploy/</span>
    </span>
    <ul role="group">
      <li role="treeitem" aria-expanded="false">
        <span data-part="node">
          <svg
            data-icon
            data-part="chevron"
            width="11"
            height="11"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
          <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
            />
          </svg>
          <span>regions/</span>
        </span>
        <ul role="group">
          <li role="treeitem" aria-selected="false">
            <span data-part="node">
              <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              </svg>
              <span>ap-hk-01.yml</span>
            </span>
          </li>
          <li role="treeitem" aria-selected="false">
            <span data-part="node">
              <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              </svg>
              <span>eu-fra-01.yml</span>
            </span>
          </li>
        </ul>
      </li>
      <li role="treeitem" aria-selected="true">
        <span data-part="node">
          <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span>orbit-mesh.yml</span>
        </span>
      </li>
      <li role="treeitem" aria-selected="false">
        <span data-part="node">
          <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span>snapshot-policy.toml</span>
        </span>
      </li>
    </ul>
  </li>
  <li role="treeitem" aria-expanded="false">
    <span data-part="node">
      <svg
        data-icon
        data-part="chevron"
        width="11"
        height="11"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
        />
      </svg>
      <span>policies/</span>
    </span>
    <ul role="group">
      <li role="treeitem" aria-selected="false">
        <span data-part="node">
          <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span>rate-limit.rego</span>
        </span>
      </li>
      <li role="treeitem" aria-selected="false">
        <span data-part="node">
          <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span>geo-fence.rego</span>
        </span>
      </li>
    </ul>
  </li>
  <li role="treeitem" aria-selected="false">
    <span data-part="node">
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      </svg>
      <span>README.md</span>
    </span>
  </li>
</ul>
```

## 写法

| 写在哪 | 写法                                                                                     |
| ------ | ---------------------------------------------------------------------------------------- |
| 容器   | `<ul class="bd-tree" role="tree" aria-label="…">`                                        |
| 每一项 | `<li role="treeitem">`，第一个子元素是 `<span data-part="node">`（图标 + `<span>` 名字） |
| 文件夹 | `aria-expanded="true"` / `"false"`；子项放在 `<ul role="group">`；名字略粗               |
| 文件   | `aria-selected="true"` / `"false"`；整棵树只有一个 `"true"`                              |
| 图标   | 箭头 `<svg data-icon data-part="chevron" width="11" height="11">`、文件夹 14、文件 13    |

每一层缩进 20。树本身没有底色，放在格子正文里；文件夹的展开状态写在 HTML 上，首屏就是对的，不需要等脚本。

## 运行时

- 点文件夹展开 / 收起（高度过渡），点文件选中它；选中底是一块滑块，换文件时滑过去，所在文件夹被收起时滑块隐藏。
- 键盘：整棵树只有一行能用 Tab 进入（选中的文件，没有就是第一行）。↑↓ 在可见的行之间移动；→ 展开文件夹，已展开时进入第一个子项；← 收起文件夹，或回到上一级；Enter / 空格 展开收起文件夹、选中文件。
- 选中文件前，树上发出可取消的 `bd-change`，`detail` 是 `{ item }`（被选中的 `treeitem`）；`preventDefault()` 就不选中。写 `data-bd-controlled` 时只发事件，由业务改 `aria-selected`。展开收起不发事件。

```html preview
<ul class="bd-tree" role="tree" aria-label="代码文件" data-demo="code-tree">
  <li role="treeitem" aria-expanded="true">
    <span data-part="node">
      <svg
        data-icon
        data-part="chevron"
        width="11"
        height="11"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
      <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
        />
      </svg>
      <span>src/</span>
    </span>
    <ul role="group">
      <li role="treeitem" aria-expanded="true">
        <span data-part="node">
          <svg
            data-icon
            data-part="chevron"
            width="11"
            height="11"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
          <svg data-icon width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
            />
          </svg>
          <span>routes/</span>
        </span>
        <ul role="group">
          <li role="treeitem" aria-selected="true">
            <span data-part="node">
              <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              </svg>
              <span>checkout.ts</span>
            </span>
          </li>
          <li role="treeitem" aria-selected="false">
            <span data-part="node">
              <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              </svg>
              <span>orders.ts</span>
            </span>
          </li>
        </ul>
      </li>
      <li role="treeitem" aria-selected="false">
        <span data-part="node">
          <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span>server.ts</span>
        </span>
      </li>
    </ul>
  </li>
  <li role="treeitem" aria-selected="false">
    <span data-part="node">
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      </svg>
      <span>package.json</span>
    </span>
  </li>
</ul>
<span class="bd-pill" data-tone="blush" data-demo="code-tree-out">src/routes/checkout.ts</span>
<script type="module">
  const tree = document.querySelector('[data-demo="code-tree"]');
  const out = document.querySelector('[data-demo="code-tree-out"]');
  const name = (item) => item.querySelector(':scope > [data-part="node"] > span').textContent;
  tree.addEventListener('bd-change', (e) => {
    const parts = [];
    for (let el = e.detail.item; el; el = el.parentElement.closest('[role="treeitem"]'))
      parts.unshift(name(el));
    out.textContent = parts.join('');
  });
</script>
```

## 对照

```html do
<ul class="bd-tree" role="tree" aria-label="配置文件">
  <li role="treeitem" aria-expanded="true">
    <span data-part="node"
      ><svg
        data-icon
        data-part="chevron"
        width="11"
        height="11"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" /></svg
      ><span>policies/</span></span
    >
    <ul role="group">
      <li role="treeitem" aria-selected="true">
        <span data-part="node"><span>rate-limit.rego</span></span>
      </li>
    </ul>
  </li>
</ul>
```

```html dont
<ul class="bd-tree">
  <li class="open">
    <span>▾ policies/</span>
    <ul>
      <li class="selected" onclick="openFile()">rate-limit.rego</li>
    </ul>
  </li>
</ul>
```

展开和选中写在 `aria-expanded` / `aria-selected` 上，不要用 `.open`、`.selected`；每一行包在 `data-part="node"` 里（点击、滑块、键盘都认它）；箭头用 `data-part="chevron"` 的图标，不要写字符。选中文件后要做的事监听 `bd-change`，不要写 `onclick`。目录树表示层级里的文件；页面之间跳转用 [bd-nav](components/nav.md)。

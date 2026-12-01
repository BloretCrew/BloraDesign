---
title: 手风琴
design: 代码块、手风琴、骨架屏
summary: 一组可以展开的问答，用原生 `<details>` 写。展开时雾粉浅底、箭头转 180°，展开和收起都有高度过渡。
---

## 默认

`bd-accordion` 里是一组 `<details>`：`<summary>` 里先写问题 `<span>`，末尾放一个向下的箭头图标；回答放在 `<summary>` 后面的 `<div>` 里。默认展开的那一条写 `open`。浏览器自带的三角已经去掉了。

```html preview
<div class="bd-accordion">
  <details open>
    <summary>
      <span>为什么实例重启后公网 IP 没有变化？</span>
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
    <div><p>公网 IP 绑定在实例上，重启不会释放；只有销毁实例或手动解绑时才会回收。</p></div>
  </details>
  <details>
    <summary>
      <span>快照会占用套餐里的存储额度吗？</span>
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
    <div><p>会。快照按实际占用计入存储额度，超出的部分按 0.12 元 / GB / 月计费。</p></div>
  </details>
</div>
```

## 托盘形

三条以上的同类问题（常见问题）用 `data-variant="tray"`：托盘底，每条问题是一个白色小格，展开时变成雾粉浅底。小格最低 40 高，回答的字号和行高接近正文。

```html preview
<div class="bd-accordion" data-variant="tray">
  <details open>
    <summary>
      <span>域名已经指向 Blora，为什么控制台还显示「等待验证」？</span>
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
    <div>
      <p>
        控制台每 5
        分钟检查一次解析结果。刚修改过记录的话，可以点击<strong>立即验证</strong>；仍然失败时，检查是否还有旧的
        A 记录和新的 CNAME 冲突。
      </p>
    </div>
  </details>
  <details>
    <summary>
      <span>可以把同一个域名同时绑定到两个实例吗？</span>
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
    <div>
      <p>
        不可以。一个域名同一时间只能绑定到一个实例；需要灰度切换时，用流量分配把一部分请求转到新实例。
      </p>
    </div>
  </details>
  <details>
    <summary>
      <span>年付套餐中途升级怎么计费？</span>
      <svg data-icon width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
    <div><p>按剩余天数折算差价，当天生效；下一个账单周期开始按新套餐的年付价格计费。</p></div>
  </details>
</div>
```

## 写法

| 写在哪         | 写法                                                                                  |
| -------------- | ------------------------------------------------------------------------------------- |
| 外壳           | `<div class="bd-accordion">`，里面只放 `<details>`                                    |
| 每一条         | `<details>`；默认展开写 `open`                                                        |
| 问题           | `<summary><span>问题</span><svg data-icon>箭头</svg></summary>`，箭头是最后一个子元素 |
| 回答           | `<summary>` 后面的 `<div>`，里面写 `<p>`                                              |
| `data-variant` | `tray`：托盘底 + 白色小格（三条以上的同类问题）                                       |

放在 [bd-prose](components/prose.md) 里时，前后自动留 14。

## 运行时

运行时接管 `<summary>` 的点击：展开时高度从问题行连续展开到全文（340ms），收起时先收回高度再去掉 `open`（300ms）。减少动效时直接切换，不做过渡。每条 `<details>` 独立开合，不会自动收起其他条；状态仍然是原生的 `open` 属性，可以监听 `toggle` 事件。

## 对照

```html do
<div class="bd-accordion">
  <details>
    <summary>
      <span>快照会占用存储额度吗？</span>
      <svg data-icon width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
    <div><p>会，按实际占用计入。</p></div>
  </details>
</div>
```

```html dont
<div class="bd-accordion">
  <button
    type="button"
    class="active"
    onclick="this.nextElementSibling.hidden = !this.nextElementSibling.hidden"
  >
    快照会占用存储额度吗？ ▼
  </button>
  <div hidden>会，按实际占用计入。</div>
</div>
```

写成 `<details>` + `<summary>`，展开状态就是 `open`，不要用按钮加 `.active` 和 `hidden` 自己切换（没有高度过渡，也不会有展开底色）；箭头用 SVG 图标放在末尾，不写字符箭头。

---
title: 选项卡片
design: 托盘（Tray）
code: bd-tray data-variant="cards"
summary: 托盘里一格一个选项的卡片：名称、价格和一行说明，选套餐、方案、付款周期时用。选中的卡片整格雾粉浅底。
---

## 选择套餐

`<div class="bd-tray" data-cols="3" data-variant="cards" role="radiogroup">` 里每格一个包着单选框的 `<label>`：第一行是单选框和 `<strong>` 名称，下面是 `<data data-part="price">` 价格和一行 `<small>` 说明。整格都能点，选中的卡片整格雾粉浅底，名称和价格变成雾粉墨色。

```html preview
<div class="bd-tray" data-cols="3" data-variant="cards" role="radiogroup" aria-label="套餐">
  <label>
    <input type="radio" class="bd-radio" name="cards-demo-plan" value="starter" />
    <strong>入门版</strong>
    <data data-part="price" value="0">免费</data>
    <small>5 人以内 · 3 个项目 · 社区支持</small>
  </label>
  <label>
    <input type="radio" class="bd-radio" name="cards-demo-plan" value="team" checked />
    <strong>团队版</strong>
    <span class="bd-pill" data-tone="blush">推荐</span>
    <data data-part="price" value="99">¥99<small>/ 人 · 月</small></data>
    <small>20 人以内 · 不限项目 · 工作日 4 小时响应</small>
  </label>
  <label>
    <input type="radio" class="bd-radio" name="cards-demo-plan" value="business" />
    <strong>企业版</strong>
    <data data-part="price" value="199">¥199<small>/ 人 · 月</small></data>
    <small>不限人数 · 单点登录 · 专属客户经理</small>
  </label>
</div>
```

## 多选的附加项

附加服务这类可以选几个的，把单选框换成勾选框，托盘去掉 `role="radiogroup"`。两列时写 `data-cols="2"`。

```html preview
<div class="bd-tray" data-cols="2" data-variant="cards" aria-label="附加服务">
  <label>
    <input type="checkbox" class="bd-checkbox" name="addon" value="backup" checked />
    <strong>每日异地备份</strong>
    <data data-part="price" value="30">¥30<small>/ 月</small></data>
    <small>保留 30 天，可按小时恢复到任意时间点</small>
  </label>
  <label>
    <input type="checkbox" class="bd-checkbox" name="addon" value="audit" />
    <strong>操作审计</strong>
    <data data-part="price" value="60">¥60<small>/ 月</small></data>
    <small>记录成员的全部操作，保留 180 天，可导出</small>
  </label>
</div>
```

## 写法

| 写在哪                     | 写法                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 托盘                       | `<div class="bd-tray" data-variant="cards" data-cols="3">`（2–4 列）；单选再写 `role="radiogroup"` 和 `aria-label` |
| 每格                       | `<label>`，第一个孩子是 `<input type="radio" class="bd-radio">` 或 `<input type="checkbox" class="bd-checkbox">`   |
| `<strong>`                 | 选项名称，和单选框同一行                                                                                           |
| `bd-pill`                  | 可选，放在名称后面，靠右（「推荐」「当前套餐」）                                                                   |
| `<data data-part="price">` | 价格，20 号等宽数字；单位写里面的 `<small>`                                                                        |
| `<small>`                  | 一行说明：人数、额度、响应时间，用「·」隔开                                                                        |

选项只有一行文字时用普通的托盘单选（见 [bd-radio](components/radio.md)），不加 `data-variant`；只有几个字的选项用[选择块](components/chips.md)。功能逐项对比放在卡片下面的[表格](components/table.md)里，不要把功能清单塞进卡片。≤640 卡片改成一列。

## 运行时

没有运行时：选中状态就是原生单选框、勾选框的 `checked`，读值用 `FormData` 或 `change` 事件。

```js
document.querySelector('[aria-label="套餐"]').addEventListener('change', (event) => {
  console.log('选择了', event.target.value);
});
```

## 对照

```html do
<div class="bd-tray" data-cols="3" data-variant="cards" role="radiogroup" aria-label="套餐">
  <label>
    <input type="radio" class="bd-radio" name="plan" value="team" checked />
    <strong>团队版</strong>
    <data data-part="price" value="99">¥99<small>/ 人 · 月</small></data>
    <small>20 人以内 · 不限项目</small>
  </label>
</div>
```

```html dont
<div class="bd-mosaic" data-cols="3">
  <article class="bd-tile selected" onclick="pick('team')">
    <h3>团队版</h3>
    <p style="font-size: 24px">¥99</p>
    <ul>
      <li>20 人以内</li>
      <li>不限项目</li>
    </ul>
  </article>
</div>
```

选项不是格子：一组选项放进一个托盘，每个选项是包着单选框的 `<label>`，键盘和表单提交才能用；选中状态是 `checked`，不加 `.selected`。

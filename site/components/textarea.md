---
title: 多行文本框
design: 表单
summary: 多行输入，外观与输入框相同：凹槽底、12 圆角，聚焦时变白并有雾粉光晕。至少 84 高，占满所在的字段。
---

## 在字段里

`<textarea class="bd-textarea">` 宽度占满所在的字段，放在 [bd-form](components/form.md) 里时通常写 `data-span="full"` 占满一行。高度默认至少 84，要更高就写 `rows`。

```html preview
<div class="bd-form">
  <div class="bd-field" data-span="full">
    <label data-part="label" for="textarea-release-note">发布说明</label>
    <textarea class="bd-textarea" id="textarea-release-note" name="note" rows="4">
修复了账单页在跨月时重复计费的问题；
部署日志支持按实例筛选；
API 新增 /v3/hooks 接口，旧接口将于 2027 年 3 月下线。</textarea>
    <p data-part="hint">显示在更新日志和发给成员的邮件里，支持换行</p>
  </div>
</div>
```

## 单独使用

不在字段里时写 `aria-label`。占位文字是四级墨色，选中文字和光标颜色都由 Blora 画。

```html preview
<textarea
  class="bd-textarea"
  rows="2"
  aria-label="回复林舟"
  placeholder="回复林舟，按 ⌘ Enter 发送"
></textarea>
```

## 写法

| 写在哪       | 写法                                                                                  |
| ------------ | ------------------------------------------------------------------------------------- |
| `<textarea>` | `class="bd-textarea"`                                                                 |
| 高度         | 默认至少 84；`rows="4"` 这类原生属性可以让它更高                                      |
| 标签         | 放进 [bd-field](components/field.md) 用 `<label for>` 关联；单独使用时写 `aria-label` |
| 错误         | 字段里写 `<p data-part="error">`，文本框写 `aria-invalid="true"`                      |

文本框不能拖拽改变大小（浏览器的拖拽角已经去掉）；内容很长、需要随输入长高时由页面脚本调整 `rows`。单行内容用 [bd-input](components/input.md)。

## 对照

```html do
<div class="bd-field" data-span="full">
  <label data-part="label" for="ticket-detail">问题描述</label>
  <textarea class="bd-textarea" id="ticket-detail" name="detail" rows="5"></textarea>
  <p data-part="hint">附上报错信息和发生时间，处理会更快</p>
</div>
```

```html dont
<textarea
  class="bd-textarea"
  style="resize: vertical; border: 1px solid #ddd"
  placeholder="问题描述"
></textarea>
<div class="bd-textarea" contenteditable="true"></div>
```

不要重新打开拖拽角、画描边或写死颜色；也不要用 `contenteditable` 的 `<div>` 冒充文本框，它不会随表单提交，也没有原生的撤销和输入法行为。

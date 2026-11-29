---
title: 骨架屏
design: 代码块、手风琴、骨架屏
summary: 12 高的胶囊条，内容加载完之前占住它的位置，柔和地明暗呼吸。
---

## 胶囊条

`<span class="bd-skeleton">` 是一条 12 高的胶囊，宽度用 `style="width: 72%"` 控制，长短交错才像真实的文字。它每 1.4 秒明暗呼吸一次；系统开启「减少动效」时静止。

```html preview
<div>
  <span class="bd-skeleton" style="width: 72%"></span>
  <span class="bd-skeleton" style="width: 48%; margin-top: 8px"></span>
</div>
```

## 代替一组条目

加载列表时，按真实条目的结构放几行占位：图标底照常留着，标题和说明换成两条胶囊。占位的总高度要和加载后的内容相同，容器写 `aria-busy="true"`。

```html preview
<ul class="bd-tray" aria-busy="true" aria-label="正在加载实例">
  <li class="bd-item">
    <span data-part="icon"></span>
    <div>
      <span class="bd-skeleton" style="width: 40%"></span>
      <span class="bd-skeleton" style="width: 64%; margin-top: 6px"></span>
    </div>
  </li>
  <li class="bd-item">
    <span data-part="icon"></span>
    <div>
      <span class="bd-skeleton" style="width: 52%"></span>
      <span class="bd-skeleton" style="width: 76%; margin-top: 6px"></span>
    </div>
  </li>
</ul>
```

## 写法

| 写在哪   | 写法                                                 |
| -------- | ---------------------------------------------------- |
| `<span>` | `class="bd-skeleton"`，空元素；块级，12 高、胶囊圆角 |
| 长度     | `style="width: 72%"`；几条之间长短错开               |
| 容器     | 加载中写 `aria-busy="true"`，加载完去掉              |

骨架屏没有运行时。数据回来时，用 `animateHeight` 把占位换成真实内容，高度不一致时也是连续过渡，不让整行跳变：

```js
import { animateHeight } from '@bloret-crew/blora-design';

const list = document.querySelector('[data-instances]');
animateHeight(list, () => {
  list.innerHTML = rows;
  list.removeAttribute('aria-busy');
});
```

## 对照

```html do
<div>
  <span class="bd-skeleton" style="width: 72%"></span>
  <span class="bd-skeleton" style="width: 48%; margin-top: 8px"></span>
</div>
```

```html dont
<div>
  <span class="bd-skeleton" style="width: 100%; height: 120px; background: #eee"></span>
  <p>加载中...</p>
</div>
```

不要用一整块灰色方块代替内容，也不要写死颜色；占位按真实文字的行数和长短来画，高度和替换后的内容一致。

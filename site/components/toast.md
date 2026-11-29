---
title: 提示条
design: 浮层与反馈
summary: 操作完成后在右下角升起的浅色胶囊，几秒后自动消失。由 toast() 生成，不手写标记。
---

## 弹出提示条

从 `'@bloret-crew/blora-design'` 导入 `toast()`，传一句话就行。提示条出现在窗口右下角，前面一个状态圆点，2.4 秒后下沉淡出；连续弹出时向上堆叠。

```html preview
<button type="button" class="bd-button" data-variant="primary" data-demo-toast="deploy">
  部署
</button>
<button type="button" class="bd-button" data-demo-toast="copy">复制 SSH 命令</button>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  document.querySelector('[data-demo-toast="deploy"]').addEventListener('click', () => {
    toast('checkout-service 开始部署，约 40 秒后就绪');
  });
  document.querySelector('[data-demo-toast="copy"]').addEventListener('click', () => {
    toast('已复制 SSH 命令');
  });
</script>
```

## 语气

`tone` 决定圆点的颜色：不写是雾粉（完成、已发送），`sand` 是暖杏（提醒、接近上限），`rose` 是蔷薇（失败、被拒绝）。胶囊本身始终是浅色浮层，不会整条变红。

```html preview
<button type="button" class="bd-button" data-demo-toast-tone="blush">保存开票信息</button>
<button type="button" class="bd-button" data-demo-toast-tone="sand">导出用量</button>
<button type="button" class="bd-button" data-demo-toast-tone="rose">删除默认卡</button>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  const messages = {
    blush: ['开票信息已保存，下一张发票生效'],
    sand: ['本期用量已导出，超出套餐的 12 GB 单独列出', { tone: 'sand' }],
    rose: ['默认卡不能删除，请先把其他卡设为默认', { tone: 'rose' }],
  };
  for (const button of document.querySelectorAll('[data-demo-toast-tone]')) {
    button.addEventListener('click', () => toast(...messages[button.dataset.demoToastTone]));
  }
</script>
```

## 显示时长

`duration` 是停留的毫秒数，默认 2400。句子较长、需要用户读完的提示可以延长；更长、需要操作的内容不要放进提示条，改用 [bd-alert](components/alert.md) 或 [bd-modal](components/modal.md)。

```html preview
<button type="button" class="bd-button" data-demo-toast-long>升级到团队版</button>
<script type="module">
  import { toast } from '@bloret-crew/blora-design';

  document.querySelector('[data-demo-toast-long]').addEventListener('click', () => {
    toast('升级立即生效，差价 ¥640 计入下一张发票', { duration: 5000 });
  });
</script>
```

## 写法

| 写在哪     | 写法                                                      |
| ---------- | --------------------------------------------------------- |
| 调用       | `toast(message, { tone, duration })`，没有返回值          |
| `message`  | 一句话，写结果（「已复制 SSH 命令」），不写「操作成功！」 |
| `tone`     | `'blush'`（默认，雾粉）`'sand'` `'rose'`                  |
| `duration` | 停留的毫秒数，默认 `2400`                                 |

文案按 [DESIGN.md](DESIGN.md) 的语气写：说发生了什么、接下来会怎样，不加感叹号。

## 运行时

`toast()` 第一次调用时在 `<body>` 末尾放一个容器，之后的提示条都追加进去：

```html
<div class="bd-toast" aria-live="polite">
  <div role="status">已复制 SSH 命令</div>
  <div role="status" data-tone="rose">无法访问剪贴板</div>
</div>
```

- 容器 `aria-live="polite"`、每条 `role="status"`，屏幕阅读器会在空闲时朗读；
- 进入时从下方 12px 升起，离开时加 `data-leaving`、下沉淡出后移除；开启「减少动效」时直接移除；
- 桌面端在右下角右对齐，≤640 左右各留 12px、居中堆叠；
- 提示条不抢焦点、不能点掉，所以里面不放按钮或链接。

```js
import { toast } from '@bloret-crew/blora-design';

try {
  await navigator.clipboard.writeText('ssh deploy@10.0.4.12');
  toast('已复制 SSH 命令');
} catch {
  toast('无法访问剪贴板', { tone: 'rose' });
}
```

## 对照

```html do
<script type="module">
  import { toast } from '@bloret-crew/blora-design';
  toast('实例 checkout-service 已重启');
</script>
```

```html dont
<script>
  alert('重启成功！');
</script>
<div class="bd-toast" style="background: #e9f7ef">重启成功</div>
```

不要用浏览器的 `alert()`，也不要手写 `bd-toast` 标记或改它的颜色；提示条只通过 `toast()` 生成。

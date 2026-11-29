---
title: 状态标签
design: 状态标签（Pill）
summary: 胶囊形的状态标签，soft 底 + ink 字。用固定的状态词说明一件事现在处于什么状态：进行中、已完成、失败、草稿。
---

## 四种颜色

`data-tone` 选颜色，不写是中性（凹槽底 + 三级墨色）。颜色跟着状态词走，不按喜好挑：雾粉是正在发生，暖杏是已经好了，蔷薇是出了问题，中性是还没开始或停下了。

```html preview
<span class="bd-pill" data-tone="blush">进行中</span>
<span class="bd-pill" data-tone="blush">评审中</span>
<span class="bd-pill" data-tone="sand">已完成</span>
<span class="bd-pill" data-tone="sand">已支付</span>
<span class="bd-pill" data-tone="rose">失败</span>
<span class="bd-pill" data-tone="rose">超限</span>
<span class="bd-pill">待开始</span>
<span class="bd-pill">草稿</span>
```

## 运行状态圆点

列表里表示实例、服务的运行状态时加 `data-dot`，文字前面多一颗 6px 的圆点，扫一眼就能看出哪几行不正常。

```html preview
<span class="bd-pill" data-tone="sand" data-dot>运行中</span>
<span class="bd-pill" data-tone="rose" data-dot>失败</span>
<span class="bd-pill" data-dot>已暂停</span>
```

## 放在列表行里

状态标签通常放在 [bd-item](components/item.md) 的末尾、表格的状态列，或者格子标题后面。

```html preview
<ul class="bd-tray">
  <li class="bd-item">
    <div><strong>web-edge-03</strong><small>ap-hk-01 · 2 vCPU · 4 GB</small></div>
    <span class="bd-pill" data-tone="sand" data-dot>运行中</span>
  </li>
  <li class="bd-item">
    <div><strong>checkout-api</strong><small>ap-sg-02 · 4 vCPU · 8 GB</small></div>
    <span class="bd-pill" data-tone="rose" data-dot>失败</span>
  </li>
  <li class="bd-item">
    <div><strong>billing-worker</strong><small>eu-fra-01 · 1 vCPU · 2 GB</small></div>
    <span class="bd-pill" data-dot>已暂停</span>
  </li>
</ul>
```

## 状态词

状态用词是固定的，按颜色分组。新增状态词要求 2–4 个字，描述状态而不是形容；先在下表里找，找不到再加进 [DESIGN.md](DESIGN.md)。

| 颜色                     | 状态词                                                                 |
| ------------------------ | ---------------------------------------------------------------------- |
| 雾粉 `blush`             | 进行中、评审中、重试中、推荐、最新、大版本                             |
| 暖杏 `sand`              | 已完成、已支付、当前、接近上限、测试中、正常、已恢复、已开启、全部正常 |
| 蔷薇 `rose`              | 逾期、失败、超限、已触发、未恢复、已废弃                               |
| 中性（不写 `data-tone`） | 待开始、计划中、已暂停、静默中、未开启、已退款、草稿                   |

## 写法

| 写在哪      | 写法                                      |
| ----------- | ----------------------------------------- |
| `<span>`    | `class="bd-pill"`，里面只放状态词         |
| `data-tone` | `blush` `sand` `rose`；不写是中性         |
| `data-dot`  | 前面一颗 6px 状态圆点（列表里的运行状态） |

分类（不是状态）用方角标签块 [bd-tag](components/tag.md) `data-shape="square"`，比如更新类型「新功能 / 改进 / 修复」、成员角色、告警严重程度；可移除的筛选条件也是 `bd-tag`。

## 对照

```html do
<span class="bd-pill" data-tone="rose" data-dot>失败</span>
<span class="bd-tag" data-shape="square">修复</span>
```

```html dont
<span class="bd-pill" style="background: #fde2e2; color: #c0392b">失败啦</span>
<span class="bd-pill" data-tone="rose">修复</span>
```

不要写死颜色，颜色只用 `data-tone`；状态词用固定的词，不加语气；「修复」是分类不是状态，用方角标签块，也不用蔷薇色，免得读成「失败」。

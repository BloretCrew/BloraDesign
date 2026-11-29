---
title: 上传区
design: 表单
summary: 拖入或点击上传文件的区域，代替 `type="file"` 的按钮。凹槽底加 1.5px 虚线轮廓，是整套设计里唯一允许的线框。
---

## 拖拽或点击

`<label class="bd-dropzone">` 包住隐藏的 `<input type="file">`，点击任何位置都会打开系统的文件选择窗口。里面从左到右是图标 `data-part="icon"`、文字 `data-part="text"`（`<b>` 标题 + `<small>` 格式说明）和一个状态标签。悬停或拖入文件时虚线和底色变成雾粉。

```html preview
<label class="bd-dropzone">
  <input type="file" name="manifest" accept=".yml,.yaml,.json" hidden />
  <span data-part="icon">
    <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m17 8-5-5-5 5" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </svg>
  </span>
  <span data-part="text">
    <b>拖拽或点击上传部署清单</b>
    <small>.yml / .json · 不超过 2 MB</small>
  </span>
  <span class="bd-pill" data-tone="blush">待上传</span>
</label>
```

## 上传中

开始上传时在上传区上写 `aria-busy="true"`，雾粉浅底从左向右铺开；状态标签同时改成「上传中」。上传完成后去掉 `aria-busy`，标签换成结果。

```html preview
<label class="bd-dropzone" aria-busy="true">
  <input type="file" name="certificate" accept=".pem,.crt" hidden />
  <span data-part="icon">
    <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m17 8-5-5-5 5" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </svg>
  </span>
  <span data-part="text">
    <b>blora-labs.com.pem</b>
    <small>正在校验证书链 · 4.2 KB</small>
  </span>
  <span class="bd-pill" data-tone="sand">上传中</span>
</label>
```

## 写法

| 写在哪     | 写法                                                                     |
| ---------- | ------------------------------------------------------------------------ |
| 容器       | `<label class="bd-dropzone">`                                            |
| 文件输入   | `<input type="file" name="…" accept="…" hidden>`，要多选时加 `multiple`  |
| 图标       | `<span data-part="icon">` 里放 16px 的上传图标                           |
| 文字       | `<span data-part="text"><b>标题</b><small>格式与大小限制</small></span>` |
| 状态       | 最后放一个 [bd-pill](components/pill.md)：待上传、上传中、已上传、失败   |
| 上传中     | `aria-busy="true"`                                                       |
| 作为收束行 | 放在格子最后时写 `data-part="foot"`，贴住格子底边                        |

点击后弹出的系统文件选择窗口属于操作系统，网页无法替换，这是唯一的例外。

## 运行时

- 拖入文件时上传区写上 `data-dragover`（雾粉高亮），拖出或放下时去掉。
- 放下的文件交给里面的 `<input type="file">`，并触发它的 `change`；所以无论点击选择还是拖入，都在上传区上发出一次 `bd-change`，`detail.files` 是 `File` 数组。
- 运行时不负责上传：在 `bd-change` 里自己发请求，开始时写 `aria-busy="true"`，结束后去掉，并更新状态标签。

```html preview
<label class="bd-dropzone" data-demo="invoice-upload">
  <input type="file" name="invoice" accept=".pdf" hidden />
  <span data-part="icon">
    <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m17 8-5-5-5 5" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </svg>
  </span>
  <span data-part="text">
    <b data-demo="invoice-upload-title">拖拽或点击上传对公转账回单</b>
    <small>.pdf · 不超过 10 MB</small>
  </span>
  <span class="bd-pill" data-tone="blush" data-demo="invoice-upload-state">待上传</span>
</label>
<script type="module">
  const zone = document.querySelector('[data-demo="invoice-upload"]');
  const title = document.querySelector('[data-demo="invoice-upload-title"]');
  const state = document.querySelector('[data-demo="invoice-upload-state"]');
  zone.addEventListener('bd-change', (e) => {
    const [file] = e.detail.files;
    title.textContent = file.name;
    state.textContent = '上传中';
    state.dataset.tone = 'sand';
    zone.setAttribute('aria-busy', 'true');
    setTimeout(() => {
      zone.removeAttribute('aria-busy');
      state.textContent = '已上传';
    }, 1200);
  });
</script>
```

## 对照

```html do
<label class="bd-dropzone">
  <input type="file" name="avatar" accept=".png,.jpg" hidden />
  <span data-part="icon">
    <svg data-icon width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m17 8-5-5-5 5" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </svg>
  </span>
  <span data-part="text"><b>上传团队头像</b><small>.png / .jpg · 至少 256 × 256</small></span>
  <span class="bd-pill" data-tone="blush">待上传</span>
</label>
```

```html dont
<input type="file" name="avatar" accept=".png,.jpg" />
<div style="border: 2px dashed #ccc">把文件拖到这里</div>
```

`type="file"` 露出的是浏览器的「选择文件」按钮和「未选择任何文件」文字，各家不一样也改不了样式；自己画的虚线框是写死颜色的描边，也不会把拖入的文件交给表单。用 `bd-dropzone`。

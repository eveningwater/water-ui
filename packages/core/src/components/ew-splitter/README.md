# EW Splitter 分割面板组件

EW Splitter 用于水平或垂直划分区域，支持拖拽调整面板大小、折叠面板、最小/最大尺寸限制以及 lazy 懒加载模式。API 与 Element Plus 的 Splitter 保持一致（Web Components 形式）。

## 基础用法

未设置 `size` 时会自动均分空间：

```html
<ew-splitter>
  <ew-splitter-pane size="30%">左侧面板</ew-splitter-pane>
  <ew-splitter-pane>右侧面板</ew-splitter-pane>
</ew-splitter>
```

## 垂直布局

```html
<ew-splitter layout="vertical">
  <ew-splitter-pane size="40%">顶部面板</ew-splitter-pane>
  <ew-splitter-pane size="60%">底部面板</ew-splitter-pane>
</ew-splitter>
```

## 可折叠

配置 `collapsible` 后，悬停分割条即可看到折叠按钮。折叠面板时可结合 `min` 限制拖拽展开的尺寸。

```html
<ew-splitter>
  <ew-splitter-pane collapsible min="50">面板 1</ew-splitter-pane>
  <ew-splitter-pane collapsible>面板 2</ew-splitter-pane>
  <ew-splitter-pane>面板 3</ew-splitter-pane>
</ew-splitter>
```

`collapsible` 支持以下取值：

| 取值 | 说明 |
|------|------|
| `collapsible` / `collapsible="true"` / `collapsible="both"` | 同时启用 start 与 end 方向 |
| `collapsible="start"` | 仅启用 start 方向 |
| `collapsible="end"` | 仅启用 end 方向 |
| `collapsible="false"` | 禁用折叠 |

## 禁用拖拽

任意相邻面板设置 `resizable="false"` 时，对应分割条不可拖拽。

```html
<ew-splitter>
  <ew-splitter-pane>面板 1</ew-splitter-pane>
  <ew-splitter-pane resizable="false">面板 2（拖拽禁用）</ew-splitter-pane>
  <ew-splitter-pane>面板 3</ew-splitter-pane>
</ew-splitter>
```

## 面板尺寸

`size` 支持百分比与像素值，数字按像素处理；拖拽或折叠后会派发 `update:size` 事件。

```html
<ew-splitter>
  <ew-splitter-pane>面板 1</ew-splitter-pane>
  <ew-splitter-pane size="100px" min="50" max="200">面板 2</ew-splitter-pane>
  <ew-splitter-pane>面板 3</ew-splitter-pane>
</ew-splitter>
```

## Lazy 模式

开启 `lazy` 后，拖拽过程中不会实时更新面板尺寸，仅在拖拽结束时更新。

```html
<ew-splitter lazy>
  <ew-splitter-pane>面板 1</ew-splitter-pane>
  <ew-splitter-pane>面板 2</ew-splitter-pane>
</ew-splitter>
```

## API

### EwSplitter 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `layout` | `'horizontal' \| 'vertical'` | `'horizontal'` | 分割方向 |
| `lazy` | `boolean` | `false` | 是否开启懒加载模式 |

### EwSplitter 事件

事件通过 `event.detail` 传递参数：

| 事件名 | detail | 说明 |
|--------|--------|------|
| `resize-start` | `{ index: number, sizes: number[] }` | 开始拖拽面板，`index` 为分割条索引 |
| `resize` | `{ index: number, sizes: number[] }` | 拖拽调整面板过程中触发（`lazy` 模式下不触发） |
| `resize-end` | `{ index: number, sizes: number[] }` | 结束拖拽面板 |
| `collapse` | `{ index: number, type: 'start' \| 'end', sizes: number[] }` | 折叠/展开面板 |

### EwSplitterPane 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `size` | `string \| number` | - | 面板尺寸（像素或百分比），数字按像素处理 |
| `min` | `string \| number` | - | 面板最小尺寸（像素或百分比） |
| `max` | `string \| number` | - | 面板最大尺寸（像素或百分比） |
| `resizable` | `boolean` | `true` | 是否允许调整大小 |
| `collapsible` | `boolean \| 'start' \| 'end' \| 'both'` | `false` | 是否允许折叠 |

### EwSplitterPane 事件

| 事件名 | detail | 说明 |
|--------|--------|------|
| `update:size` | `number` | 面板尺寸变化时触发，单位为像素 |

### EwSplitterPane 插槽

| 插槽名 | 说明 |
|--------|------|
| `default` | 面板默认内容 |
| `start-collapsible` | 自定义 start 折叠按钮内容 |
| `end-collapsible` | 自定义 end 折叠按钮内容 |

### EwSplitterPane 暴露

| 属性 | 类型 | 说明 |
|------|------|------|
| `splitterPanelRef` | `HTMLElement \| null` | 面板内容容器元素 |

## 使用示例

```html
<ew-splitter id="splitter">
  <ew-splitter-pane size="30%" collapsible min="50">
    <div style="padding: 20px;">左侧面板</div>
  </ew-splitter-pane>
  <ew-splitter-pane>
    <div style="padding: 20px;">右侧面板</div>
  </ew-splitter-pane>
</ew-splitter>

<script type="module">
  import '@water-ui/core';

  const splitter = document.getElementById('splitter');

  splitter.addEventListener('resize-start', (event) => {
    console.log('resize-start', event.detail.index, event.detail.sizes);
  });

  splitter.addEventListener('resize', (event) => {
    console.log('resize', event.detail.index, event.detail.sizes);
  });

  splitter.addEventListener('resize-end', (event) => {
    console.log('resize-end', event.detail.index, event.detail.sizes);
  });

  splitter.addEventListener('collapse', (event) => {
    console.log('collapse', event.detail.index, event.detail.type, event.detail.sizes);
  });

  const pane = splitter.querySelector('ew-splitter-pane');
  pane.addEventListener('update:size', (event) => {
    console.log('panel size:', event.detail);
  });
</script>
```

## 注意事项

1. 组件需要至少两个 `ew-splitter-pane` 子元素才能拖拽调整
2. 分割面板自身没有固定高度，需要在父容器上设置宽高
3. 百分比尺寸基于容器内容区域计算，像素尺寸与数字尺寸按像素处理
4. 折叠按钮在鼠标悬停分割条时显示

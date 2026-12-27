# 快速开始

Water UI 是一个基于原生 Web Components 的 UI 组件库，所有组件均以自定义元素的形式提供，不依赖任何前端框架。

## 安装

使用 pnpm 安装核心组件包与主题包：

```bash
pnpm add @water-ui/core @water-ui/themes
```

如需在项目中使用内置 SVG 图标，可以同时安装图标包：

```bash
pnpm add @water-ui/icons
```

## 引入使用

在应用入口引入核心包（会自动注册所有组件）以及主题样式：

```ts
import '@water-ui/core'
import '@water-ui/themes/themes/light'
```

如果只需要暗色主题，可以引入：

```ts
import '@water-ui/themes/themes/dark'
```

然后在 HTML 中直接使用组件标签：

```html
<ew-button type="primary">主要按钮</ew-button>
<ew-input placeholder="请输入内容" clearable></ew-input>
<ew-space>
  <ew-button type="success">成功</ew-button>
  <ew-button type="warning">警告</ew-button>
  <ew-button type="danger">危险</ew-button>
</ew-space>
```

## 基本用法

### 通过属性配置

组件的配置项通过 HTML 属性传入，布尔属性存在即生效（如 `disabled`、`clearable`），默认值为 `true` 的开关型属性可以通过设置 `"false"` 关闭：

```html
<ew-button type="primary" size="large" round>圆角大按钮</ew-button>
<ew-button type="primary" plain>朴素按钮</ew-button>
<ew-button loading>加载中</ew-button>
<ew-input placeholder="禁用状态" disabled></ew-input>
```

### 监听事件

组件事件均为标准 `CustomEvent`，通过 `addEventListener` 监听，数据从 `event.detail` 获取：

```ts
const input = document.querySelector('ew-input')

input.addEventListener('input', (event) => {
  console.log('当前输入值：', event.detail)
})

const table = document.querySelector('ew-table')
table.addEventListener('selection-change', (event) => {
  console.log('选中行：', event.detail)
})
```

### 动态修改属性

组件会监听相关属性的变化并自动重新渲染：

```ts
const button = document.querySelector('ew-button')
button.setAttribute('type', 'danger')
button.setAttribute('disabled', '')
```

## 在框架中使用

由于 Water UI 组件就是标准自定义元素，在所有主流框架中都可以直接使用标签：

```vue
<!-- Vue 3 -->
<template>
  <ew-button type="primary" @click="handleClick">点击我</ew-button>
</template>
```

```tsx
// React / Solid
export function App() {
  return <ew-button type="primary">点击我</ew-button>
}
```

在框架中监听自定义事件时，请使用框架对应的原生事件绑定方式（例如 Vue 的 `@update:size` 或 React 中通过 ref 调用 `addEventListener`）。

## 浏览器兼容性

Water UI 依赖 Custom Elements v1、Shadow DOM v1 与 CSS 变量，支持以下现代浏览器：

| 浏览器 | 最低版本 |
| --- | --- |
| Chrome / Edge | 67+ |
| Firefox | 63+ |
| Safari | 12.1+ |

## 下一步

- 查看[主题定制](/guide/theme)了解如何通过 CSS 变量修改组件外观
- 浏览[组件文档](/components/button)查看每个组件的属性、事件与示例

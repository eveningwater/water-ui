---
layout: home
title: Water UI
hero:
  name: Water UI
  text: 原生 Web Components 组件库
  tagline: 轻量、跨框架、开箱即用的现代化 UI 组件库
  actions:
    - text: 快速开始
      link: /guide/
      theme: primary
    - text: 浏览组件
      link: /components/button
features:
  - title: 原生 Web Components
    details: 基于 Custom Elements 与 Shadow DOM 构建，不绑定任何框架，可在原生 HTML、Vue、React、Solid 等项目中直接使用。
  - title: 完整组件体系
    details: 覆盖基础、表单、数据展示、反馈与布局等常用场景，API 设计参考 Element Plus，上手成本低。
  - title: 主题定制
    details: 通过 CSS 变量统一管理颜色、圆角、阴影等设计令牌，内置亮色、暗色与像素风主题。
  - title: TypeScript 支持
    details: 使用 TypeScript 编写，提供完整类型定义与单元测试，带来良好的开发体验。
---

## 快速体验

只需引入核心包与主题样式，即可在任意页面中使用自定义元素：

```html
<ew-button type="primary">主要按钮</ew-button>
<ew-input placeholder="请输入内容" clearable></ew-input>
```

```ts
import '@water-ui/core'
import '@water-ui/themes/themes/light'
```

## 组件总览

- **基础组件**：[Button 按钮](/components/button)、[Icon 图标](/components/icon)、[Link 链接](/components/link)、[Text 文本](/components/text)
- **表单组件**：[Input 输入框](/components/input)、[InputNumber 数字输入框](/components/input-number)、[Checkbox 复选框](/components/checkbox)、[Radio 单选框](/components/radio)、[Select 选择器](/components/select)、[Switch 开关](/components/switch)、[Form 表单](/components/form)
- **数据展示**：[Avatar 头像](/components/avatar)、[Skeleton 骨架屏](/components/skeleton)、[Empty 空状态](/components/empty)、[Badge 徽标](/components/badge)、[Tag 标签](/components/tag)、[Card 卡片](/components/card)、[Divider 分割线](/components/divider)、[Table 表格](/components/table)、[Scrollbar 滚动条](/components/scrollbar)、[Pagination 分页](/components/pagination)
- **反馈组件**：[Modal 弹窗](/components/modal)、[Tooltip 文字提示](/components/tooltip)、[Alert 提示](/components/alert)、[Progress 进度条](/components/progress)、[Result 结果页](/components/result)、[Loading 加载](/components/loading)
- **布局组件**：[Container 布局容器](/components/container)、[Grid 栅格](/components/grid)、[Space 间距](/components/space)、[Splitter 分割面板](/components/splitter)

## 为什么选择 Water UI

Water UI 把每个组件都实现为独立的 Custom Element，组件样式封装在 Shadow DOM 中，不会污染全局样式，也不会被宿主页面的样式意外覆盖。你可以把它当作一套原生 HTML 标签来使用：

- 在任意框架中直接写 `<ew-button>`、`<ew-table>` 等标签
- 通过 HTML 属性配置组件，通过 `addEventListener` 监听事件
- 通过 CSS 变量覆盖主题令牌，无需修改组件源码

::: tip 关于文档站
本站基于 [ew-solid-press](https://eveningwater.github.io/ew-solid-ui/ew-solid-press/) 构建，组件示例均实时渲染真实的 Water UI 自定义元素。
:::

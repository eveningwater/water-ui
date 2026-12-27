# 主题定制

Water UI 使用 CSS 变量（设计令牌）来管理颜色、圆角、阴影等视觉样式。组件内部样式均通过变量取值，因此只需要覆盖对应变量即可完成主题定制。

## 引入主题

主题包 `@water-ui/themes` 提供了三套预设主题：

```ts
// 亮色主题（默认）
import '@water-ui/themes/themes/light'

// 暗色主题
import '@water-ui/themes/themes/dark'

// 像素风主题
import '@water-ui/themes/themes/pixel'
```

## 切换暗色主题

暗色主题通过 `data-theme="dark"` 选择器生效，切换 `html` 上的属性即可：

```ts
// 开启暗色主题
document.documentElement.setAttribute('data-theme', 'dark')

// 恢复亮色主题
document.documentElement.removeAttribute('data-theme')
```

像素风主题同理，使用 `data-theme="pixel"`。

## 覆盖设计令牌

在引入主题样式之后，通过 `:root` 覆盖变量即可自定义主题：

```css
:root {
  --ew-color-primary: #0ea5e9;
  --ew-color-primary-light: #38bdf8;
  --ew-color-primary-dark: #0284c7;
  --ew-border-radius-base: 10px;
  --ew-font-size-base: 14px;
}
```

如果只想在某个局部区域使用不同的主题，可以把变量定义在容器选择器上，Water UI 组件会继承最近的变量值：

```css
.my-custom-panel {
  --ew-color-primary: #7c3aed;
  --ew-color-primary-light: #a78bfa;
  --ew-color-primary-dark: #6d28d9;
}
```

## 常用变量

以下为组件最常用的一些设计令牌（完整列表见主题包源码）：

| 变量 | 说明 | 默认值（亮色） |
| --- | --- | --- |
| `--ew-color-primary` | 主色 | `#409eff` |
| `--ew-color-success` | 成功色 | `#67c23a` |
| `--ew-color-warning` | 警告色 | `#e6a23c` |
| `--ew-color-danger` | 危险色 | `#f56c6c` |
| `--ew-color-info` | 信息色 | `#909399` |
| `--ew-text-color-primary` | 主要文字颜色 | `#303133` |
| `--ew-text-color-regular` | 常规文字颜色 | `#606266` |
| `--ew-text-color-secondary` | 次要文字颜色 | `#909399` |
| `--ew-border-color` | 边框颜色 | `#dcdfe6` |
| `--ew-border-color-light` | 浅边框颜色 | `#e4e7ed` |
| `--ew-fill-color-light` | 浅填充色 | `#f5f7fa` |
| `--ew-bg-color` | 背景色 | `#ffffff` |
| `--ew-border-radius-base` | 基础圆角 | `4px` |
| `--ew-font-size-base` | 基础字号 | `14px` |

::: tip 提示
变量具体默认值以 `@water-ui/themes` 包中的 `src/default.css` 为准；覆盖时只需要定义需要修改的变量，未覆盖的变量会继续使用主题包中的值。
:::

## 在运行时动态切换

可以通过 JavaScript 动态修改 CSS 变量，实现主题实时切换：

```ts
document.documentElement.style.setProperty('--ew-color-primary', '#10b981')
```

由于组件样式全部位于 Shadow DOM 中且引用 CSS 变量，变量更新后组件外观会立即生效，无需重新渲染。

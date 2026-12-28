import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

const buttonStarIcon = `<svg viewBox='0 0 24 24' fill='currentColor'><path d='M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z'/></svg>`

const buttonEntry: WaterDocEntry = {
  id: 'button',
  group: 'basic',
  name: { zh: 'Button 按钮' },
  desc: {
    zh: '常用的操作按钮，支持多种主题色、朴素模式、圆角、圆形、图标、禁用、加载状态与原生表单类型。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 type 设置按钮主题色，size 设置尺寸，plain / round 控制外观样式。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button>默认按钮</ew-button>
            <ew-button type="primary">主要按钮</ew-button>
            <ew-button type="success">成功按钮</ew-button>
            <ew-button type="warning">警告按钮</ew-button>
            <ew-button type="danger">危险按钮</ew-button>
            <ew-button type="info">信息按钮</ew-button>
            <ew-button type="primary" plain>朴素按钮</ew-button>
            <ew-button type="primary" round>圆角按钮</ew-button>
            <ew-button type="primary" disabled>禁用按钮</ew-button>
            <ew-button type="primary" loading>加载中</ew-button>
            <ew-button type="primary" size="small">小按钮</ew-button>
            <ew-button type="primary" size="large">大按钮</ew-button>
          `}
        />
      ),
      code: `<ew-button>默认按钮</ew-button>
<ew-button type="primary">主要按钮</ew-button>
<ew-button type="success">成功按钮</ew-button>
<ew-button type="warning">警告按钮</ew-button>
<ew-button type="danger">危险按钮</ew-button>
<ew-button type="info">信息按钮</ew-button>
<ew-button type="primary" plain>朴素按钮</ew-button>
<ew-button type="primary" round>圆角按钮</ew-button>
<ew-button type="primary" disabled>禁用按钮</ew-button>
<ew-button type="primary" loading>加载中</ew-button>
<ew-button type="primary" size="small">小按钮</ew-button>
<ew-button type="primary" size="large">大按钮</ew-button>`
    },
    {
      title: { zh: '朴素按钮' },
      desc: { zh: '设置 plain 属性为按钮应用朴素样式，可搭配不同 type 使用。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button type="primary" plain>主要按钮</ew-button>
            <ew-button type="success" plain>成功按钮</ew-button>
            <ew-button type="warning" plain>警告按钮</ew-button>
            <ew-button type="danger" plain>危险按钮</ew-button>
            <ew-button type="info" plain>信息按钮</ew-button>
          `}
        />
      ),
      code: `<ew-button type="primary" plain>主要按钮</ew-button>
<ew-button type="success" plain>成功按钮</ew-button>
<ew-button type="warning" plain>警告按钮</ew-button>
<ew-button type="danger" plain>危险按钮</ew-button>
<ew-button type="info" plain>信息按钮</ew-button>`
    },
    {
      title: { zh: '图标按钮' },
      desc: { zh: '通过 icon 属性传入 SVG 字符串，可搭配普通、朴素与圆形按钮使用。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button type="primary" icon="${buttonStarIcon}">收藏</ew-button>
            <ew-button type="primary" plain icon="${buttonStarIcon}">收藏</ew-button>
            <ew-button type="success" circle icon="${buttonStarIcon}"></ew-button>
          `}
        />
      ),
      code: `<ew-button type="primary" icon="${buttonStarIcon}">收藏</ew-button>
<ew-button type="primary" plain icon="${buttonStarIcon}">收藏</ew-button>
<ew-button type="success" circle icon="${buttonStarIcon}"></ew-button>`
    },
    {
      title: { zh: '内联事件与文本按钮' },
      desc: {
        zh: 'ew-button 支持 onclick、onmouseenter、onmouseleave、onfocus、onblur 等内联事件属性，事件代码在 window 上下文中执行。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button
              id="demo-button-click"
              type="primary"
              onclick="document.getElementById('demo-button-click').textContent = '已点击'"
            >点我试试</ew-button>
            <ew-button type="primary" text>文本按钮</ew-button>
            <ew-button type="primary" link>链接按钮</ew-button>
            <ew-button type="primary" circle>+</ew-button>
            <ew-button
              onmouseenter="document.getElementById('demo-button-event-log').textContent = '事件：mouseenter'"
              onmouseleave="document.getElementById('demo-button-event-log').textContent = '事件：mouseleave'"
              onfocus="document.getElementById('demo-button-event-log').textContent = '事件：focus'"
              onblur="document.getElementById('demo-button-event-log').textContent = '事件：blur'"
            >悬停或聚焦试试</ew-button>
            <span class="water-demo__label" id="demo-button-event-log">事件：无</span>
          `}
        />
      ),
      code: `<ew-button
  id="demo-button-click"
  type="primary"
  onclick="document.getElementById('demo-button-click').textContent = '已点击'"
>点我试试</ew-button>
<ew-button type="primary" text>文本按钮</ew-button>
<ew-button type="primary" link>链接按钮</ew-button>
<ew-button type="primary" circle>+</ew-button>
<ew-button
  onmouseenter="log.textContent = 'mouseenter'"
  onmouseleave="log.textContent = 'mouseleave'"
  onfocus="log.textContent = 'focus'"
  onblur="log.textContent = 'blur'"
>悬停或聚焦试试</ew-button>`
    },
    {
      title: { zh: '原生类型与自动聚焦' },
      desc: {
        zh: 'native-type 可设置原生按钮类型（button / submit / reset），autofocus 使按钮在插入文档后自动获得焦点。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <form id="demo-button-form" style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
              <input class="water-demo-input" id="demo-button-input" placeholder="输入内容后提交" />
              <ew-button type="primary" native-type="submit">提交</ew-button>
              <ew-button native-type="reset">重置</ew-button>
              <span class="water-demo__label" id="demo-button-form-log">状态：待提交</span>
            </form>
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
              <ew-button id="demo-button-autofocus-create" type="primary" plain>创建自动聚焦按钮</ew-button>
              <div id="demo-button-autofocus-area" style="display: flex; gap: 12px; align-items: center;"></div>
            </div>
          `}
          setup={(root) => {
            const form = root.querySelector('#demo-button-form') as HTMLFormElement
            const log = root.querySelector('#demo-button-form-log')!
            const createButton = root.querySelector('#demo-button-autofocus-create')!
            const area = root.querySelector('#demo-button-autofocus-area')!
            let focusTimer: number | undefined
            const onSubmit = (event: Event) => {
              event.preventDefault()
              log.textContent = '状态：已提交'
            }
            const onReset = () => {
              log.textContent = '状态：已重置'
            }
            const createAutofocus = () => {
              area.innerHTML = `<ew-button autofocus>自动聚焦按钮</ew-button>`
              const created = area.querySelector('ew-button')
              window.clearTimeout(focusTimer)
              focusTimer = window.setTimeout(() => {
                log.textContent =
                  created && document.activeElement === created
                    ? '状态：自动聚焦成功'
                    : '状态：已创建自动聚焦按钮'
              }, 0)
            }
            form.addEventListener('submit', onSubmit)
            form.addEventListener('reset', onReset)
            createButton.addEventListener('click', createAutofocus)
            return () => {
              window.clearTimeout(focusTimer)
              form.removeEventListener('submit', onSubmit)
              form.removeEventListener('reset', onReset)
              createButton.removeEventListener('click', createAutofocus)
            }
          }}
        />
      ),
      code: `<form onsubmit="event.preventDefault(); log.textContent = '已提交'">
  <input class="water-demo-input" placeholder="输入内容" />
  <ew-button type="primary" native-type="submit">提交</ew-button>
  <ew-button native-type="reset">重置</ew-button>
</form>

<ew-button autofocus>自动聚焦按钮</ew-button>`
    }
  ],
  props: [
    {
      name: 'type',
      type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'",
      default: "'default'",
      desc: { zh: '按钮主题类型' }
    },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '按钮尺寸' } },
    { name: 'plain', type: 'boolean', default: 'false', desc: { zh: '是否为朴素按钮' } },
    { name: 'round', type: 'boolean', default: 'false', desc: { zh: '是否为圆角按钮' } },
    { name: 'circle', type: 'boolean', default: 'false', desc: { zh: '是否为圆形按钮' } },
    { name: 'text', type: 'boolean', default: 'false', desc: { zh: '是否为文本按钮' } },
    { name: 'link', type: 'boolean', default: 'false', desc: { zh: '是否为链接按钮' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用按钮' } },
    { name: 'loading', type: 'boolean', default: 'false', desc: { zh: '是否显示加载状态' } },
    { name: 'native-type', type: "'button' | 'submit' | 'reset'", default: "'button'", desc: { zh: '原生 button 的 type 属性' } },
    { name: 'autofocus', type: 'boolean', default: 'false', desc: { zh: '是否自动聚焦' } },
    { name: 'icon', type: 'string', desc: { zh: '按钮图标，传入 SVG 字符串' } },
    { name: 'onclick', type: 'string', desc: { zh: '内联点击事件代码（禁用或加载中时不执行）' } },
    { name: 'onmouseenter / onmouseleave / onfocus / onblur', type: 'string', desc: { zh: '其他内联事件代码' } }
  ],
  slots: [{ name: 'default', desc: { zh: '按钮文本或图标内容' } }]
}

const iconEntry: WaterDocEntry = {
  id: 'icon',
  group: 'basic',
  name: { zh: 'Icon 图标' },
  desc: {
    zh: '图标容器组件，通过默认插槽放入 SVG 图标，支持尺寸与语义色。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '将 SVG 放入 ew-icon 默认插槽即可，图标大小跟随 font-size。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-icon size="large">
              <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            </ew-icon>
            <ew-icon color="primary">
              <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
            </ew-icon>
            <ew-icon color="success">
              <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>
            </ew-icon>
            <ew-icon color="warning">
              <svg viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"></path></svg>
            </ew-icon>
            <ew-icon color="danger">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path></svg>
            </ew-icon>
            <ew-icon color="info">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>
            </ew-icon>
          `}
        />
      ),
      code: `<ew-icon size="large">
  <svg viewBox="0 0 24 24"><path d="..."></path></svg>
</ew-icon>
<ew-icon color="primary">
  <svg viewBox="0 0 24 24"><path d="..."></path></svg>
</ew-icon>
<ew-icon color="success">...</ew-icon>
<ew-icon color="warning">...</ew-icon>
<ew-icon color="danger">...</ew-icon>
<ew-icon color="info">...</ew-icon>`
    },
    {
      title: { zh: '自定义大小' },
      desc: { zh: '除 small / large 预设尺寸外，也可以直接设置宿主元素的 font-size。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-icon style="font-size: 16px; color: #0ea5e9;">
              <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            </ew-icon>
            <ew-icon style="font-size: 28px; color: #10b981;">
              <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            </ew-icon>
            <ew-icon style="font-size: 40px; color: #f59e0b;">
              <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            </ew-icon>
          `}
        />
      ),
      code: `<ew-icon style="font-size: 28px; color: #10b981;">
  <svg viewBox="0 0 24 24"><path d="..."></path></svg>
</ew-icon>`
    }
  ],
  props: [
    { name: 'size', type: "'small' | 'large' | string", desc: { zh: '图标尺寸预设，或直接通过 CSS font-size 控制' } },
    {
      name: 'color',
      type: "'primary' | 'success' | 'warning' | 'danger' | 'info' | string",
      desc: { zh: '图标语义色' }
    }
  ],
  slots: [{ name: 'default', desc: { zh: 'SVG 图标内容' } }]
}

const linkEntry: WaterDocEntry = {
  id: 'link',
  group: 'basic',
  name: { zh: 'Link 链接' },
  desc: {
    zh: '文字超链接组件，支持多种主题色、下划线、禁用状态与原生跳转。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 type 设置链接颜色，underline 显示下划线，href 设置跳转地址。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-link href="https://github.com/eveningwater/water-ui" target="_blank">默认链接</ew-link>
            <ew-link type="primary" underline>主要链接</ew-link>
            <ew-link type="success">成功链接</ew-link>
            <ew-link type="warning">警告链接</ew-link>
            <ew-link type="danger">危险链接</ew-link>
            <ew-link type="info">信息链接</ew-link>
            <ew-link disabled>禁用链接</ew-link>
          `}
        />
      ),
      code: `<ew-link href="https://github.com/eveningwater/water-ui" target="_blank">默认链接</ew-link>
<ew-link type="primary" underline>主要链接</ew-link>
<ew-link type="success">成功链接</ew-link>
<ew-link type="warning">警告链接</ew-link>
<ew-link type="danger">危险链接</ew-link>
<ew-link type="info">信息链接</ew-link>
<ew-link disabled>禁用链接</ew-link>`
    }
  ],
  props: [
    {
      name: 'type',
      type: "'primary' | 'success' | 'warning' | 'danger' | 'info'",
      desc: { zh: '链接主题色' }
    },
    { name: 'underline', type: 'boolean', default: 'false', desc: { zh: '是否显示下划线' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'href', type: 'string', desc: { zh: '跳转地址' } },
    { name: 'target', type: 'string', default: "'_self'", desc: { zh: '跳转目标，同 a 标签 target' } }
  ],
  events: [
    { name: 'click', desc: { zh: '点击时触发，detail 为原始 MouseEvent' } },
    { name: 'mouseenter', desc: { zh: '鼠标移入时触发，detail 为原始 MouseEvent' } },
    { name: 'mouseleave', desc: { zh: '鼠标移出时触发，detail 为原始 MouseEvent' } }
  ],
  methods: [
    { name: 'focus()', desc: { zh: '使链接获得焦点' } },
    { name: 'blur()', desc: { zh: '使链接失去焦点' } }
  ],
  slots: [{ name: 'default', desc: { zh: '链接文本内容' } }]
}

const textEntry: WaterDocEntry = {
  id: 'text',
  group: 'basic',
  name: { zh: 'Text 文本' },
  desc: {
    zh: '文本组件，支持主题色、尺寸、截断、对齐、字重与装饰样式。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 type、size、weight、style 等属性组合文本样式。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div>
              <ew-text type="primary">主要文本</ew-text>
              <ew-text type="success">成功文本</ew-text>
              <ew-text type="warning">警告文本</ew-text>
              <ew-text type="danger">危险文本</ew-text>
              <ew-text type="info">信息文本</ew-text>
            </div>
            <div>
              <ew-text size="large">大号文本</ew-text>
              <ew-text>默认文本</ew-text>
              <ew-text size="small">小号文本</ew-text>
            </div>
            <div>
              <ew-text weight="bold">加粗文本</ew-text>
              <ew-text weight="light">细体文本</ew-text>
              <ew-text style="italic">斜体文本</ew-text>
              <ew-text style="underline">下划线文本</ew-text>
              <ew-text style="line-through">删除线文本</ew-text>
            </div>
            <div>
              <ew-text disabled>禁用文本</ew-text>
              <ew-text clickable>可点击文本</ew-text>
            </div>
          `}
        />
      ),
      code: `<ew-text type="primary">主要文本</ew-text>
<ew-text type="success">成功文本</ew-text>
<ew-text type="warning">警告文本</ew-text>
<ew-text type="danger">危险文本</ew-text>
<ew-text type="info">信息文本</ew-text>

<ew-text size="large">大号文本</ew-text>
<ew-text size="small">小号文本</ew-text>
<ew-text weight="bold">加粗文本</ew-text>
<ew-text style="italic">斜体文本</ew-text>`
    },
    {
      title: { zh: '文本截断' },
      desc: { zh: 'truncated 单行省略，line-clamp 控制多行省略行数（1-3）。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          style={{ 'max-width': '320px' }}
          html={`
            <ew-text truncated style="width: 280px;">
              Water UI 是一套基于原生 Web Components 构建的现代化 UI 组件库，支持跨框架使用。
            </ew-text>
            <ew-text line-clamp="2" style="width: 280px;">
              Water UI 是一套基于原生 Web Components 构建的现代化 UI 组件库，支持跨框架使用。
              组件样式封装在 Shadow DOM 中，不会污染全局样式，并且可以通过 CSS 变量轻松定制主题。
            </ew-text>
          `}
        />
      ),
      code: `<ew-text truncated style="width: 280px;">很长的单行文本内容……</ew-text>
<ew-text line-clamp="2" style="width: 280px;">很长的多行文本内容……</ew-text>`
    }
  ],
  props: [
    {
      name: 'type',
      type: "'primary' | 'success' | 'warning' | 'danger' | 'info'",
      desc: { zh: '文本主题色' }
    },
    { name: 'size', type: "'large' | 'default' | 'small'", default: "'default'", desc: { zh: '文本尺寸' } },
    { name: 'truncated', type: 'boolean', default: 'false', desc: { zh: '是否单行截断省略' } },
    { name: 'line-clamp', type: '1 | 2 | 3', desc: { zh: '多行文本截断行数' } },
    { name: 'align', type: "'left' | 'center' | 'right'", desc: { zh: '文本对齐方式' } },
    { name: 'weight', type: "'bold' | 'normal' | 'light'", desc: { zh: '文本字重' } },
    { name: 'style', type: "'italic' | 'underline' | 'line-through'", desc: { zh: '文本装饰样式' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'clickable', type: 'boolean', default: 'false', desc: { zh: '是否显示可点击样式' } },
    { name: 'responsive', type: 'boolean', default: 'false', desc: { zh: '是否开启响应式字号' } },
    { name: 'tag', type: 'string', default: "'span'", desc: { zh: '渲染的 HTML 标签名' } }
  ],
  events: [
    { name: 'click', desc: { zh: '点击时触发，detail 为原始 MouseEvent' } },
    { name: 'mouseenter', desc: { zh: '鼠标移入时触发，detail 为原始 MouseEvent' } },
    { name: 'mouseleave', desc: { zh: '鼠标移出时触发，detail 为原始 MouseEvent' } }
  ],
  methods: [
    { name: 'setType(type)', desc: { zh: '设置文本主题色' } },
    { name: 'setSize(size)', desc: { zh: '设置文本尺寸' } },
    { name: 'setTruncated(truncated)', desc: { zh: '设置是否单行截断' } },
    { name: 'setLineClamp(lineClamp)', desc: { zh: '设置多行截断行数' } },
    { name: 'setAlign(align)', desc: { zh: '设置对齐方式' } },
    { name: 'setWeight(weight)', desc: { zh: '设置字重' } },
    { name: 'setStyle(style)', desc: { zh: '设置装饰样式' } },
    { name: 'setDisabled(disabled)', desc: { zh: '设置禁用状态' } },
    { name: 'setClickable(clickable)', desc: { zh: '设置可点击样式' } },
    { name: 'setResponsive(responsive)', desc: { zh: '设置响应式字号' } }
  ],
  slots: [{ name: 'default', desc: { zh: '文本内容' } }]
}

export default defineEntries([buttonEntry, iconEntry, linkEntry, textEntry])

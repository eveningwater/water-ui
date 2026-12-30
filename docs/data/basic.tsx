import { Icons } from '@water-ui/icons'
import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

const starIconSvg = `<svg viewBox='0 0 24 24' fill='currentColor'><path d='M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z'/></svg>`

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
            <ew-button type="primary" icon="${starIconSvg}">收藏</ew-button>
            <ew-button type="primary" plain icon="${starIconSvg}">收藏</ew-button>
            <ew-button type="success" circle icon="${starIconSvg}"></ew-button>
          `}
        />
      ),
      code: `<ew-button type="primary" icon="${starIconSvg}">收藏</ew-button>
<ew-button type="primary" plain icon="${starIconSvg}">收藏</ew-button>
<ew-button type="success" circle icon="${starIconSvg}"></ew-button>`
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

// 内置图标总览：直接遍历图标库的 Icons 映射，新增图标后会自动出现在文档里
const builtInIconsHtml = Object.entries(Icons)
  .map(
    ([name, icon]) => `<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 4px; border-radius: 8px; background: var(--ew-fill-color-light, #f8fafc);">
              <ew-icon size="22" color="var(--ew-text-color-regular, #334155)">${icon({ size: '22px' })}</ew-icon>
              <span style="font-size: 12px; line-height: 1.2; color: var(--ew-text-color-secondary, #64748b);">${name}</span>
            </div>`
  )
  .join('\n            ')

const iconEntry: WaterDocEntry = {
  id: 'icon',
  group: 'basic',
  name: { zh: 'Icon 图标' },
  desc: {
    zh: '图标容器组件，通过默认插槽放入 SVG 图标，支持预设/自定义尺寸与语义色/自定义颜色。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '将 SVG 放入 ew-icon 默认插槽即可；通过 size 设置 small / large 预设尺寸，通过 color 设置语义色。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-icon size="small">${starIconSvg}</ew-icon>
            <ew-icon>${starIconSvg}</ew-icon>
            <ew-icon size="large">${starIconSvg}</ew-icon>
            <ew-icon color="primary">${starIconSvg}</ew-icon>
            <ew-icon color="success">${starIconSvg}</ew-icon>
            <ew-icon color="warning">${starIconSvg}</ew-icon>
            <ew-icon color="danger">${starIconSvg}</ew-icon>
            <ew-icon color="info">${starIconSvg}</ew-icon>
          `}
        />
      ),
      code: `<ew-icon size="small">${starIconSvg}</ew-icon>
<ew-icon>${starIconSvg}</ew-icon>
<ew-icon size="large">${starIconSvg}</ew-icon>
<ew-icon color="primary">${starIconSvg}</ew-icon>
<ew-icon color="success">${starIconSvg}</ew-icon>
<ew-icon color="warning">${starIconSvg}</ew-icon>
<ew-icon color="danger">${starIconSvg}</ew-icon>
<ew-icon color="info">${starIconSvg}</ew-icon>`
    },
    {
      title: { zh: '自定义尺寸与颜色' },
      desc: { zh: 'size 支持数字（按 px 处理）或 CSS 长度值，color 支持任意 CSS 颜色值，也可以直接通过样式设置。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-icon size="20">${starIconSvg}</ew-icon>
            <ew-icon size="28px">${starIconSvg}</ew-icon>
            <ew-icon size="2rem">${starIconSvg}</ew-icon>
            <ew-icon size="28" color="#0ea5e9">${starIconSvg}</ew-icon>
            <ew-icon size="28" color="#ef4444">${starIconSvg}</ew-icon>
            <ew-icon size="28" color="crimson">${starIconSvg}</ew-icon>
            <ew-icon style="font-size: 32px; color: #10b981;">${starIconSvg}</ew-icon>
          `}
        />
      ),
      code: `<ew-icon size="20">${starIconSvg}</ew-icon>
<ew-icon size="28px">${starIconSvg}</ew-icon>
<ew-icon size="2rem">${starIconSvg}</ew-icon>
<ew-icon size="28" color="#0ea5e9">${starIconSvg}</ew-icon>
<ew-icon size="28" color="crimson">${starIconSvg}</ew-icon>
<ew-icon style="font-size: 32px; color: #10b981;">${starIconSvg}</ew-icon>`
    },
    {
      title: { zh: '内置图标' },
      desc: { zh: '@water-ui/icons 提供常用图标，每个图标都是返回 SVG 字符串的函数，可以直接放进 ew-icon，也可以传给按钮的 icon 属性。' },
      demo: () => (
        <WaterDemo
          html={`
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; width: 100%;">
            ${builtInIconsHtml}
            </div>
          `}
        />
      ),
      code: `import { ChevronRightIcon, SearchIcon, DeleteIcon } from '@water-ui/icons'

// 图标函数返回 SVG 字符串，可直接放进 ew-icon
icon.innerHTML = SearchIcon({ size: '16px' })`
    }
  ],
  props: [
    {
      name: 'size',
      type: "'small' | 'large' | string | number",
      desc: { zh: '图标尺寸预设，也支持自定义尺寸（数字按 px 处理，或传入 28px / 2rem 等 CSS 长度）' }
    },
    {
      name: 'color',
      type: "'primary' | 'success' | 'warning' | 'danger' | 'info' | string",
      desc: { zh: '图标语义色，也支持任意 CSS 颜色值' }
    }
  ],
  slots: [{ name: 'default', desc: { zh: 'SVG 图标内容' } }]
}

const linkEntry: WaterDocEntry = {
  id: 'link',
  group: 'basic',
  name: { zh: 'Link 链接' },
  desc: {
    zh: '文字超链接组件，支持多种主题色、下划线、禁用状态、图标插槽、原生跳转与 focus / blur 方法。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 type 设置链接颜色；未设置 href 时渲染为 span，仅作为可点击文本使用。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-link>默认链接</ew-link>
            <ew-link type="primary">主要链接</ew-link>
            <ew-link type="success">成功链接</ew-link>
            <ew-link type="warning">警告链接</ew-link>
            <ew-link type="danger">危险链接</ew-link>
            <ew-link type="info">信息链接</ew-link>
          `}
        />
      ),
      code: `<ew-link>默认链接</ew-link>
<ew-link type="primary">主要链接</ew-link>
<ew-link type="success">成功链接</ew-link>
<ew-link type="warning">警告链接</ew-link>
<ew-link type="danger">危险链接</ew-link>
<ew-link type="info">信息链接</ew-link>`
    },
    {
      title: { zh: '下划线' },
      desc: { zh: '设置 underline 显示下划线，悬停时下划线会消失。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-link type="primary" underline>下划线链接</ew-link>
            <ew-link type="success" underline>成功链接</ew-link>
            <ew-link type="danger" underline>危险链接</ew-link>
          `}
        />
      ),
      code: `<ew-link type="primary" underline>下划线链接</ew-link>
<ew-link type="success" underline>成功链接</ew-link>
<ew-link type="danger" underline>危险链接</ew-link>`
    },
    {
      title: { zh: '跳转与 target' },
      desc: {
        zh: '设置 href 后渲染为 a 标签；target 为 _blank 时自动添加 rel="noopener noreferrer"；http 地址或 _blank 会显示外链图标。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-link href="https://github.com/eveningwater/water-ui" type="primary">当前窗口跳转</ew-link>
            <ew-link href="https://github.com/eveningwater/water-ui" target="_blank" type="primary">新窗口跳转</ew-link>
            <ew-link href="/guide/" type="success">站内链接</ew-link>
          `}
        />
      ),
      code: `<ew-link href="https://github.com/eveningwater/water-ui" type="primary">当前窗口跳转</ew-link>
<ew-link href="https://github.com/eveningwater/water-ui" target="_blank" type="primary">新窗口跳转</ew-link>
<ew-link href="/guide/" type="success">站内链接</ew-link>`
    },
    {
      title: { zh: '禁用状态' },
      desc: { zh: '设置 disabled 后禁用点击、键盘与鼠标事件，并设置 aria-disabled。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-link disabled>默认禁用</ew-link>
            <ew-link type="primary" disabled>主要禁用</ew-link>
            <ew-link href="https://github.com/eveningwater/water-ui" type="success" disabled>带地址禁用</ew-link>
          `}
        />
      ),
      code: `<ew-link disabled>默认禁用</ew-link>
<ew-link type="primary" disabled>主要禁用</ew-link>
<ew-link href="https://github.com/eveningwater/water-ui" type="success" disabled>带地址禁用</ew-link>`
    },
    {
      title: { zh: '图标插槽' },
      desc: { zh: '默认插槽中可放入 ew-icon 等内容，插槽元素会自动对齐。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-link type="primary">
              <ew-icon>${starIconSvg}</ew-icon>
              收藏
            </ew-link>
            <ew-link type="success">
              已完成
              <ew-icon><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></ew-icon>
            </ew-link>
          `}
        />
      ),
      code: `<ew-link type="primary">
  <ew-icon>${starIconSvg}</ew-icon>
  收藏
</ew-link>
<ew-link type="success">
  已完成
  <ew-icon><svg viewBox="0 0 24 24"><path d="..."/></svg></ew-icon>
</ew-link>`
    },
    {
      title: { zh: '事件与方法' },
      desc: {
        zh: '点击、移入、移出会触发对应事件；可通过 focus() / blur() 方法控制焦点，并支持 Enter / 空格键触发点击。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
              <ew-link id="demo-link-events" type="primary">交互链接</ew-link>
              <ew-button id="demo-link-focus" type="primary" plain>focus()</ew-button>
              <ew-button id="demo-link-blur">blur()</ew-button>
            </div>
            <span class="water-demo__label" id="demo-link-log">事件：无</span>
          `}
          setup={(root) => {
            const link = root.querySelector('#demo-link-events')!
            const focusButton = root.querySelector('#demo-link-focus')!
            const blurButton = root.querySelector('#demo-link-blur')!
            const log = root.querySelector('#demo-link-log')!
            const onClick = () => (log.textContent = '事件：click')
            const onEnter = () => (log.textContent = '事件：mouseenter')
            const onLeave = () => (log.textContent = '事件：mouseleave')
            const focusLink = () => {
              ;(link as HTMLElement & { focus: () => void }).focus()
              window.setTimeout(() => {
                log.textContent =
                  document.activeElement === link
                    ? '方法：focus() 已聚焦'
                    : '方法：focus() 未聚焦'
              }, 0)
            }
            const blurLink = () => {
              ;(link as HTMLElement & { blur: () => void }).blur()
              window.setTimeout(() => {
                log.textContent =
                  document.activeElement === link
                    ? '方法：blur() 未生效'
                    : '方法：blur() 已失焦'
              }, 0)
            }
            link.addEventListener('click', onClick)
            link.addEventListener('mouseenter', onEnter)
            link.addEventListener('mouseleave', onLeave)
            focusButton.addEventListener('click', focusLink)
            blurButton.addEventListener('click', blurLink)
            return () => {
              link.removeEventListener('click', onClick)
              link.removeEventListener('mouseenter', onEnter)
              link.removeEventListener('mouseleave', onLeave)
              focusButton.removeEventListener('click', focusLink)
              blurButton.removeEventListener('click', blurLink)
            }
          }}
        />
      ),
      code: `<ew-link id="link" type="primary">交互链接</ew-link>

<script>
  const link = document.querySelector('#link')
  link.addEventListener('click', (event) => console.log('click', event.detail))
  link.addEventListener('mouseenter', () => console.log('mouseenter'))
  link.addEventListener('mouseleave', () => console.log('mouseleave'))

  link.focus()
  link.blur()
</script>`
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
    { name: 'href', type: 'string', desc: { zh: '跳转地址，设置后渲染为 a 标签' } },
    { name: 'target', type: 'string', default: "'_self'", desc: { zh: '跳转目标，同 a 标签 target；_blank 时自动添加 rel' } }
  ],
  events: [
    { name: 'click', desc: { zh: '点击或按下 Enter / 空格时触发，detail 为原始事件' } },
    { name: 'mouseenter', desc: { zh: '鼠标移入时触发，禁用时不触发' } },
    { name: 'mouseleave', desc: { zh: '鼠标移出时触发，禁用时不触发' } }
  ],
  methods: [
    { name: 'focus()', desc: { zh: '使链接获得焦点，禁用时无效' } },
    { name: 'blur()', desc: { zh: '使链接失去焦点' } }
  ],
  slots: [{ name: 'default', desc: { zh: '链接文本或图标内容' } }]
}

const textEntry: WaterDocEntry = {
  id: 'text',
  group: 'basic',
  name: { zh: 'Text 文本' },
  desc: {
    zh: '文本组件，支持主题色、尺寸、截断、对齐、字重、装饰样式、可点击事件与实例方法。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 type 设置主题色，size 设置尺寸，weight 设置字重，style 设置装饰样式。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-text type="primary">主要文本</ew-text>
              <ew-text type="success">成功文本</ew-text>
              <ew-text type="warning">警告文本</ew-text>
              <ew-text type="danger">危险文本</ew-text>
              <ew-text type="info">信息文本</ew-text>
            </div>
            <div class="water-demo-row">
              <ew-text size="large">大号文本</ew-text>
              <ew-text>默认文本</ew-text>
              <ew-text size="small">小号文本</ew-text>
            </div>
            <div class="water-demo-row">
              <ew-text weight="bold">加粗文本</ew-text>
              <ew-text weight="normal">常规文本</ew-text>
              <ew-text weight="light">细体文本</ew-text>
              <ew-text style="italic">斜体文本</ew-text>
              <ew-text style="underline">下划线文本</ew-text>
              <ew-text style="line-through">删除线文本</ew-text>
            </div>
            <div class="water-demo-row">
              <ew-text disabled>禁用文本</ew-text>
              <ew-text clickable>可点击文本</ew-text>
              <ew-text responsive>响应式文本</ew-text>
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
<ew-text weight="light">细体文本</ew-text>
<ew-text style="italic">斜体文本</ew-text>
<ew-text style="underline">下划线文本</ew-text>
<ew-text style="line-through">删除线文本</ew-text>

<ew-text disabled>禁用文本</ew-text>
<ew-text clickable>可点击文本</ew-text>
<ew-text responsive>响应式文本</ew-text>`
    },
    {
      title: { zh: '文本截断' },
      desc: {
        zh: 'truncated 单行省略，line-clamp 控制多行省略行数（1-3）。注意 style 属性仅在取值为 italic / underline / line-through 时作为装饰处理，其余情况仍是原生内联样式。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-text truncated style="width: 280px;">
              Water UI 是一套基于原生 Web Components 构建的现代化 UI 组件库，支持跨框架使用。
            </ew-text>
            <ew-text line-clamp="1" style="width: 280px;">
              Water UI 是一套基于原生 Web Components 构建的现代化 UI 组件库，支持跨框架使用。
              组件样式封装在 Shadow DOM 中，不会污染全局样式。
            </ew-text>
            <ew-text line-clamp="2" style="width: 280px;">
              Water UI 是一套基于原生 Web Components 构建的现代化 UI 组件库，支持跨框架使用。
              组件样式封装在 Shadow DOM 中，不会污染全局样式，并且可以通过 CSS 变量轻松定制主题。
            </ew-text>
            <ew-text line-clamp="3" style="width: 280px;">
              Water UI 是一套基于原生 Web Components 构建的现代化 UI 组件库，支持跨框架使用。
              组件样式封装在 Shadow DOM 中，不会污染全局样式，并且可以通过 CSS 变量轻松定制主题。
              内置亮色与暗色两套主题，支持按需引入与按需定制。
            </ew-text>
          `}
        />
      ),
      code: `<ew-text truncated style="width: 280px;">很长的单行文本内容……</ew-text>
<ew-text line-clamp="1" style="width: 280px;">很长的文本内容……</ew-text>
<ew-text line-clamp="2" style="width: 280px;">很长的多行文本内容……</ew-text>
<ew-text line-clamp="3" style="width: 280px;">很长的多行文本内容……</ew-text>`
    },
    {
      title: { zh: '对齐与自定义标签' },
      desc: { zh: 'align 设置对齐方式，tag 自定义渲染的 HTML 标签。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div style="width: 320px; border: 1px solid var(--ew-border-color, #e2e8f0); border-radius: 6px;">
              <ew-text align="left" tag="div" style="display: block; padding: 4px 8px;">左对齐文本</ew-text>
              <ew-text align="center" tag="div" style="display: block; padding: 4px 8px;">居中对齐文本</ew-text>
              <ew-text align="right" tag="div" style="display: block; padding: 4px 8px;">右对齐文本</ew-text>
            </div>
            <div class="water-demo-row">
              <ew-text tag="span">span 标签</ew-text>
              <ew-text tag="p">p 标签</ew-text>
              <ew-text tag="strong">strong 标签</ew-text>
              <ew-text tag="label">label 标签</ew-text>
            </div>
          `}
        />
      ),
      code: `<ew-text align="left" tag="div">左对齐文本</ew-text>
<ew-text align="center" tag="div">居中对齐文本</ew-text>
<ew-text align="right" tag="div">右对齐文本</ew-text>

<ew-text tag="p">p 标签</ew-text>
<ew-text tag="strong">strong 标签</ew-text>`
    },
    {
      title: { zh: '事件与方法' },
      desc: {
        zh: '设置 clickable 后支持 click / mouseenter / mouseleave 事件与 Enter / 空格键触发；也可通过 setType、setSize 等实例方法动态更新样式。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-text id="demo-text-events" type="primary" clickable>点击或悬停试试</ew-text>
              <ew-text id="demo-text-clickable-disabled" clickable disabled>禁用可点击文本</ew-text>
              <span class="water-demo__label" id="demo-text-event-log">事件：无</span>
            </div>
            <div class="water-demo-row">
              <ew-text id="demo-text-methods" type="primary" size="default">方法演示文本</ew-text>
              <ew-button id="demo-text-set-type" type="primary" plain size="small">setType('danger')</ew-button>
              <ew-button id="demo-text-set-size" type="primary" plain size="small">setSize('large')</ew-button>
              <ew-button id="demo-text-set-weight" type="primary" plain size="small">setWeight('bold')</ew-button>
              <ew-button id="demo-text-set-style" type="primary" plain size="small">setStyle('underline')</ew-button>
              <ew-button id="demo-text-set-clickable" type="primary" plain size="small">setClickable(true)</ew-button>
              <ew-button id="demo-text-reset" size="small">重置</ew-button>
            </div>
          `}
          setup={(root) => {
            const eventsText = root.querySelector('#demo-text-events')!
            const disabledText = root.querySelector('#demo-text-clickable-disabled')!
            const log = root.querySelector('#demo-text-event-log')!
            const methodsText = root.querySelector('#demo-text-methods') as HTMLElement & Record<string, (value: unknown) => void>
            const bind = (id: string, handler: () => void) => {
              const element = root.querySelector(`#${id}`)!
              element.addEventListener('click', handler)
              return () => element.removeEventListener('click', handler)
            }
            const onClick = () => (log.textContent = '事件：click')
            const onEnter = () => (log.textContent = '事件：mouseenter')
            const onLeave = () => (log.textContent = '事件：mouseleave')
            const onDisabledClick = () => (log.textContent = '事件：禁用文本被点击')

            eventsText.addEventListener('click', onClick)
            eventsText.addEventListener('mouseenter', onEnter)
            eventsText.addEventListener('mouseleave', onLeave)
            disabledText.addEventListener('click', onDisabledClick)

            const cleanups = [
              bind('demo-text-set-type', () => methodsText.setType('danger')),
              bind('demo-text-set-size', () => methodsText.setSize('large')),
              bind('demo-text-set-weight', () => methodsText.setWeight('bold')),
              bind('demo-text-set-style', () => methodsText.setStyle('underline')),
              bind('demo-text-set-clickable', () => methodsText.setClickable(true)),
              bind('demo-text-reset', () => {
                methodsText.setType('primary')
                methodsText.setSize('default')
                methodsText.setWeight('normal')
                methodsText.setStyle(undefined)
                methodsText.setClickable(false)
                methodsText.setDisabled(false)
                methodsText.setTruncated(false)
                methodsText.setLineClamp(undefined)
                methodsText.setAlign(undefined)
                methodsText.setResponsive(false)
              })
            ]

            return () => {
              eventsText.removeEventListener('click', onClick)
              eventsText.removeEventListener('mouseenter', onEnter)
              eventsText.removeEventListener('mouseleave', onLeave)
              disabledText.removeEventListener('click', onDisabledClick)
              cleanups.forEach((dispose) => dispose())
            }
          }}
        />
      ),
      code: `<ew-text id="text" type="primary" clickable>点击试试</ew-text>

<script>
  const text = document.querySelector('#text')
  text.addEventListener('click', (event) => console.log('click', event.detail))

  text.setType('danger')
  text.setSize('large')
  text.setWeight('bold')
  text.setStyle('underline')
  text.setClickable(true)
</script>`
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
    {
      name: 'style',
      type: "'italic' | 'underline' | 'line-through'",
      desc: { zh: '文本装饰样式；仅在取值为这三个装饰值时生效，其余取值仍作为原生内联样式' }
    },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'clickable', type: 'boolean', default: 'false', desc: { zh: '是否可点击，开启后可聚焦并触发事件' } },
    { name: 'responsive', type: 'boolean', default: 'false', desc: { zh: '是否开启响应式字号' } },
    { name: 'tag', type: 'string', default: "'span'", desc: { zh: '渲染的 HTML 标签名' } }
  ],
  events: [
    { name: 'click', desc: { zh: 'clickable 时点击或按下 Enter / 空格触发，detail 为原始事件；禁用时不触发' } },
    { name: 'mouseenter', desc: { zh: 'clickable 且未禁用时鼠标移入触发' } },
    { name: 'mouseleave', desc: { zh: 'clickable 且未禁用时鼠标移出触发' } }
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
    { name: 'setClickable(clickable)', desc: { zh: '设置可点击状态' } },
    { name: 'setResponsive(responsive)', desc: { zh: '设置响应式字号' } }
  ],
  slots: [{ name: 'default', desc: { zh: '文本内容' } }]
}

export default defineEntries([buttonEntry, iconEntry, linkEntry, textEntry])

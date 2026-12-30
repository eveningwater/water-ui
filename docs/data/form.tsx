import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

const inputEntry: WaterDocEntry = {
  id: 'input',
  group: 'form',
  name: { zh: 'Input 输入框' },
  desc: {
    zh: '通过鼠标或键盘输入内容的输入框组件，支持清除、密码显示切换、尺寸、长度限制、禁用与只读状态。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 placeholder 设置占位文本，clearable 开启一键清除。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-input
              id="demo-input-basic"
              placeholder="请输入内容"
              clearable
              style="width: 260px;"
            ></ew-input>
            <span class="water-demo__label" id="demo-input-log">输入值：空</span>
          `}
          setup={(root) => {
            const input = root.querySelector('#demo-input-basic')!
            const log = root.querySelector('#demo-input-log')!
            const handler = (event: Event) => {
              const value = (event as CustomEvent).detail
              log.textContent = `输入值：${value || '空'}`
            }
            input.addEventListener('input', handler)
            return () => input.removeEventListener('input', handler)
          }}
        />
      ),
      code: `<ew-input placeholder="请输入内容" clearable></ew-input>

<script>
  const input = document.querySelector('ew-input')
  input.addEventListener('input', (event) => {
    console.log('输入值：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '尺寸' },
      desc: { zh: '通过 size 设置 small / medium / large 三种尺寸。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-input placeholder="小尺寸" size="small" style="width: 200px;"></ew-input>
            <ew-input placeholder="默认尺寸" style="width: 200px;"></ew-input>
            <ew-input placeholder="大尺寸" size="large" style="width: 200px;"></ew-input>
          `}
        />
      ),
      code: `<ew-input placeholder="小尺寸" size="small"></ew-input>
<ew-input placeholder="默认尺寸"></ew-input>
<ew-input placeholder="大尺寸" size="large"></ew-input>`
    },
    {
      title: { zh: '输入类型' },
      desc: { zh: 'type 支持 text、password、email、number、tel、url 等原生输入类型。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-input type="email" placeholder="邮箱" clearable style="width: 220px;"></ew-input>
              <ew-input type="number" placeholder="数字" clearable style="width: 220px;"></ew-input>
            </div>
            <div class="water-demo-row">
              <ew-input type="tel" placeholder="电话" clearable style="width: 220px;"></ew-input>
              <ew-input type="url" placeholder="网址" clearable style="width: 220px;"></ew-input>
            </div>
          `}
        />
      ),
      code: `<ew-input type="email" placeholder="邮箱" clearable></ew-input>
<ew-input type="number" placeholder="数字" clearable></ew-input>
<ew-input type="tel" placeholder="电话" clearable></ew-input>
<ew-input type="url" placeholder="网址" clearable></ew-input>`
    },
    {
      title: { zh: '密码与显示切换' },
      desc: { zh: 'type="password" 搭配 show-password 可切换密码可见性，切换后保持焦点与光标位置。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-input
              type="password"
              placeholder="请输入密码"
              show-password
              clearable
              style="width: 240px;"
            ></ew-input>
            <ew-input
              type="password"
              placeholder="不可切换"
              value="123456"
              style="width: 240px;"
            ></ew-input>
          `}
        />
      ),
      code: `<ew-input type="password" placeholder="请输入密码" show-password clearable></ew-input>
<ew-input type="password" placeholder="不可切换" value="123456"></ew-input>`
    },
    {
      title: { zh: '禁用与只读' },
      desc: { zh: 'disabled 完全禁用，readonly 只读但仍可聚焦与复制。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-input placeholder="禁用状态" disabled value="不可编辑" clearable style="width: 220px;"></ew-input>
            <ew-input placeholder="只读状态" readonly value="只读内容" clearable style="width: 220px;"></ew-input>
          `}
        />
      ),
      code: `<ew-input placeholder="禁用状态" disabled value="不可编辑" clearable></ew-input>
<ew-input placeholder="只读状态" readonly value="只读内容" clearable></ew-input>`
    },
    {
      title: { zh: '长度限制与原生属性' },
      desc: {
        zh: 'maxlength / minlength 限制输入长度，name / autocomplete 透传到内部原生输入框。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-input
              id="demo-input-length"
              placeholder="最多输入 10 个字符"
              maxlength="10"
              minlength="3"
              clearable
              style="width: 260px;"
            ></ew-input>
            <ew-input
              placeholder="用户名"
              name="username"
              autocomplete="username"
              clearable
              style="width: 260px;"
            ></ew-input>
            <span class="water-demo__label" id="demo-input-length-log">已输入 0 / 10</span>
          `}
          setup={(root) => {
            const input = root.querySelector('#demo-input-length')!
            const log = root.querySelector('#demo-input-length-log')!
            const handler = (event: Event) => {
              const value = String((event as CustomEvent).detail ?? '')
              log.textContent = `已输入 ${value.length} / 10`
            }
            input.addEventListener('input', handler)
            return () => input.removeEventListener('input', handler)
          }}
        />
      ),
      code: `<ew-input placeholder="最多输入 10 个字符" maxlength="10" minlength="3" clearable></ew-input>
<ew-input placeholder="用户名" name="username" autocomplete="username" clearable></ew-input>`
    },
    {
      title: { zh: '事件' },
      desc: {
        zh: 'input 在输入时触发，change 在失焦或清除时触发，另支持 focus、blur、keydown。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-input
              id="demo-input-events"
              placeholder="输入、失焦或按键均可触发事件"
              clearable
              style="width: 280px;"
            ></ew-input>
            <span class="water-demo__label" id="demo-input-event-log">事件：无</span>
          `}
          setup={(root) => {
            const input = root.querySelector('#demo-input-events')!
            const log = root.querySelector('#demo-input-event-log')!
            const onInput = (event: Event) =>
              (log.textContent = `input：${(event as CustomEvent).detail || '空'}`)
            const onChange = (event: Event) =>
              (log.textContent = `change：${(event as CustomEvent).detail || '空'}`)
            const onFocus = () => (log.textContent = '事件：focus')
            const onBlur = () => (log.textContent = '事件：blur')
            const onKeydown = (event: Event) =>
              (log.textContent = `keydown：${(event as CustomEvent).detail?.key ?? ''}`)
            input.addEventListener('input', onInput)
            input.addEventListener('change', onChange)
            input.addEventListener('focus', onFocus)
            input.addEventListener('blur', onBlur)
            input.addEventListener('keydown', onKeydown)
            return () => {
              input.removeEventListener('input', onInput)
              input.removeEventListener('change', onChange)
              input.removeEventListener('focus', onFocus)
              input.removeEventListener('blur', onBlur)
              input.removeEventListener('keydown', onKeydown)
            }
          }}
        />
      ),
      code: `<ew-input id="input" placeholder="请输入内容" clearable></ew-input>

<script>
  const input = document.querySelector('#input')
  input.addEventListener('input', (event) => console.log('input', event.detail))
  input.addEventListener('change', (event) => console.log('change', event.detail))
  input.addEventListener('focus', () => console.log('focus'))
  input.addEventListener('blur', () => console.log('blur'))
  input.addEventListener('keydown', (event) => console.log('keydown', event.detail.key))
</script>`
    }
  ],
  props: [
    { name: 'type', type: "'text' | 'password' | 'email' | 'number' | 'tel' | 'url'", default: "'text'", desc: { zh: '输入框类型' } },
    { name: 'placeholder', type: 'string', default: "''", desc: { zh: '占位提示文本' } },
    { name: 'value', type: 'string', default: "''", desc: { zh: '输入框的值' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'readonly', type: 'boolean', default: 'false', desc: { zh: '是否只读' } },
    { name: 'clearable', type: 'boolean', default: 'false', desc: { zh: '是否显示清除按钮，禁用或只读时不显示' } },
    { name: 'show-password', type: 'boolean', default: 'false', desc: { zh: 'type="password" 时是否显示密码切换按钮' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '输入框尺寸' } },
    { name: 'maxlength', type: 'number', desc: { zh: '最大输入长度，透传到内部原生输入框' } },
    { name: 'minlength', type: 'number', desc: { zh: '最小输入长度，透传到内部原生输入框' } },
    { name: 'autocomplete', type: 'string', default: "'off'", desc: { zh: '自动完成属性，透传到内部原生输入框' } },
    { name: 'name', type: 'string', default: "''", desc: { zh: '原生输入框 name 属性，透传到内部输入框' } }
  ],
  events: [
    { name: 'input', detail: 'string', desc: { zh: '输入时触发，detail 为当前输入值' } },
    { name: 'change', detail: 'string', desc: { zh: '失焦或点击清除时触发，detail 为当前输入值' } },
    { name: 'focus', detail: 'FocusEvent', desc: { zh: '获得焦点时触发' } },
    { name: 'blur', detail: 'FocusEvent', desc: { zh: '失去焦点时触发' } },
    { name: 'keydown', detail: 'KeyboardEvent', desc: { zh: '按下键盘时触发' } }
  ]
}

const inputNumberEntry: WaterDocEntry = {
  id: 'input-number',
  group: 'form',
  name: { zh: 'InputNumber 数字输入框' },
  desc: {
    zh: '仅允许输入数字的输入框，支持步进、范围限制、精度与清空。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 min / max / step 控制取值范围与步长，输入完成后（失焦）或点击按钮时触发 change。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-input-number
                id="demo-number-basic"
                model-value="3"
                min="0"
                max="10"
                step="1"
              ></ew-input-number>
              <ew-input-number
                model-value="2.5"
                min="0"
                max="10"
                step="0.5"
                precision="1"
              ></ew-input-number>
              <ew-input-number model-value="5" disabled></ew-input-number>
              <ew-input-number model-value="6" readonly></ew-input-number>
            </div>
            <span class="water-demo__label" id="demo-number-log">当前值：3</span>
          `}
          setup={(root) => {
            const number = root.querySelector('#demo-number-basic')!
            const log = root.querySelector('#demo-number-log')!
            const handler = (event: Event) => {
              const value = (event as CustomEvent).detail
              log.textContent = `当前值：${value ?? '空'}`
            }
            number.addEventListener('change', handler)
            return () => number.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-input-number model-value="3" min="0" max="10" step="1"></ew-input-number>
<ew-input-number model-value="2.5" min="0" max="10" step="0.5" precision="1"></ew-input-number>
<ew-input-number model-value="5" disabled></ew-input-number>
<ew-input-number model-value="6" readonly></ew-input-number>

<script>
  const number = document.querySelector('ew-input-number')
  number.addEventListener('change', (event) => {
    console.log('当前值：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '尺寸' },
      desc: { zh: '通过 size 设置 small / medium / large 三种尺寸。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-input-number size="small" model-value="1" style="width: 150px;"></ew-input-number>
            <ew-input-number model-value="2" style="width: 150px;"></ew-input-number>
            <ew-input-number size="large" model-value="3" style="width: 150px;"></ew-input-number>
          `}
        />
      ),
      code: `<ew-input-number size="small" model-value="1"></ew-input-number>
<ew-input-number model-value="2"></ew-input-number>
<ew-input-number size="large" model-value="3"></ew-input-number>`
    },
    {
      title: { zh: '精度与严格步长' },
      desc: {
        zh: 'precision 控制小数位数，step-strictly 让数值只能是 step 的整数倍（以 min 或 0 为基准）。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-input-number model-value="1" step="0.1" precision="2" style="width: 160px;"></ew-input-number>
              <ew-input-number model-value="0" step="3" step-strictly min="0" max="30" style="width: 160px;"></ew-input-number>
              <ew-input-number model-value="2" step="5" step-strictly min="2" max="22" style="width: 160px;"></ew-input-number>
            </div>
            <span class="water-demo__label">第三个输入框以 min=2 为基准，取值始终为 2 + 5n</span>
          `}
        />
      ),
      code: `<ew-input-number model-value="1" step="0.1" precision="2"></ew-input-number>
<ew-input-number model-value="0" step="3" step-strictly min="0" max="30"></ew-input-number>
<ew-input-number model-value="2" step="5" step-strictly min="2" max="22"></ew-input-number>`
    },
    {
      title: { zh: '按钮位置与无按钮模式' },
      desc: {
        zh: 'controls-position 支持 right（右侧上下堆叠）与 both（左侧减少、右侧增加）；controls="false" 关闭按钮。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-input-number model-value="4" controls-position="both" style="width: 170px;"></ew-input-number>
            <ew-input-number model-value="4" style="width: 170px;"></ew-input-number>
            <ew-input-number model-value="4" controls="false" style="width: 170px;"></ew-input-number>
          `}
        />
      ),
      code: `<ew-input-number model-value="4" controls-position="both"></ew-input-number>
<ew-input-number model-value="4"></ew-input-number>
<ew-input-number model-value="4" controls="false"></ew-input-number>`
    },
    {
      title: { zh: '清除与原生属性' },
      desc: {
        zh: 'clearable 支持一键清空；name / form / required / label / placeholder / autofocus 会透传到内部原生输入框。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-input-number
                model-value="12"
                clearable
                placeholder="可清除"
                style="width: 170px;"
              ></ew-input-number>
              <ew-input-number
                name="amount"
                label="金额"
                required
                placeholder="必填金额"
                style="width: 170px;"
              ></ew-input-number>
              <ew-input-number
                model-value="8"
                clearable
                style="width: 170px;"
              ></ew-input-number>
            </div>
            <span class="water-demo__label" id="demo-number-clear-log">当前值：12</span>
          `}
          setup={(root) => {
            const numbers = root.querySelectorAll('ew-input-number')
            const target = numbers[2]!
            const log = root.querySelector('#demo-number-clear-log')!
            const handler = (event: Event) => {
              const value = (event as CustomEvent).detail
              log.textContent = `当前值：${value ?? '空'}`
            }
            target.addEventListener('change', handler)
            return () => target.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-input-number model-value="12" clearable placeholder="可清除"></ew-input-number>
<ew-input-number name="amount" label="金额" required placeholder="必填金额"></ew-input-number>`
    },
    {
      title: { zh: '事件' },
      desc: {
        zh: 'input 在输入防抖后触发，change 在失焦、点击增减按钮或清除时触发，另支持 focus、blur、keydown（上下方向键可步进）。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-input-number
              id="demo-number-events"
              model-value="5"
              debounce="300"
              style="width: 180px;"
            ></ew-input-number>
            <span class="water-demo__label" id="demo-number-event-log">事件：无</span>
          `}
          setup={(root) => {
            const number = root.querySelector('#demo-number-events')!
            const log = root.querySelector('#demo-number-event-log')!
            const onInput = (event: Event) =>
              (log.textContent = `input：${(event as CustomEvent).detail ?? '空'}`)
            const onChange = (event: Event) =>
              (log.textContent = `change：${(event as CustomEvent).detail ?? '空'}`)
            const onFocus = () => (log.textContent = '事件：focus')
            const onBlur = () => (log.textContent = '事件：blur')
            const onKeydown = (event: Event) =>
              (log.textContent = `keydown：${(event as CustomEvent).detail?.key ?? ''}`)
            number.addEventListener('input', onInput)
            number.addEventListener('change', onChange)
            number.addEventListener('focus', onFocus)
            number.addEventListener('blur', onBlur)
            number.addEventListener('keydown', onKeydown)
            return () => {
              number.removeEventListener('input', onInput)
              number.removeEventListener('change', onChange)
              number.removeEventListener('focus', onFocus)
              number.removeEventListener('blur', onBlur)
              number.removeEventListener('keydown', onKeydown)
            }
          }}
        />
      ),
      code: `<ew-input-number id="number" model-value="5" debounce="300"></ew-input-number>

<script>
  const number = document.querySelector('#number')
  number.addEventListener('input', (event) => console.log('input', event.detail))
  number.addEventListener('change', (event) => console.log('change', event.detail))
  number.addEventListener('focus', () => console.log('focus'))
  number.addEventListener('blur', () => console.log('blur'))
  number.addEventListener('keydown', (event) => console.log('keydown', event.detail.key))
</script>`
    },
    {
      title: { zh: '实例方法' },
      desc: { zh: '通过 setValue / getValue / focus / blur / select 方法控制数值与焦点。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-input-number id="demo-number-method" model-value="5" min="0" max="20" style="width: 180px;"></ew-input-number>
              <ew-button id="demo-number-set" type="primary" plain size="small">setValue(15)</ew-button>
              <ew-button id="demo-number-get" type="primary" plain size="small">getValue()</ew-button>
              <ew-button id="demo-number-focus" type="primary" plain size="small">focus()</ew-button>
              <ew-button id="demo-number-blur" type="primary" plain size="small">blur()</ew-button>
              <ew-button id="demo-number-select" type="primary" plain size="small">select()</ew-button>
            </div>
            <span class="water-demo__label" id="demo-number-method-log">方法：无</span>
          `}
          setup={(root) => {
            const number = root.querySelector('#demo-number-method') as HTMLElement & Record<string, (value?: unknown) => unknown>
            const log = root.querySelector('#demo-number-method-log')!
            const bind = (id: string, handler: () => void) => {
              const button = root.querySelector(`#${id}`)!
              button.addEventListener('click', handler)
              return () => button.removeEventListener('click', handler)
            }
            const cleanups = [
              bind('demo-number-set', () => {
                number.setValue(15)
                log.textContent = '方法：setValue(15)'
              }),
              bind('demo-number-get', () => {
                log.textContent = `方法：getValue() → ${number.getValue()}`
              }),
              bind('demo-number-focus', () => {
                number.focus()
                log.textContent = '方法：focus()'
              }),
              bind('demo-number-blur', () => {
                number.blur()
                log.textContent = '方法：blur()'
              }),
              bind('demo-number-select', () => {
                number.select()
                log.textContent = '方法：select()'
              })
            ]
            return () => cleanups.forEach((dispose) => dispose())
          }}
        />
      ),
      code: `<ew-input-number id="number" model-value="5" min="0" max="20"></ew-input-number>

<script>
  const number = document.querySelector('#number')
  number.setValue(15)
  console.log(number.getValue())
  number.focus()
  number.blur()
  number.select()
</script>`
    }
  ],
  props: [
    { name: 'model-value', type: 'number', desc: { zh: '当前数值' } },
    { name: 'min', type: 'number', default: '-Infinity', desc: { zh: '允许的最小值' } },
    { name: 'max', type: 'number', default: 'Infinity', desc: { zh: '允许的最大值' } },
    { name: 'step', type: 'number', default: '1', desc: { zh: '步进值，同时透传到原生输入框' } },
    { name: 'step-strictly', type: 'boolean', default: 'false', desc: { zh: '是否只能输入 step 的倍数（以 min 或 0 为基准）' } },
    { name: 'precision', type: 'number', desc: { zh: '数值精度（小数位数），失焦与设置值时按此格式化' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '输入框尺寸' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'controls', type: 'boolean', default: 'true', desc: { zh: '是否显示增减按钮，设置为 "false" 关闭' } },
    { name: 'controls-position', type: "'right' | 'both'", default: "'right'", desc: { zh: '增减按钮位置：右侧堆叠或左右分列' } },
    { name: 'name / label / form', type: 'string', desc: { zh: '透传到内部原生输入框的表单相关属性，label 作为 aria-label' } },
    { name: 'placeholder', type: 'string', desc: { zh: '占位提示文本' } },
    { name: 'readonly', type: 'boolean', default: 'false', desc: { zh: '是否只读，只读时增减与清除均不可用' } },
    { name: 'clearable', type: 'boolean', default: 'false', desc: { zh: '是否显示清除按钮' } },
    { name: 'autofocus', type: 'boolean', default: 'false', desc: { zh: '是否在渲染后自动聚焦' } },
    { name: 'required', type: 'boolean', default: 'false', desc: { zh: '是否必填，透传到原生输入框' } },
    { name: 'validate-event', type: 'boolean', default: 'true', desc: { zh: '是否触发表单校验事件' } },
    { name: 'debounce', type: 'number', default: '300', desc: { zh: '输入阶段 input 事件的防抖时间（毫秒）' } }
  ],
  events: [
    { name: 'input', detail: 'number | null', desc: { zh: '输入阶段按 debounce 防抖后触发，detail 为当前数值' } },
    { name: 'change', detail: 'number | null', desc: { zh: '失焦提交、点击增减按钮或清除时触发，detail 为当前数值' } },
    { name: 'focus', detail: 'FocusEvent', desc: { zh: '获得焦点时触发' } },
    { name: 'blur', detail: 'FocusEvent', desc: { zh: '失去焦点时触发' } },
    { name: 'keydown', detail: 'KeyboardEvent', desc: { zh: '按下键盘时触发' } }
  ],
  methods: [
    { name: 'setValue(value)', desc: { zh: '设置当前数值' } },
    { name: 'getValue()', desc: { zh: '获取当前数值' } },
    { name: 'focus()', desc: { zh: '使输入框获得焦点' } },
    { name: 'blur()', desc: { zh: '使输入框失去焦点' } },
    { name: 'select()', desc: { zh: '选中输入框内容' } }
  ]
}

const checkboxEntry: WaterDocEntry = {
  id: 'checkbox',
  group: 'form',
  name: { zh: 'Checkbox 复选框' },
  desc: {
    zh: '在一组备选项中进行多选，包含 ew-checkbox、ew-checkbox-group 与 ew-checkbox-button。'
  },
  demos: [
    {
      title: { zh: '单个复选框' },
      desc: { zh: '通过 label 设置文本，支持半选（indeterminate）与禁用状态。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-checkbox
              id="demo-checkbox-single"
              label="我已阅读并同意用户协议"
            ></ew-checkbox>
            <ew-checkbox label="半选状态" indeterminate></ew-checkbox>
            <ew-checkbox label="禁用状态" disabled></ew-checkbox>
            <span class="water-demo__label" id="demo-checkbox-single-log">未选中</span>
          `}
          setup={(root) => {
            const checkbox = root.querySelector('#demo-checkbox-single')!
            const log = root.querySelector('#demo-checkbox-single-log')!
            const handler = (event: Event) => {
              log.textContent = (event as CustomEvent).detail ? '已选中' : '未选中'
            }
            checkbox.addEventListener('change', handler)
            return () => checkbox.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-checkbox label="我已阅读并同意用户协议"></ew-checkbox>
<ew-checkbox label="半选状态" indeterminate></ew-checkbox>
<ew-checkbox label="禁用状态" disabled></ew-checkbox>`
    },
    {
      title: { zh: '复选框组' },
      desc: { zh: '使用 ew-checkbox-group 管理多个复选框，model-value 为 JSON 数组。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-checkbox-group
              id="demo-checkbox-group"
              model-value='["apple"]'
            >
              <ew-checkbox label="苹果" value="apple"></ew-checkbox>
              <ew-checkbox label="香蕉" value="banana"></ew-checkbox>
              <ew-checkbox label="橙子" value="orange"></ew-checkbox>
              <ew-checkbox label="葡萄" value="grape"></ew-checkbox>
            </ew-checkbox-group>
            <span class="water-demo__label" id="demo-checkbox-group-log">已选择：apple</span>
          `}
          setup={(root) => {
            const group = root.querySelector('#demo-checkbox-group')!
            const log = root.querySelector('#demo-checkbox-group-log')!
            const handler = (event: Event) => {
              const detail = (event as CustomEvent).detail
              if (Array.isArray(detail)) {
                log.textContent = `已选择：${detail.length ? detail.join('、') : '无'}`
              }
            }
            group.addEventListener('change', handler)
            return () => group.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-checkbox-group model-value='["apple"]'>
  <ew-checkbox label="苹果" value="apple"></ew-checkbox>
  <ew-checkbox label="香蕉" value="banana"></ew-checkbox>
  <ew-checkbox label="橙子" value="orange"></ew-checkbox>
</ew-checkbox-group>

<script>
  const group = document.querySelector('ew-checkbox-group')
  group.addEventListener('change', (event) => {
    console.log('已选择：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '按钮样式与纵向排列' },
      desc: { zh: '在分组上设置 button 使用按钮样式，设置 vertical 纵向排列。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-checkbox-group button>
              <ew-checkbox label="北京" value="beijing"></ew-checkbox>
              <ew-checkbox label="上海" value="shanghai"></ew-checkbox>
              <ew-checkbox label="广州" value="guangzhou"></ew-checkbox>
            </ew-checkbox-group>
            <ew-checkbox-group vertical>
              <ew-checkbox label="选项一" value="1"></ew-checkbox>
              <ew-checkbox label="选项二" value="2"></ew-checkbox>
            </ew-checkbox-group>
          `}
        />
      ),
      code: `<ew-checkbox-group button>
  <ew-checkbox label="北京" value="beijing"></ew-checkbox>
  <ew-checkbox label="上海" value="shanghai"></ew-checkbox>
</ew-checkbox-group>

<ew-checkbox-group vertical>
  <ew-checkbox label="选项一" value="1"></ew-checkbox>
  <ew-checkbox label="选项二" value="2"></ew-checkbox>
</ew-checkbox-group>`
    },
    {
      title: { zh: '全选与半选联动' },
      desc: {
        zh: '配合 setChecked / setIndeterminate / selectAll / clearSelection 实现全选、半选与清空。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-checkbox id="demo-checkbox-all" label="全选"></ew-checkbox>
              <ew-button id="demo-checkbox-clear" size="small" plain type="primary">clearSelection()</ew-button>
            </div>
            <ew-checkbox-group id="demo-checkbox-all-group">
              <ew-checkbox label="苹果" value="apple"></ew-checkbox>
              <ew-checkbox label="香蕉" value="banana"></ew-checkbox>
              <ew-checkbox label="橙子" value="orange"></ew-checkbox>
            </ew-checkbox-group>
            <span class="water-demo__label" id="demo-checkbox-all-log">已选择：无</span>
          `}
          setup={(root) => {
            const all = root.querySelector('#demo-checkbox-all') as HTMLElement & Record<string, (value?: unknown) => unknown>
            const group = root.querySelector('#demo-checkbox-all-group') as HTMLElement & Record<string, (value?: unknown) => unknown>
            const clear = root.querySelector('#demo-checkbox-clear')!
            const log = root.querySelector('#demo-checkbox-all-log')!

            const syncAll = () => {
              const values = group.getValue() as unknown[]
              const total = group.querySelectorAll('ew-checkbox').length
              all.setChecked(values.length === total && total > 0)
              all.setIndeterminate(values.length > 0 && values.length < total)
              log.textContent = `已选择：${values.length ? values.join('、') : '无'}`
            }

            const onAllChange = (event: Event) => {
              if ((event as CustomEvent).detail) {
                group.selectAll()
              } else {
                group.clearSelection()
              }
              syncAll()
            }
            const onGroupChange = () => syncAll()
            const onClear = () => {
              group.clearSelection()
              syncAll()
            }

            all.addEventListener('change', onAllChange)
            group.addEventListener('change', onGroupChange)
            clear.addEventListener('click', onClear)

            return () => {
              all.removeEventListener('change', onAllChange)
              group.removeEventListener('change', onGroupChange)
              clear.removeEventListener('click', onClear)
            }
          }}
        />
      ),
      code: `<ew-checkbox id="all" label="全选"></ew-checkbox>
<ew-checkbox-group id="group">
  <ew-checkbox label="苹果" value="apple"></ew-checkbox>
  <ew-checkbox label="香蕉" value="banana"></ew-checkbox>
</ew-checkbox-group>

<script>
  const all = document.querySelector('#all')
  const group = document.querySelector('#group')

  all.addEventListener('change', (event) => {
    event.detail ? group.selectAll() : group.clearSelection()
  })

  group.addEventListener('change', (event) => {
    const total = group.querySelectorAll('ew-checkbox').length
    all.setChecked(event.detail.length === total)
    all.setIndeterminate(event.detail.length > 0 && event.detail.length < total)
  })
</script>`
    },
    {
      title: { zh: '数量限制、禁用与尺寸' },
      desc: {
        zh: 'min / max 限制可勾选数量，disabled 禁用整个分组，size 统一组内尺寸，border 显示边框。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-checkbox-group id="demo-checkbox-limit" max="2" min="1">
              <ew-checkbox label="最多选 2 项" value="a"></ew-checkbox>
              <ew-checkbox label="至少选 1 项" value="b"></ew-checkbox>
              <ew-checkbox label="选项三" value="c"></ew-checkbox>
            </ew-checkbox-group>
            <ew-checkbox-group disabled border>
              <ew-checkbox label="禁用一" value="1"></ew-checkbox>
              <ew-checkbox label="禁用二" value="2"></ew-checkbox>
            </ew-checkbox-group>
            <ew-checkbox-group size="small" border>
              <ew-checkbox label="小尺寸" value="s"></ew-checkbox>
              <ew-checkbox label="带边框" value="b"></ew-checkbox>
            </ew-checkbox-group>
            <span class="water-demo__label" id="demo-checkbox-limit-log">已选择：无</span>
          `}
          setup={(root) => {
            const group = root.querySelector('#demo-checkbox-limit')!
            const log = root.querySelector('#demo-checkbox-limit-log')!
            const handler = (event: Event) => {
              const values = (event as CustomEvent).detail as unknown[]
              log.textContent = `已选择：${values.length ? values.join('、') : '无'}`
            }
            group.addEventListener('change', handler)
            return () => group.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-checkbox-group max="2" min="1">
  <ew-checkbox label="最多选 2 项" value="a"></ew-checkbox>
  <ew-checkbox label="至少选 1 项" value="b"></ew-checkbox>
  <ew-checkbox label="选项三" value="c"></ew-checkbox>
</ew-checkbox-group>

<ew-checkbox-group disabled border>……</ew-checkbox-group>
<ew-checkbox-group size="small" border>……</ew-checkbox-group>`
    },
    {
      title: { zh: '事件与方法' },
      desc: {
        zh: '单击复选框支持 change / input / focus / blur / click；可通过 setChecked、setIndeterminate、toggle、getChecked、getValue 控制与读取状态。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-checkbox id="demo-checkbox-method" label="可操作复选框" value="demo"></ew-checkbox>
              <ew-button id="demo-checkbox-set" type="primary" plain size="small">setChecked(true)</ew-button>
              <ew-button id="demo-checkbox-toggle" type="primary" plain size="small">toggle()</ew-button>
              <ew-button id="demo-checkbox-indeterminate" type="primary" plain size="small">setIndeterminate(true)</ew-button>
              <ew-button id="demo-checkbox-get" type="primary" plain size="small">getChecked() / getValue()</ew-button>
            </div>
            <span class="water-demo__label" id="demo-checkbox-method-log">事件：无</span>
          `}
          setup={(root) => {
            const checkbox = root.querySelector('#demo-checkbox-method') as HTMLElement & Record<string, (value?: unknown) => unknown>
            const log = root.querySelector('#demo-checkbox-method-log')!
            const onChange = (event: Event) =>
              (log.textContent = `change：${(event as CustomEvent).detail}`)
            const onFocus = () => (log.textContent = '事件：focus')
            const onBlur = () => (log.textContent = '事件：blur')
            const onClick = () => (log.textContent = '事件：click')

            checkbox.addEventListener('change', onChange)
            checkbox.addEventListener('focus', onFocus)
            checkbox.addEventListener('blur', onBlur)
            checkbox.addEventListener('click', onClick)

            const bind = (id: string, handler: () => void) => {
              const button = root.querySelector(`#${id}`)!
              button.addEventListener('click', handler)
              return () => button.removeEventListener('click', handler)
            }
            const cleanups = [
              bind('demo-checkbox-set', () => {
                checkbox.setChecked(true)
                log.textContent = '方法：setChecked(true)'
              }),
              bind('demo-checkbox-toggle', () => {
                checkbox.toggle()
                log.textContent = '方法：toggle()'
              }),
              bind('demo-checkbox-indeterminate', () => {
                checkbox.setIndeterminate(true)
                log.textContent = '方法：setIndeterminate(true)'
              }),
              bind('demo-checkbox-get', () => {
                log.textContent = `getChecked() → ${checkbox.getChecked()}，getValue() → ${checkbox.getValue()}`
              })
            ]

            return () => {
              checkbox.removeEventListener('change', onChange)
              checkbox.removeEventListener('focus', onFocus)
              checkbox.removeEventListener('blur', onBlur)
              checkbox.removeEventListener('click', onClick)
              cleanups.forEach((dispose) => dispose())
            }
          }}
        />
      ),
      code: `<ew-checkbox id="checkbox" label="可操作复选框" value="demo"></ew-checkbox>

<script>
  const checkbox = document.querySelector('#checkbox')
  checkbox.addEventListener('change', (event) => console.log('change', event.detail))

  checkbox.setChecked(true)
  checkbox.toggle()
  checkbox.setIndeterminate(true)
  console.log(checkbox.getChecked(), checkbox.getValue())
</script>`
    }
  ],
  props: [
    { name: 'label', type: 'string', desc: { zh: '复选框文本标签（ew-checkbox / ew-checkbox-button）' } },
    { name: 'value', type: 'string | number | boolean', desc: { zh: '复选框对应的值' } },
    { name: 'model-value', type: 'boolean', default: 'false', desc: { zh: '是否选中（单个复选框）' } },
    { name: 'indeterminate', type: 'boolean', default: 'false', desc: { zh: '是否处于半选状态' } },
    { name: 'checked / default-checked', type: 'boolean', default: 'false', desc: { zh: '初始选中状态' } },
    { name: 'true-label / false-label', type: 'string | number', desc: { zh: '未设置 value 时，选中 / 未选中对应的值' } },
    { name: 'border', type: 'boolean', default: 'false', desc: { zh: '是否显示边框' } },
    { name: 'button', type: 'boolean', default: 'false', desc: { zh: '是否渲染为按钮样式' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '尺寸' } },
    { name: 'name / id / controls', type: 'string', desc: { zh: '原生表单与无障碍相关属性' } },
    { name: '[group] model-value', type: '(string | number | boolean)[]', default: '[]', desc: { zh: '分组选中值，属性格式为 JSON 数组字符串' } },
    { name: '[group] min / max', type: 'number', desc: { zh: '可勾选的最小 / 最大数量' } },
    { name: '[group] vertical', type: 'boolean', default: 'false', desc: { zh: '是否纵向排列' } },
    { name: '[group] button', type: 'boolean', default: 'false', desc: { zh: '组内复选框是否使用按钮样式' } },
    { name: '[group] text-color / fill', type: 'string', desc: { zh: '按钮样式选中时的文字颜色与填充色' } },
    { name: '[group] disabled / border / size / name', type: '同单复选框', desc: { zh: '透传至组内复选框的配置' } }
  ],
  events: [
    { name: 'change', detail: 'boolean | (string | number | boolean)[]', desc: { zh: '选中状态变化时触发；单个复选框 detail 为布尔值，分组为选中值数组' } },
    { name: 'input', detail: 'boolean | (string | number | boolean)[]', desc: { zh: '选中状态变化时触发，detail 同 change' } },
    { name: 'focus', detail: 'FocusEvent', desc: { zh: '获得焦点时触发' } },
    { name: 'blur', detail: 'FocusEvent', desc: { zh: '失去焦点时触发' } },
    { name: 'click', detail: 'MouseEvent', desc: { zh: '点击时触发，禁用时不触发' } }
  ],
  methods: [
    { name: 'setChecked(checked)', desc: { zh: '设置选中状态（单复选框）' } },
    { name: 'setIndeterminate(indeterminate)', desc: { zh: '设置半选状态（单复选框）' } },
    { name: 'getChecked()', desc: { zh: '获取选中状态' } },
    { name: 'getValue()', desc: { zh: '获取复选框对应的值' } },
    { name: 'toggle()', desc: { zh: '切换选中状态（单复选框）' } },
    { name: '[group] setValue(value)', desc: { zh: '设置分组选中值' } },
    { name: '[group] getValue()', desc: { zh: '获取分组选中值' } },
    { name: '[group] clearSelection()', desc: { zh: '清空所有选中项' } },
    { name: '[group] selectAll()', desc: { zh: '全选所有选项' } },
    { name: '[group] addCheckbox(checkbox) / removeCheckbox(checkbox)', desc: { zh: '动态注册 / 注销子复选框' } }
  ]
}

const radioEntry: WaterDocEntry = {
  id: 'radio',
  group: 'form',
  name: { zh: 'Radio 单选框' },
  desc: {
    zh: '在一组备选项中单选其一，包含 ew-radio、ew-radio-group 与 ew-radio-button。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '使用 ew-radio-group 包裹多个 ew-radio，通过 value 区分选项。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-radio-group id="demo-radio-group" model-value="1">
              <ew-radio label="选项 A" value="1"></ew-radio>
              <ew-radio label="选项 B" value="2"></ew-radio>
              <ew-radio label="选项 C" value="3"></ew-radio>
              <ew-radio label="禁用选项" value="4" disabled></ew-radio>
            </ew-radio-group>
            <span class="water-demo__label" id="demo-radio-log">当前选中：1</span>
          `}
          setup={(root) => {
            const group = root.querySelector('#demo-radio-group')!
            const log = root.querySelector('#demo-radio-log')!
            const handler = (event: Event) => {
              log.textContent = `当前选中：${(event as CustomEvent).detail}`
            }
            group.addEventListener('change', handler)
            return () => group.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-radio-group model-value="1">
  <ew-radio label="选项 A" value="1"></ew-radio>
  <ew-radio label="选项 B" value="2"></ew-radio>
  <ew-radio label="选项 C" value="3"></ew-radio>
  <ew-radio label="禁用选项" value="4" disabled></ew-radio>
</ew-radio-group>

<script>
  const group = document.querySelector('ew-radio-group')
  group.addEventListener('change', (event) => {
    console.log('当前选中：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '按钮样式' },
      desc: { zh: '在分组中放入 ew-radio-button 即可使用按钮样式单选框。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-radio-group id="demo-radio-button-group" model-value="small">
              <ew-radio-button label="小" value="small"></ew-radio-button>
              <ew-radio-button label="中" value="medium"></ew-radio-button>
              <ew-radio-button label="大" value="large"></ew-radio-button>
            </ew-radio-group>
            <span class="water-demo__label" id="demo-radio-button-log">当前选中：small</span>
          `}
          setup={(root) => {
            const group = root.querySelector('#demo-radio-button-group')!
            const log = root.querySelector('#demo-radio-button-log')!
            const handler = (event: Event) => {
              log.textContent = `当前选中：${(event as CustomEvent).detail}`
            }
            group.addEventListener('change', handler)
            return () => group.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-radio-group model-value="small">
  <ew-radio-button label="小" value="small"></ew-radio-button>
  <ew-radio-button label="中" value="medium"></ew-radio-button>
  <ew-radio-button label="大" value="large"></ew-radio-button>
</ew-radio-group>`
    },
    {
      title: { zh: '独立单选框' },
      desc: {
        zh: '不放入分组时可单独使用，支持 checked / default-checked 初始选中、border 边框、size 尺寸与 disabled 禁用。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-radio label="未选中" name="standalone"></ew-radio>
              <ew-radio label="默认选中" name="standalone" checked></ew-radio>
              <ew-radio label="禁用" name="standalone" disabled></ew-radio>
              <ew-radio label="禁用选中" name="standalone" disabled checked></ew-radio>
            </div>
            <div class="water-demo-row">
              <ew-radio label="带边框" border></ew-radio>
              <ew-radio label="边框选中" border checked></ew-radio>
              <ew-radio label="小号" size="small"></ew-radio>
              <ew-radio label="大号" size="large" checked></ew-radio>
            </div>
          `}
        />
      ),
      code: `<ew-radio label="未选中" name="standalone"></ew-radio>
<ew-radio label="默认选中" name="standalone" checked></ew-radio>
<ew-radio label="禁用" name="standalone" disabled></ew-radio>

<ew-radio label="带边框" border></ew-radio>
<ew-radio label="小号" size="small"></ew-radio>
<ew-radio label="大号" size="large"></ew-radio>`
    },
    {
      title: { zh: '纵向排列与尺寸' },
      desc: { zh: '分组支持 vertical 纵向排列，size 与 name 会透传到组内单选框。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-radio-group vertical model-value="b" name="vertical-demo">
              <ew-radio label="选项 A" value="a"></ew-radio>
              <ew-radio label="选项 B" value="b"></ew-radio>
            </ew-radio-group>
            <div class="water-demo-row">
              <ew-radio-group size="small" model-value="1">
                <ew-radio label="小号一" value="1"></ew-radio>
                <ew-radio label="小号二" value="2"></ew-radio>
              </ew-radio-group>
              <ew-radio-group size="large" model-value="2">
                <ew-radio label="大号一" value="1"></ew-radio>
                <ew-radio label="大号二" value="2"></ew-radio>
              </ew-radio-group>
              <ew-radio-group disabled model-value="x">
                <ew-radio label="禁用一" value="x"></ew-radio>
                <ew-radio label="禁用二" value="y"></ew-radio>
              </ew-radio-group>
            </div>
          `}
        />
      ),
      code: `<ew-radio-group vertical model-value="b" name="vertical-demo">
  <ew-radio label="选项 A" value="a"></ew-radio>
  <ew-radio label="选项 B" value="b"></ew-radio>
</ew-radio-group>

<ew-radio-group size="small">……</ew-radio-group>
<ew-radio-group size="large">……</ew-radio-group>
<ew-radio-group disabled>……</ew-radio-group>`
    },
    {
      title: { zh: '事件与方法' },
      desc: {
        zh: '支持 change / input / focus / blur / click 事件；可通过 setChecked / getChecked / getValue 控制与读取单选框，通过 setValue / getValue 操作分组。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-radio id="demo-radio-single" label="可操作单选框" value="demo"></ew-radio>
              <ew-button id="demo-radio-set" type="primary" plain size="small">setChecked(true)</ew-button>
              <ew-button id="demo-radio-get" type="primary" plain size="small">getChecked() / getValue()</ew-button>
              <ew-button id="demo-radio-group-set" type="primary" plain size="small">group.setValue('2')</ew-button>
              <ew-button id="demo-radio-group-get" type="primary" plain size="small">group.getValue()</ew-button>
            </div>
            <ew-radio-group id="demo-radio-method-group" model-value="1">
              <ew-radio label="分组一" value="1"></ew-radio>
              <ew-radio label="分组二" value="2"></ew-radio>
            </ew-radio-group>
            <span class="water-demo__label" id="demo-radio-method-log">事件：无</span>
          `}
          setup={(root) => {
            const radio = root.querySelector('#demo-radio-single') as HTMLElement & Record<string, (value?: unknown) => unknown>
            const group = root.querySelector('#demo-radio-method-group') as HTMLElement & Record<string, (value?: unknown) => unknown>
            const log = root.querySelector('#demo-radio-method-log')!

            const onChange = (event: Event) =>
              (log.textContent = `change：${(event as CustomEvent).detail}`)
            const onFocus = () => (log.textContent = '事件：focus')
            const onBlur = () => (log.textContent = '事件：blur')
            const onClick = () => (log.textContent = '事件：click')

            radio.addEventListener('change', onChange)
            radio.addEventListener('focus', onFocus)
            radio.addEventListener('blur', onBlur)
            radio.addEventListener('click', onClick)

            const bind = (id: string, handler: () => void) => {
              const button = root.querySelector(`#${id}`)!
              button.addEventListener('click', handler)
              return () => button.removeEventListener('click', handler)
            }
            const cleanups = [
              bind('demo-radio-set', () => {
                radio.setChecked(true)
                log.textContent = '方法：setChecked(true)'
              }),
              bind('demo-radio-get', () => {
                log.textContent = `getChecked() → ${radio.getChecked()}，getValue() → ${radio.getValue()}`
              }),
              bind('demo-radio-group-set', () => {
                group.setValue('2')
                log.textContent = '方法：group.setValue("2")'
              }),
              bind('demo-radio-group-get', () => {
                log.textContent = `group.getValue() → ${group.getValue()}`
              })
            ]

            return () => {
              radio.removeEventListener('change', onChange)
              radio.removeEventListener('focus', onFocus)
              radio.removeEventListener('blur', onBlur)
              radio.removeEventListener('click', onClick)
              cleanups.forEach((dispose) => dispose())
            }
          }}
        />
      ),
      code: `<ew-radio id="radio" label="可操作单选框" value="demo"></ew-radio>
<ew-radio-group id="group" model-value="1">
  <ew-radio label="分组一" value="1"></ew-radio>
  <ew-radio label="分组二" value="2"></ew-radio>
</ew-radio-group>

<script>
  const radio = document.querySelector('#radio')
  const group = document.querySelector('#group')

  radio.addEventListener('change', (event) => console.log('change', event.detail))
  radio.setChecked(true)
  console.log(radio.getChecked(), radio.getValue())

  group.setValue('2')
  console.log(group.getValue())
</script>`
    }
  ],
  props: [
    { name: 'label', type: 'string', desc: { zh: '单选框文本标签（ew-radio / ew-radio-button）' } },
    { name: 'value', type: 'string | number | boolean', desc: { zh: '单选框对应的值' } },
    { name: 'checked / default-checked', type: 'boolean', default: 'false', desc: { zh: '初始选中状态' } },
    { name: 'border', type: 'boolean', default: 'false', desc: { zh: '是否显示边框' } },
    { name: 'button', type: 'boolean', default: 'false', desc: { zh: '是否渲染为按钮样式' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '尺寸' } },
    { name: 'name / id / controls', type: 'string', desc: { zh: '原生表单与无障碍相关属性' } },
    { name: '[group] model-value', type: 'string | number | boolean', desc: { zh: '分组当前选中值' } },
    { name: '[group] vertical', type: 'boolean', default: 'false', desc: { zh: '是否纵向排列' } },
    { name: '[group] button', type: 'boolean', default: 'false', desc: { zh: '组内单选框是否使用按钮样式' } },
    { name: '[group] text-color / fill', type: 'string', desc: { zh: '按钮样式选中时的文字颜色与填充色' } },
    { name: '[group] disabled / border / size / name', type: '同单选框', desc: { zh: '透传至组内单选框的配置' } }
  ],
  events: [
    { name: 'change', detail: 'string | number | boolean', desc: { zh: '选中值变化时触发；分组内仅分组派发一次' } },
    { name: 'input', detail: 'string | number | boolean', desc: { zh: '选中值变化时触发，detail 同 change' } },
    { name: 'focus', detail: 'FocusEvent', desc: { zh: '获得焦点时触发' } },
    { name: 'blur', detail: 'FocusEvent', desc: { zh: '失去焦点时触发' } },
    { name: 'click', detail: 'MouseEvent', desc: { zh: '点击单选框 / 按钮式单选框时触发，禁用时不触发' } }
  ],
  methods: [
    { name: 'setChecked(checked)', desc: { zh: '设置选中状态（单选框）' } },
    { name: 'getChecked()', desc: { zh: '获取选中状态' } },
    { name: 'getValue()', desc: { zh: '获取单选框对应的值' } },
    { name: '[group] setValue(value)', desc: { zh: '设置分组选中值' } },
    { name: '[group] getValue()', desc: { zh: '获取分组选中值' } },
    { name: '[group] addRadio(radio) / removeRadio(radio)', desc: { zh: '动态注册 / 注销子单选框' } }
  ]
}

const selectEntry: WaterDocEntry = {
  id: 'select',
  group: 'form',
  name: { zh: 'Select 选择器' },
  desc: {
    zh: '下拉选择器，支持单选、多选、可筛选、可清空、分组选项与远程加载等能力。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 ew-select-option 定义选项，value 与 label 分别表示值与展示文本。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-select
              id="demo-select-basic"
              placeholder="请选择城市"
              clearable
              style="width: 240px;"
            >
              <ew-select-option value="beijing" label="北京"></ew-select-option>
              <ew-select-option value="shanghai" label="上海"></ew-select-option>
              <ew-select-option value="guangzhou" label="广州"></ew-select-option>
              <ew-select-option value="shenzhen" label="深圳"></ew-select-option>
              <ew-select-option value="hangzhou" label="杭州" disabled></ew-select-option>
            </ew-select>
            <span class="water-demo__label" id="demo-select-log">当前值：空</span>
          `}
          setup={(root) => {
            const select = root.querySelector('#demo-select-basic')!
            const log = root.querySelector('#demo-select-log')!
            const handler = (event: Event) => {
              const value = (event as CustomEvent).detail
              log.textContent = `当前值：${Array.isArray(value) ? value.join('、') : value || '空'}`
            }
            select.addEventListener('change', handler)
            return () => select.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-select placeholder="请选择城市" clearable>
  <ew-select-option value="beijing" label="北京"></ew-select-option>
  <ew-select-option value="shanghai" label="上海"></ew-select-option>
  <ew-select-option value="guangzhou" label="广州"></ew-select-option>
  <ew-select-option value="hangzhou" label="杭州" disabled></ew-select-option>
</ew-select>

<script>
  const select = document.querySelector('ew-select')
  select.addEventListener('change', (event) => {
    console.log('当前值：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '多选与筛选' },
      desc: { zh: '设置 multiple 开启多选，filterable 开启输入筛选，collapse-tags 折叠标签。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-select
              id="demo-select-multiple"
              placeholder="请选择技术栈"
              multiple
              filterable
              clearable
              collapse-tags
              style="width: 320px;"
            >
              <ew-select-option value="html" label="HTML"></ew-select-option>
              <ew-select-option value="css" label="CSS"></ew-select-option>
              <ew-select-option value="javascript" label="JavaScript"></ew-select-option>
              <ew-select-option value="typescript" label="TypeScript"></ew-select-option>
              <ew-select-option value="vue" label="Vue"></ew-select-option>
              <ew-select-option value="react" label="React"></ew-select-option>
            </ew-select>
            <span class="water-demo__label" id="demo-select-multiple-log">当前值：空</span>
          `}
          setup={(root) => {
            const select = root.querySelector('#demo-select-multiple')!
            const log = root.querySelector('#demo-select-multiple-log')!
            const handler = (event: Event) => {
              const value = (event as CustomEvent).detail
              log.textContent = `当前值：${Array.isArray(value) && value.length ? value.join('、') : '空'}`
            }
            select.addEventListener('change', handler)
            return () => select.removeEventListener('change', handler)
          }}
        />
      ),
      code: `<ew-select placeholder="请选择技术栈" multiple filterable clearable collapse-tags>
  <ew-select-option value="html" label="HTML"></ew-select-option>
  <ew-select-option value="css" label="CSS"></ew-select-option>
  <ew-select-option value="javascript" label="JavaScript"></ew-select-option>
  <ew-select-option value="typescript" label="TypeScript"></ew-select-option>
</ew-select>`
    },
    {
      title: { zh: '搜索与远程搜索' },
      desc: { zh: '设置 filterable 开启本地搜索；设置 remote 并通过 remoteMethod 实现远程搜索。' },
      demo: () => (
        <WaterDemo
          html={`
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
              <ew-select
                id="demo-select-filter"
                placeholder="本地搜索城市"
                filterable
                clearable
                style="width: 220px;"
              >
                <ew-select-option value="beijing" label="北京"></ew-select-option>
                <ew-select-option value="shanghai" label="上海"></ew-select-option>
                <ew-select-option value="guangzhou" label="广州"></ew-select-option>
                <ew-select-option value="shenzhen" label="深圳"></ew-select-option>
                <ew-select-option value="hangzhou" label="杭州"></ew-select-option>
                <ew-select-option value="chengdu" label="成都"></ew-select-option>
              </ew-select>
              <ew-select
                id="demo-select-remote"
                placeholder="远程搜索城市"
                filterable
                remote
                clearable
                style="width: 220px;"
              ></ew-select>
            </div>
            <span class="water-demo__label" id="demo-select-search-log">当前值：空</span>
          `}
          setup={(root) => {
            const filterSelect = root.querySelector('#demo-select-filter')!
            const remoteSelect = root.querySelector('#demo-select-remote') as HTMLElement & {
              remoteMethod?: (query: string) => void
              setRemoteLoading?: (loading: boolean) => void
              setRemoteOptions?: (options: { value: string; label: string }[]) => void
            }
            const log = root.querySelector('#demo-select-search-log')!
            const cities = [
              { value: 'beijing', label: '北京' },
              { value: 'shanghai', label: '上海' },
              { value: 'guangzhou', label: '广州' },
              { value: 'shenzhen', label: '深圳' },
              { value: 'hangzhou', label: '杭州' },
              { value: 'chengdu', label: '成都' }
            ]
            let timer: number | undefined
            const updateLog = (event: Event) => {
              const value = (event as CustomEvent).detail
              log.textContent = `当前值：${Array.isArray(value) ? value.join('、') : value || '空'}`
            }
            filterSelect.addEventListener('change', updateLog)
            remoteSelect.addEventListener('change', updateLog)
            remoteSelect.remoteMethod = (query: string) => {
              window.clearTimeout(timer)
              remoteSelect.setRemoteLoading?.(true)
              timer = window.setTimeout(() => {
                const keyword = query.trim().toLowerCase()
                remoteSelect.setRemoteOptions?.(
                  keyword
                    ? cities.filter(
                        (city) =>
                          city.label.toLowerCase().includes(keyword) ||
                          city.value.includes(keyword)
                      )
                    : cities
                )
              }, 300)
            }
            return () => {
              window.clearTimeout(timer)
              filterSelect.removeEventListener('change', updateLog)
              remoteSelect.removeEventListener('change', updateLog)
            }
          }}
        />
      ),
      code: `<ew-select placeholder="本地搜索城市" filterable clearable>
  <ew-select-option value="beijing" label="北京"></ew-select-option>
  <ew-select-option value="shanghai" label="上海"></ew-select-option>
  <ew-select-option value="guangzhou" label="广州"></ew-select-option>
</ew-select>

<ew-select placeholder="远程搜索城市" filterable remote clearable></ew-select>

<script>
  const remoteSelect = document.querySelectorAll('ew-select')[1]
  const cities = [
    { value: 'beijing', label: '北京' },
    { value: 'shanghai', label: '上海' },
    { value: 'guangzhou', label: '广州' }
  ]
  remoteSelect.remoteMethod = (query) => {
    remoteSelect.setRemoteLoading(true)
    setTimeout(() => {
      const keyword = query.trim().toLowerCase()
      remoteSelect.setRemoteOptions(
        keyword
          ? cities.filter((city) => city.label.includes(keyword) || city.value.includes(keyword))
          : cities
      )
    }, 300)
  }
</script>`
    },
    {
      title: { zh: '分组选项' },
      desc: { zh: '使用 ew-select-option-group 对选项进行分组展示。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-select placeholder="请选择食物" style="width: 240px;">
              <ew-select-option-group label="水果">
                <ew-select-option value="apple" label="苹果"></ew-select-option>
                <ew-select-option value="banana" label="香蕉"></ew-select-option>
              </ew-select-option-group>
              <ew-select-option-group label="蔬菜">
                <ew-select-option value="tomato" label="番茄"></ew-select-option>
                <ew-select-option value="potato" label="土豆"></ew-select-option>
              </ew-select-option-group>
            </ew-select>
          `}
        />
      ),
      code: `<ew-select placeholder="请选择食物">
  <ew-select-option-group label="水果">
    <ew-select-option value="apple" label="苹果"></ew-select-option>
    <ew-select-option value="banana" label="香蕉"></ew-select-option>
  </ew-select-option-group>
  <ew-select-option-group label="蔬菜">
    <ew-select-option value="tomato" label="番茄"></ew-select-option>
    <ew-select-option value="potato" label="土豆"></ew-select-option>
  </ew-select-option-group>
</ew-select>`
    },
    {
      title: { zh: '弹出位置与自动翻转' },
      desc: {
        zh: 'placement 控制下拉面板方向，面板宽度始终与选择器一致；下方空间不足时会自动翻转到上方。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row" style="padding-top: 40px; flex-wrap: wrap;">
              <ew-select placement="top" placeholder="top" style="width: 180px;">
                <ew-select-option value="1" label="选项一"></ew-select-option>
                <ew-select-option value="2" label="选项二"></ew-select-option>
              </ew-select>
              <ew-select placement="top-end" placeholder="top-end" style="width: 180px;">
                <ew-select-option value="1" label="选项一"></ew-select-option>
                <ew-select-option value="2" label="选项二"></ew-select-option>
              </ew-select>
              <ew-select placement="bottom-start" placeholder="bottom-start" style="width: 180px;">
                <ew-select-option value="1" label="选项一"></ew-select-option>
                <ew-select-option value="2" label="选项二"></ew-select-option>
              </ew-select>
            </div>
          `}
        />
      ),
      code: `<ew-select placement="top" placeholder="top">
  <ew-select-option value="1" label="选项一"></ew-select-option>
</ew-select>

<ew-select placement="top-end" placeholder="top-end">
  <ew-select-option value="1" label="选项一"></ew-select-option>
</ew-select>

<ew-select placement="bottom-start" placeholder="bottom-start">
  <ew-select-option value="1" label="选项一"></ew-select-option>
</ew-select>`
    }
  ],
  props: [
    { name: 'model-value', type: 'string | number | (string | number)[]', desc: { zh: '当前选中值，多选时为数组' } },
    { name: 'multiple', type: 'boolean', default: 'false', desc: { zh: '是否开启多选' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'clearable', type: 'boolean', default: 'false', desc: { zh: '是否显示清除按钮' } },
    { name: 'filterable', type: 'boolean', default: 'false', desc: { zh: '是否开启输入筛选' } },
    { name: 'loading', type: 'boolean', default: 'false', desc: { zh: '是否显示加载中状态' } },
    { name: 'placeholder', type: 'string', default: "'请选择'", desc: { zh: '占位提示文本' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '选择器尺寸' } },
    { name: 'no-data-text', type: 'string', default: "'暂无数据'", desc: { zh: '无选项时的提示文本' } },
    { name: 'loading-text', type: 'string', default: "'加载中...'", desc: { zh: '加载中的提示文本' } },
    { name: 'no-match-text', type: 'string', default: "'无匹配数据'", desc: { zh: '筛选无结果时的提示文本' } },
    { name: 'multiple-limit', type: 'number', default: '0', desc: { zh: '多选时最多可选数量，0 表示不限制' } },
    { name: 'collapse-tags', type: 'boolean', default: 'false', desc: { zh: '多选时是否折叠标签' } },
    { name: 'collapse-tags-tooltip', type: 'boolean', default: 'false', desc: { zh: '折叠标签时是否显示提示' } },
    { name: 'max-collapse-tags', type: 'number', default: '1', desc: { zh: '折叠标签时最多展示的标签数' } },
    { name: 'allow-create', type: 'boolean', default: 'false', desc: { zh: '是否允许创建新选项' } },
    { name: 'remote', type: 'boolean', default: 'false', desc: { zh: '是否为远程搜索模式' } },
    { name: 'remote-method', type: '(query: string) => void', desc: { zh: '远程搜索方法，通过 JS 属性 remoteMethod 设置，配合 remote 使用' } },
    { name: 'reserve-keyword', type: 'boolean', default: 'true', desc: { zh: '多选且可搜索时，选择选项后是否保留当前关键字' } },
    { name: 'default-first-option', type: 'boolean', default: 'false', desc: { zh: '是否默认选中第一个匹配项' } },
    { name: 'teleported', type: 'boolean', default: 'false', desc: { zh: '保留属性；下拉面板使用 fixed 定位，已不受父容器裁切影响' } },
    {
      name: 'placement',
      type: "'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'",
      default: "'bottom'",
      desc: { zh: '下拉面板弹出位置，空间不足时自动翻转' }
    },
    { name: 'tag-type', type: "'success' | 'info' | 'warning' | 'danger'", default: "'info'", desc: { zh: '多选标签类型' } },
    { name: '[option] value / label / disabled', type: 'string / string / boolean', desc: { zh: '选项的值、展示文本与禁用状态' } },
    { name: '[option-group] label / disabled', type: 'string / boolean', desc: { zh: '分组标题与禁用状态' } }
  ],
  events: [
    { name: 'change', detail: 'string | number | (string | number)[]', desc: { zh: '选中值变化时触发' } },
    { name: 'update:modelValue', detail: 'string | number | (string | number)[]', desc: { zh: '选中值变化时触发，用于双向绑定' } },
    { name: 'visible-change', detail: 'boolean', desc: { zh: '下拉面板显示 / 隐藏时触发' } },
    { name: 'clear', desc: { zh: '点击清除按钮时触发' } },
    { name: 'remove-tag', detail: 'string | number', desc: { zh: '多选模式移除标签时触发' } },
    { name: 'create', detail: 'option', desc: { zh: 'allow-create 创建新选项时触发' } },
    { name: 'focus / blur', detail: 'FocusEvent', desc: { zh: '获得 / 失去焦点时触发' } }
  ]
}

const formEntry: WaterDocEntry = {
  id: 'form',
  group: 'form',
  name: { zh: 'Form 表单' },
  desc: {
    zh: '由 ew-form 与 ew-form-item 组合而成的表单容器，支持模型数据、标签对齐、行内布局、统一尺寸与禁用，以及必填、类型、长度、正则与自定义函数校验。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: 'model 以 JSON 传入初始数据，prop 对应模型字段；label-width 控制标签宽度，submit 会在校验通过后派发 submit 事件。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form id="demo-form-basic" label-width="88px" model='{"username":"","city":""}'>
              <ew-form-item label="用户名" prop="username" required>
                <ew-input placeholder="请输入用户名" clearable style="width: 260px;"></ew-input>
              </ew-form-item>
              <ew-form-item label="城市" prop="city" required>
                <ew-select placeholder="请选择城市" style="width: 260px;">
                  <ew-select-option value="beijing" label="北京"></ew-select-option>
                  <ew-select-option value="shanghai" label="上海"></ew-select-option>
                  <ew-select-option value="guangzhou" label="广州"></ew-select-option>
                </ew-select>
              </ew-form-item>
              <ew-form-item>
                <ew-button type="primary" id="demo-form-basic-submit">提交</ew-button>
                <ew-button id="demo-form-basic-reset" style="margin-left: 8px;">重置</ew-button>
              </ew-form-item>
            </ew-form>
            <span class="water-demo__label" id="demo-form-basic-log">尚未提交</span>
          `}
          setup={(root) => {
            const form = root.querySelector('#demo-form-basic') as any
            const log = root.querySelector('#demo-form-basic-log')!
            const submit = root.querySelector('#demo-form-basic-submit')!
            const reset = root.querySelector('#demo-form-basic-reset')!

            const onSubmit = async () => {
              const valid = await form.submit()
              log.textContent = valid
                ? `提交成功：${JSON.stringify(form.getModel())}`
                : '校验未通过，请检查表单'
            }
            const onReset = () => {
              form.resetFields()
              log.textContent = '已重置表单'
            }

            submit.addEventListener('click', onSubmit)
            reset.addEventListener('click', onReset)

            return () => {
              submit.removeEventListener('click', onSubmit)
              reset.removeEventListener('click', onReset)
            }
          }}
        />
      ),
      code: `<ew-form label-width="88px" model='{"username":"","city":""}'>
  <ew-form-item label="用户名" prop="username" required>
    <ew-input placeholder="请输入用户名"></ew-input>
  </ew-form-item>
  <ew-form-item label="城市" prop="city" required>
    <ew-select placeholder="请选择城市">
      <ew-select-option value="beijing" label="北京"></ew-select-option>
    </ew-select>
  </ew-form-item>
  <ew-form-item>
    <ew-button type="primary">提交</ew-button>
  </ew-form-item>
</ew-form>

<script>
  const form = document.querySelector('ew-form')
  document.querySelector('ew-button').addEventListener('click', async () => {
    const valid = await form.submit()
    console.log('校验结果：', valid, form.getModel())
  })
</script>`
    },
    {
      title: { zh: '标签对齐方式' },
      desc: {
        zh: 'label-position 支持 right（默认）、left 与 top，表单项可以通过 label-width 单独覆盖标签宽度。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form label-width="88px">
              <ew-form-item label="活动名称" prop="name">
                <ew-input placeholder="right 对齐（默认）" style="width: 260px;"></ew-input>
              </ew-form-item>
            </ew-form>
            <ew-form label-width="88px" label-position="left">
              <ew-form-item label="活动名称" prop="name">
                <ew-input placeholder="left 对齐" style="width: 260px;"></ew-input>
              </ew-form-item>
            </ew-form>
            <ew-form label-position="top">
              <ew-form-item label="活动名称" prop="name">
                <ew-input placeholder="top 对齐" style="width: 320px;"></ew-input>
              </ew-form-item>
            </ew-form>
          `}
        />
      ),
      code: `<ew-form label-width="88px">
  <ew-form-item label="活动名称"><ew-input></ew-input></ew-form-item>
</ew-form>

<ew-form label-width="88px" label-position="left">
  <ew-form-item label="活动名称"><ew-input></ew-input></ew-form-item>
</ew-form>

<ew-form label-position="top">
  <ew-form-item label="活动名称"><ew-input></ew-input></ew-form-item>
</ew-form>`
    },
    {
      title: { zh: '行内表单' },
      desc: { zh: '设置 inline 后表单项横向排列，适合搜索栏等场景。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form id="demo-form-inline" inline model='{"keyword":""}'>
              <ew-form-item label="关键字" prop="keyword">
                <ew-input placeholder="请输入关键字" clearable style="width: 180px;"></ew-input>
              </ew-form-item>
              <ew-form-item label="状态" prop="status">
                <ew-select placeholder="全部" style="width: 140px;">
                  <ew-select-option value="on" label="启用"></ew-select-option>
                  <ew-select-option value="off" label="停用"></ew-select-option>
                </ew-select>
              </ew-form-item>
              <ew-form-item>
                <ew-button type="primary">查询</ew-button>
              </ew-form-item>
            </ew-form>
          `}
        />
      ),
      code: `<ew-form inline>
  <ew-form-item label="关键字" prop="keyword">
    <ew-input placeholder="请输入关键字"></ew-input>
  </ew-form-item>
  <ew-form-item label="状态" prop="status">
    <ew-select placeholder="全部"></ew-select>
  </ew-form-item>
  <ew-form-item>
    <ew-button type="primary">查询</ew-button>
  </ew-form-item>
</ew-form>`
    },
    {
      title: { zh: '校验规则' },
      desc: {
        zh: 'rules 以 JSON 传入，支持 required、type、min、max、len、pattern 与自定义 message；未设置 trigger 的规则在失焦与变更时都会校验。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form
              id="demo-form-rules"
              label-width="88px"
              model='{"username":"","email":"","age":""}'
            >
              <ew-form-item
                label="用户名"
                prop="username"
                rules='[{"required":true,"message":"请输入用户名"},{"min":3,"max":8,"message":"用户名长度为 3-8 个字符"}]'
              >
                <ew-input placeholder="3-8 个字符" clearable style="width: 260px;"></ew-input>
              </ew-form-item>
              <ew-form-item
                label="邮箱"
                prop="email"
                rules='[{"required":true},{"type":"email","message":"邮箱格式不正确"}]'
              >
                <ew-input placeholder="name@example.com" clearable style="width: 260px;"></ew-input>
              </ew-form-item>
              <ew-form-item
                label="年龄"
                prop="age"
                rules='[{"type":"number","min":18,"max":60,"message":"年龄需在 18-60 之间"}]'
              >
                <ew-input-number style="width: 260px;"></ew-input-number>
              </ew-form-item>
              <ew-form-item>
                <ew-button type="primary" id="demo-form-rules-submit">立即校验</ew-button>
              </ew-form-item>
            </ew-form>
            <span class="water-demo__label" id="demo-form-rules-log">点击校验查看结果</span>
          `}
          setup={(root) => {
            const form = root.querySelector('#demo-form-rules') as any
            const log = root.querySelector('#demo-form-rules-log')!
            const submit = root.querySelector('#demo-form-rules-submit')!

            const onSubmit = async () => {
              const valid = await form.validate()
              log.textContent = valid ? '校验通过' : '校验失败，请查看各字段提示'
            }

            submit.addEventListener('click', onSubmit)
            return () => submit.removeEventListener('click', onSubmit)
          }}
        />
      ),
      code: `<ew-form model='{"username":"","email":""}'>
  <ew-form-item
    label="用户名"
    prop="username"
    rules='[{"required":true,"message":"请输入用户名"},{"min":3,"max":8,"message":"用户名长度为 3-8 个字符"}]'
  >
    <ew-input></ew-input>
  </ew-form-item>
  <ew-form-item
    label="邮箱"
    prop="email"
    rules='[{"required":true},{"type":"email","message":"邮箱格式不正确"}]'
  >
    <ew-input></ew-input>
  </ew-form-item>
</ew-form>`
    },
    {
      title: { zh: '自定义校验' },
      desc: {
        zh: '包含函数的规则需要通过 JS 属性设置，validator 返回 true 表示通过，返回字符串表示错误信息，也可以返回 Promise 做异步校验。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form id="demo-form-validator" label-width="88px" model='{"username":""}'>
              <ew-form-item label="用户名" prop="username" required>
                <ew-input placeholder="试试输入 water" clearable style="width: 260px;"></ew-input>
              </ew-form-item>
              <ew-form-item>
                <ew-button type="primary" id="demo-form-validator-submit">校验</ew-button>
              </ew-form-item>
            </ew-form>
            <span class="water-demo__label" id="demo-form-validator-log">仅 water 可以通过</span>
          `}
          setup={(root) => {
            const form = root.querySelector('#demo-form-validator') as any
            const log = root.querySelector('#demo-form-validator-log')!
            const submit = root.querySelector('#demo-form-validator-submit')!

            form.rules = {
              username: [
                {
                  required: true,
                  message: '请输入用户名'
                },
                {
                  validator: async (value: string) => {
                    await new Promise((resolve) => setTimeout(resolve, 60))
                    return value === 'water' ? true : '用户名必须是 water'
                  }
                }
              ]
            }

            const onSubmit = async () => {
              const valid = await form.validate()
              log.textContent = valid ? '异步校验通过' : '异步校验未通过'
            }

            submit.addEventListener('click', onSubmit)
            return () => submit.removeEventListener('click', onSubmit)
          }}
        />
      ),
      code: `const form = document.querySelector('ew-form')

form.rules = {
  username: [
    { required: true, message: '请输入用户名' },
    {
      validator: async (value) => {
        await new Promise((resolve) => setTimeout(resolve, 60))
        return value === 'water' ? true : '用户名必须是 water'
      }
    }
  ]
}`
    },
    {
      title: { zh: '动态表单项' },
      desc: {
        zh: '动态增删表单项后无需手动注册，新增项会自动纳入校验与尺寸、禁用状态管理。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form id="demo-form-dynamic" label-width="72px" model='{"name":""}'>
              <ew-form-item label="姓名" prop="name" required>
                <ew-input placeholder="请输入姓名" style="width: 240px;"></ew-input>
              </ew-form-item>
            </ew-form>
            <div class="water-demo-row" style="margin-top: 8px;">
              <ew-button id="demo-form-dynamic-add">添加爱好</ew-button>
              <ew-button id="demo-form-dynamic-remove">移除一项</ew-button>
              <ew-button type="primary" id="demo-form-dynamic-validate">校验</ew-button>
            </div>
            <span class="water-demo__label" id="demo-form-dynamic-log">尚未添加爱好</span>
          `}
          setup={(root) => {
            const form = root.querySelector('#demo-form-dynamic') as HTMLElement
            const add = root.querySelector('#demo-form-dynamic-add')!
            const remove = root.querySelector('#demo-form-dynamic-remove')!
            const validate = root.querySelector('#demo-form-dynamic-validate')!
            const log = root.querySelector('#demo-form-dynamic-log')!
            let count = 0

            const onAdd = () => {
              count += 1
              const item = document.createElement('ew-form-item')
              item.setAttribute('label', `爱好 ${count}`)
              item.setAttribute('prop', `hobby${count}`)
              item.setAttribute('required', '')
              item.innerHTML = '<ew-input placeholder="请输入爱好" style="width: 240px;"></ew-input>'
              form.appendChild(item)
              log.textContent = `已添加 ${count} 项爱好`
            }

            const onRemove = () => {
              const items = form.querySelectorAll('ew-form-item')
              const last = items[items.length - 1]
              if (!last || items.length <= 1) {
                log.textContent = '没有可移除的爱好'
                return
              }
              form.removeChild(last)
              count -= 1
              log.textContent = `已移除，剩余 ${count} 项爱好`
            }

            const onValidate = async () => {
              const valid = await (form as any).validate()
              log.textContent = valid ? '校验通过' : '校验失败，请查看提示'
            }

            add.addEventListener('click', onAdd)
            remove.addEventListener('click', onRemove)
            validate.addEventListener('click', onValidate)

            return () => {
              add.removeEventListener('click', onAdd)
              remove.removeEventListener('click', onRemove)
              validate.removeEventListener('click', onValidate)
            }
          }}
        />
      ),
      code: `const form = document.querySelector('ew-form')
const item = document.createElement('ew-form-item')

item.setAttribute('label', '爱好 1')
item.setAttribute('prop', 'hobby1')
item.setAttribute('required', '')
item.innerHTML = '<ew-input></ew-input>'

form.appendChild(item)`
    },
    {
      title: { zh: '表单方法' },
      desc: {
        zh: '表单提供 validate、validateField、resetFields、clearValidate 与 submit 方法，表单项也提供 validate、resetField、clearValidate 与 setError。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form id="demo-form-methods" label-width="88px" model='{"username":"","email":"a@b.com"}'>
              <ew-form-item label="用户名" prop="username" required>
                <ew-input placeholder="请输入用户名" style="width: 240px;"></ew-input>
              </ew-form-item>
              <ew-form-item label="邮箱" prop="email" rules='[{"type":"email","message":"邮箱格式不正确"}]'>
                <ew-input placeholder="请输入邮箱" style="width: 240px;"></ew-input>
              </ew-form-item>
            </ew-form>
            <div class="water-demo-row">
              <ew-button id="demo-form-method-validate">validate</ew-button>
              <ew-button id="demo-form-method-field">validateField</ew-button>
              <ew-button id="demo-form-method-clear">clearValidate</ew-button>
              <ew-button id="demo-form-method-reset">resetFields</ew-button>
            </div>
            <span class="water-demo__label" id="demo-form-method-log">方法：无</span>
          `}
          setup={(root) => {
            const form = root.querySelector('#demo-form-methods') as any
            const log = root.querySelector('#demo-form-method-log')!
            const validate = root.querySelector('#demo-form-method-validate') as HTMLElement
            const field = root.querySelector('#demo-form-method-field') as HTMLElement
            const clear = root.querySelector('#demo-form-method-clear') as HTMLElement
            const reset = root.querySelector('#demo-form-method-reset') as HTMLElement

            const handlers: Array<[HTMLElement, (event: Event) => void]> = [
              [
                validate,
                async () => {
                  const valid = await form.validate()
                  log.textContent = `validate：${valid ? '全部通过' : '存在错误'}`
                }
              ],
              [
                field,
                async () => {
                  const valid = await form.validateField('username')
                  log.textContent = `validateField('username')：${valid ? '通过' : '未通过'}`
                }
              ],
              [
                clear,
                () => {
                  form.clearValidate()
                  log.textContent = 'clearValidate：已清空校验信息'
                }
              ],
              [
                reset,
                () => {
                  form.resetFields()
                  log.textContent = 'resetFields：已重置表单'
                }
              ]
            ]

            handlers.forEach(([element, handler]) => element.addEventListener('click', handler))

            return () => {
              handlers.forEach(([element, handler]) => element.removeEventListener('click', handler))
            }
          }}
        />
      ),
      code: `const form = document.querySelector('ew-form')

await form.validate()
await form.validateField('username')
form.clearValidate()
form.resetFields()
form.submit()

// 表单项
const item = document.querySelector('ew-form-item')
await item.validate()
item.resetField()
item.setError('服务端返回的错误')`
    },
    {
      title: { zh: '尺寸与禁用' },
      desc: {
        zh: '表单的 size 与 disabled 会统一下发给内部控件，取消后会恢复控件原有的属性值。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form label-width="88px" size="small">
              <ew-form-item label="尺寸" prop="size">
                <ew-input placeholder="small 尺寸" style="width: 240px;"></ew-input>
              </ew-form-item>
            </ew-form>
            <ew-form label-width="88px" disabled model='{"username":"水"}'>
              <ew-form-item label="用户名" prop="username">
                <ew-input value="水" style="width: 240px;"></ew-input>
              </ew-form-item>
              <ew-form-item label="城市" prop="city">
                <ew-select placeholder="全部禁用" style="width: 240px;">
                  <ew-select-option value="beijing" label="北京"></ew-select-option>
                </ew-select>
              </ew-form-item>
            </ew-form>
          `}
        />
      ),
      code: `<ew-form size="small">
  <ew-form-item label="尺寸"><ew-input></ew-input></ew-form-item>
</ew-form>

<ew-form disabled>
  <ew-form-item label="用户名"><ew-input value="水"></ew-input></ew-form-item>
</ew-form>`
    }
  ],
  props: [
    { name: '[form] model', type: 'Record<string, any>', default: '{}', desc: { zh: '表单数据对象，JSON 属性仅作为初始值，运行期通过 getModel / setModel 读写' } },
    { name: '[form] rules', type: 'Record<string, FormRule | FormRule[]>', desc: { zh: '以字段名为键的校验规则，JSON 属性中不能包含函数' } },
    { name: '[form] label-width', type: 'string | number', default: "''", desc: { zh: '标签宽度，支持 px / em / % 等 CSS 长度，数字按 px 处理' } },
    { name: '[form] label-position', type: "'right' | 'left' | 'top'", default: "'right'", desc: { zh: '标签对齐方式' } },
    { name: '[form] inline', type: 'boolean', default: 'false', desc: { zh: '是否行内表单，表单项横向排列' } },
    { name: '[form] size', type: "'small' | 'medium' | 'large'", desc: { zh: '统一设置内部控件尺寸' } },
    { name: '[form] disabled', type: 'boolean', default: 'false', desc: { zh: '统一禁用内部控件，取消后恢复原有状态' } },
    { name: '[form] show-message', type: 'boolean', default: 'true', desc: { zh: '校验失败时是否显示错误信息' } },
    { name: '[form] validate-on-rule-change', type: 'boolean', default: 'true', desc: { zh: '规则变化后是否清空已产生的校验信息' } },
    { name: '[form-item] prop', type: 'string', desc: { zh: '对应 model 中的字段名，支持 a.b 形式的多级路径' } },
    { name: '[form-item] label', type: 'string', desc: { zh: '标签文本' } },
    { name: '[form-item] required', type: 'boolean', default: 'false', desc: { zh: '是否必填，会显示星号并追加必填校验' } },
    { name: '[form-item] rules', type: 'FormRule | FormRule[]', desc: { zh: '表单项自身的校验规则，与表单规则合并' } },
    { name: '[form-item] label-width', type: 'string | number', desc: { zh: '覆盖表单的标签宽度' } },
    { name: '[form-item] show-message', type: 'boolean', default: 'true', desc: { zh: '是否显示错误信息，表单关闭时优先跟随表单' } },
    { name: '[form-item] error', type: 'string', desc: { zh: '手动设置的错误信息' } },
    { name: '[form-item] for', type: 'string', desc: { zh: '点击标签时聚焦的控件 id' } }
  ],
  events: [
    { name: '[form] submit', detail: 'Record<string, any>', desc: { zh: '调用 submit 且校验通过时触发，detail 为表单数据' } },
    { name: '[form] validate', detail: '{ valid, errors }', desc: { zh: '调用 validate 后触发，detail 包含校验结果与错误列表' } },
    { name: '[form-item] validate', detail: '{ prop, valid, message }', desc: { zh: '表单项校验完成后触发，事件不冒泡' } }
  ],
  methods: [
    { name: '[form] validate()', desc: { zh: '校验全部字段，返回 Promise<boolean> 并派发 validate 事件' } },
    { name: '[form] validateField(props?)', desc: { zh: '校验指定字段或字段数组' } },
    { name: '[form] resetFields(props?)', desc: { zh: '重置指定字段的值与校验状态，不传参时重置全部' } },
    { name: '[form] clearValidate(props?)', desc: { zh: '清空指定字段的校验信息' } },
    { name: '[form] submit()', desc: { zh: '校验通过时派发 submit 事件并返回 true' } },
    { name: '[form] getModel() / setModel(model)', desc: { zh: '获取 / 设置表单数据，setModel 会同步 model 属性' } },
    { name: '[form] getFieldValue(prop) / setFieldValue(prop, value)', desc: { zh: '按字段路径读写模型数据' } },
    { name: '[form] getRules() / getRulesFor(prop)', desc: { zh: '获取合并后的规则集合或单个字段的规则数组' } },
    { name: '[form-item] validate(trigger?)', desc: { zh: '校验当前表单项，可按 blur / change 过滤规则' } },
    { name: '[form-item] resetField()', desc: { zh: '恢复初始值并清空校验信息' } },
    { name: '[form-item] clearValidate()', desc: { zh: '清空校验信息' } },
    { name: '[form-item] getValue() / setValue(value)', desc: { zh: '读写当前表单项的值，同时同步到表单模型' } },
    { name: '[form-item] setError(message)', desc: { zh: '手动设置错误信息，常配合服务端校验' } }
  ],
  slots: [
    { name: '[form] default', desc: { zh: '表单内容，通常为 ew-form-item' } },
    { name: '[form-item] default', desc: { zh: '表单控件，支持 ew-input、ew-input-number、ew-select、ew-checkbox-group、ew-radio-group 等' } }
  ]
}

const switchEntry: WaterDocEntry = {
  id: 'switch',
  group: 'form',
  name: { zh: 'Switch 开关' },
  desc: {
    zh: '表示两种互斥状态的切换，支持自定义开关值、文案、颜色与尺寸，可通过 beforeChange 在切换前做异步拦截。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: 'checked 表示默认打开；需要受控时使用 model-value，值等于 active-value 即视为打开，切换后派发 change 事件。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-switch id="demo-switch-basic"></ew-switch>
            <ew-switch checked></ew-switch>
            <ew-switch model-value="true"></ew-switch>
            <span class="water-demo__label" id="demo-switch-basic-log">当前：关闭</span>
          `}
          setup={(root) => {
            const switcher = root.querySelector('#demo-switch-basic') as HTMLElement
            const log = root.querySelector('#demo-switch-basic-log') as HTMLElement

            const onChange = (event: Event) => {
              const value = (event as CustomEvent).detail
              log.textContent = `当前：${value ? '打开' : '关闭'}`
            }

            switcher.addEventListener('change', onChange)
            return () => switcher.removeEventListener('change', onChange)
          }}
        />
      ),
      code: `<ew-switch checked></ew-switch>
<ew-switch model-value="true"></ew-switch>

<script>
  const switcher = document.querySelector('ew-switch')
  switcher.addEventListener('change', (event) => {
    console.log('当前值：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '禁用与加载' },
      desc: { zh: 'disabled 禁止交互，loading 会展示加载图标并阻止切换。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-switch disabled></ew-switch>
            <ew-switch disabled checked></ew-switch>
            <ew-switch loading></ew-switch>
            <ew-switch loading checked></ew-switch>
          `}
        />
      ),
      code: `<ew-switch disabled></ew-switch>
<ew-switch disabled checked></ew-switch>
<ew-switch loading></ew-switch>
<ew-switch loading checked></ew-switch>`
    },
    {
      title: { zh: '文案' },
      desc: {
        zh: 'active-text / inactive-text 默认显示在轨道两侧，设置 inline-prompt 后显示在轨道内部。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-switch active-text="开" inactive-text="关"></ew-switch>
            <ew-switch active-text="启用" inactive-text="停用" checked></ew-switch>
            <ew-switch active-text="开" inactive-text="关" inline-prompt checked></ew-switch>
            <ew-switch active-text="ON" inactive-text="OFF" inline-prompt></ew-switch>
          `}
        />
      ),
      code: `<ew-switch active-text="开" inactive-text="关"></ew-switch>
<ew-switch active-text="开" inactive-text="关" inline-prompt checked></ew-switch>`
    },
    {
      title: { zh: '自定义颜色与宽度' },
      desc: { zh: 'active-color / inactive-color 覆盖轨道颜色，width 以像素为单位调整轨道宽度。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-switch active-color="#16a34a" inactive-color="#94a3b8" checked></ew-switch>
            <ew-switch active-color="#f97316" inactive-color="#e2e8f0"></ew-switch>
            <ew-switch width="60" checked></ew-switch>
            <ew-switch width="60" active-text="开" inactive-text="关" inline-prompt></ew-switch>
          `}
        />
      ),
      code: `<ew-switch active-color="#16a34a" inactive-color="#94a3b8" checked></ew-switch>
<ew-switch width="60" active-text="开" inactive-text="关" inline-prompt></ew-switch>`
    },
    {
      title: { zh: '自定义开关值' },
      desc: {
        zh: '默认打开为 true、关闭为 false，通过 active-value / inactive-value 可以改用字符串或数字。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-switch active-value="on" inactive-value="off"></ew-switch>
            <ew-switch active-value="1" inactive-value="0" checked></ew-switch>
            <span class="water-demo__label" id="demo-switch-value-log">当前值：off</span>
          `}
          setup={(root) => {
            const switcher = root.querySelector('ew-switch') as HTMLElement
            const log = root.querySelector('#demo-switch-value-log') as HTMLElement

            const onChange = (event: Event) => {
              log.textContent = `当前值：${String((event as CustomEvent).detail)}`
            }

            switcher.addEventListener('change', onChange)
            return () => switcher.removeEventListener('change', onChange)
          }}
        />
      ),
      code: `<ew-switch active-value="on" inactive-value="off"></ew-switch>
<ew-switch active-value="1" inactive-value="0" checked></ew-switch>`
    },
    {
      title: { zh: '阻止切换' },
      desc: {
        zh: 'beforeChange 在切换前执行，返回 false 或 resolve(false) 即取消本次切换，适合二次确认、接口校验等场景。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-switch id="demo-switch-before" active-text="需要确认" inactive-text="关闭"></ew-switch>
            <span class="water-demo__label" id="demo-switch-before-log">打开前会等待 600ms 校验</span>
          `}
          setup={(root) => {
            const switcher = root.querySelector('#demo-switch-before') as any
            const log = root.querySelector('#demo-switch-before-log') as HTMLElement

            switcher.beforeChange = async (value: boolean) => {
              log.textContent = '正在校验...'
              await new Promise((resolve) => setTimeout(resolve, 600))
              log.textContent = value ? '校验通过，已打开' : '已关闭'
              return true
            }

            return () => {
              switcher.beforeChange = undefined
            }
          }}
        />
      ),
      code: `const switcher = document.querySelector('ew-switch')

switcher.beforeChange = async (value) => {
  const ok = await confirm('确认切换吗？')
  return ok
}`
    },
    {
      title: { zh: '表单配合' },
      desc: {
        zh: '放在 ew-form-item 中时，开关的切换会自动同步到表单模型，表单的 disabled 与 size 也会下发给开关。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-form id="demo-switch-form" label-width="96px" model='{"enabled":false,"notify":true}'>
              <ew-form-item label="启用功能" prop="enabled">
                <ew-switch active-text="开" inactive-text="关"></ew-switch>
              </ew-form-item>
              <ew-form-item label="接收通知" prop="notify">
                <ew-switch></ew-switch>
              </ew-form-item>
            </ew-form>
            <span class="water-demo__label" id="demo-switch-form-log">模型：{"enabled":false,"notify":true}</span>
          `}
          setup={(root) => {
            const form = root.querySelector('#demo-switch-form') as any
            const log = root.querySelector('#demo-switch-form-log') as HTMLElement
            const switches = Array.from(root.querySelectorAll('ew-switch'))

            const onChange = () => {
              log.textContent = `模型：${JSON.stringify(form.getModel())}`
            }

            switches.forEach((item) => item.addEventListener('change', onChange))
            return () => switches.forEach((item) => item.removeEventListener('change', onChange))
          }}
        />
      ),
      code: `<ew-form model='{"enabled":false}'>
  <ew-form-item label="启用功能" prop="enabled">
    <ew-switch active-text="开" inactive-text="关"></ew-switch>
  </ew-form-item>
</ew-form>`
    }
  ],
  props: [
    { name: 'model-value', type: 'boolean | string | number', desc: { zh: '当前值，等于 active-value 时视为打开；value 为别名' } },
    { name: 'checked', type: 'boolean', default: 'false', desc: { zh: '非受控场景下表示默认打开' } },
    { name: 'active-value', type: 'boolean | string | number', default: 'true', desc: { zh: '打开时的值' } },
    { name: 'inactive-value', type: 'boolean | string | number', default: 'false', desc: { zh: '关闭时的值' } },
    { name: 'active-text', type: 'string', desc: { zh: '打开时的文案' } },
    { name: 'inactive-text', type: 'string', desc: { zh: '关闭时的文案' } },
    { name: 'inline-prompt', type: 'boolean', default: 'false', desc: { zh: '文案是否显示在轨道内部' } },
    { name: 'active-color', type: 'string', desc: { zh: '打开时的轨道颜色' } },
    { name: 'inactive-color', type: 'string', desc: { zh: '关闭时的轨道颜色' } },
    { name: 'width', type: 'number', desc: { zh: '轨道宽度（px）' } },
    { name: 'loading', type: 'boolean', default: 'false', desc: { zh: '是否加载中，加载时阻止切换' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '开关尺寸' } },
    { name: 'name', type: 'string', desc: { zh: '按钮的 name 属性' } }
  ],
  events: [
    { name: 'change', detail: 'boolean | string | number', desc: { zh: '切换后触发，detail 为切换后的值' } },
    { name: 'input', detail: 'boolean | string | number', desc: { zh: '与 change 同步触发，便于与表单联动' } }
  ],
  methods: [
    { name: 'getValue()', desc: { zh: '获取当前值（打开为 active-value，关闭为 inactive-value）' } },
    { name: 'getChecked()', desc: { zh: '获取当前是否打开' } },
    { name: 'setValue(value, emit?)', desc: { zh: '设置当前值，emit 为 true 时派发 change / input 事件' } },
    { name: 'toggle()', desc: { zh: '切换状态并派发事件' } },
    { name: 'focus()', desc: { zh: '让开关获得焦点' } },
    { name: 'beforeChange', desc: { zh: 'JS 属性，切换前的钩子，返回 false 可阻止切换' } }
  ]
}

export default defineEntries([
  inputEntry,
  inputNumberEntry,
  checkboxEntry,
  radioEntry,
  selectEntry,
  switchEntry,
  formEntry
])


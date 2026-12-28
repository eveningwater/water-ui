import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

const inputEntry: WaterDocEntry = {
  id: 'input',
  group: 'form',
  name: { zh: 'Input 输入框' },
  desc: {
    zh: '通过鼠标或键盘输入内容的输入框组件，支持清除、密码显示切换、禁用与只读状态。'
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
      title: { zh: '密码与禁用状态' },
      desc: { zh: '设置 type="password" 与 show-password 支持切换密码可见性。' },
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
              placeholder="禁用状态"
              disabled
              value="不可编辑"
              style="width: 240px;"
            ></ew-input>
            <ew-input
              placeholder="只读状态"
              readonly
              value="只读内容"
              style="width: 240px;"
            ></ew-input>
            <ew-input
              placeholder="小尺寸"
              size="small"
              style="width: 200px;"
            ></ew-input>
          `}
        />
      ),
      code: `<ew-input type="password" placeholder="请输入密码" show-password clearable></ew-input>
<ew-input placeholder="禁用状态" disabled value="不可编辑"></ew-input>
<ew-input placeholder="只读状态" readonly value="只读内容"></ew-input>
<ew-input placeholder="小尺寸" size="small"></ew-input>`
    }
  ],
  props: [
    { name: 'type', type: "'text' | 'password' | 'email' | 'number' | 'tel' | 'url'", default: "'text'", desc: { zh: '输入框类型' } },
    { name: 'placeholder', type: 'string', default: "''", desc: { zh: '占位提示文本' } },
    { name: 'value', type: 'string', default: "''", desc: { zh: '输入框的值' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'readonly', type: 'boolean', default: 'false', desc: { zh: '是否只读' } },
    { name: 'clearable', type: 'boolean', default: 'false', desc: { zh: '是否显示清除按钮' } },
    { name: 'show-password', type: 'boolean', default: 'false', desc: { zh: '是否显示密码切换按钮' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '输入框尺寸' } },
    { name: 'maxlength', type: 'number', desc: { zh: '最大输入长度' } },
    { name: 'minlength', type: 'number', desc: { zh: '最小输入长度' } },
    { name: 'autocomplete', type: 'string', default: "'off'", desc: { zh: '自动完成属性' } },
    { name: 'name', type: 'string', default: "''", desc: { zh: '原生输入框 name 属性' } }
  ],
  events: [
    { name: 'input', detail: 'string', desc: { zh: '输入时触发，detail 为当前输入值' } },
    { name: 'change', detail: 'string', desc: { zh: '值变化或清除时触发，detail 为当前输入值' } },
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
      desc: { zh: '通过 min / max / step 控制取值范围与步长，controls-position 控制按钮位置。' },
      demo: () => (
        <WaterDemo
          html={`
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
              controls-position="both"
            ></ew-input-number>
            <ew-input-number
              model-value="5"
              disabled
            ></ew-input-number>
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
<ew-input-number
  model-value="2.5"
  min="0"
  max="10"
  step="0.5"
  precision="1"
  controls-position="both"
></ew-input-number>
<ew-input-number model-value="5" disabled></ew-input-number>

<script>
  const number = document.querySelector('ew-input-number')
  number.addEventListener('change', (event) => {
    console.log('当前值：', event.detail)
  })
</script>`
    }
  ],
  props: [
    { name: 'model-value', type: 'number', desc: { zh: '当前数值' } },
    { name: 'min', type: 'number', default: '-Infinity', desc: { zh: '允许的最小值' } },
    { name: 'max', type: 'number', default: 'Infinity', desc: { zh: '允许的最大值' } },
    { name: 'step', type: 'number', default: '1', desc: { zh: '步进值' } },
    { name: 'step-strictly', type: 'boolean', default: 'false', desc: { zh: '是否只能输入 step 的倍数' } },
    { name: 'precision', type: 'number', desc: { zh: '数值精度（小数位数）' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '输入框尺寸' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用' } },
    { name: 'controls', type: 'boolean', default: 'true', desc: { zh: '是否显示增减按钮，设置为 "false" 关闭' } },
    { name: 'controls-position', type: "'right' | 'both'", default: "'right'", desc: { zh: '增减按钮位置' } },
    { name: 'name / label / form', type: 'string', desc: { zh: '原生表单相关属性' } },
    { name: 'placeholder', type: 'string', desc: { zh: '占位提示文本' } },
    { name: 'readonly', type: 'boolean', default: 'false', desc: { zh: '是否只读' } },
    { name: 'clearable', type: 'boolean', default: 'false', desc: { zh: '是否显示清除按钮' } },
    { name: 'autofocus', type: 'boolean', default: 'false', desc: { zh: '是否自动聚焦' } },
    { name: 'required', type: 'boolean', default: 'false', desc: { zh: '是否必填' } },
    { name: 'validate-event', type: 'boolean', default: 'true', desc: { zh: '是否触发表单校验事件' } },
    { name: 'debounce', type: 'number', default: '300', desc: { zh: '输入防抖时间（毫秒）' } }
  ],
  events: [
    { name: 'input', detail: 'number | null', desc: { zh: '输入过程中触发' } },
    { name: 'change', detail: 'number | null', desc: { zh: '值变化或清空时触发' } },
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
    }
  ],
  props: [
    { name: 'label', type: 'string', desc: { zh: '复选框文本标签（ew-checkbox / ew-checkbox-button）' } },
    { name: 'value', type: 'string | number | boolean', desc: { zh: '复选框对应的值' } },
    { name: 'model-value', type: 'boolean', default: 'false', desc: { zh: '是否选中（单个复选框）' } },
    { name: 'indeterminate', type: 'boolean', default: 'false', desc: { zh: '是否处于半选状态' } },
    { name: 'checked / default-checked', type: 'boolean', default: 'false', desc: { zh: '初始选中状态' } },
    { name: 'true-label / false-label', type: 'string | number', default: "'true' / 'false'", desc: { zh: '选中 / 未选中时对应的值' } },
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
    { name: 'change', detail: 'boolean | (string | number | boolean)[]', desc: { zh: '选中状态变化时触发' } },
    { name: 'input', detail: 'boolean | (string | number | boolean)[]', desc: { zh: '选中状态变化时触发' } },
    { name: 'focus', detail: 'FocusEvent', desc: { zh: '获得焦点时触发' } },
    { name: 'blur', detail: 'FocusEvent', desc: { zh: '失去焦点时触发' } }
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
    { name: '[group] selectAll()', desc: { zh: '全选所有选项' } }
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
    { name: 'change', detail: 'string | number | boolean', desc: { zh: '选中值变化时触发' } },
    { name: 'input', detail: 'string | number | boolean', desc: { zh: '选中值变化时触发' } },
    { name: 'focus', detail: 'FocusEvent', desc: { zh: '获得焦点时触发' } },
    { name: 'blur', detail: 'FocusEvent', desc: { zh: '失去焦点时触发' } }
  ],
  methods: [
    { name: 'setChecked(checked)', desc: { zh: '设置选中状态（单选框）' } },
    { name: 'getChecked()', desc: { zh: '获取选中状态' } },
    { name: 'getValue()', desc: { zh: '获取单选框对应的值' } },
    { name: '[group] setValue(value)', desc: { zh: '设置分组选中值' } },
    { name: '[group] getValue()', desc: { zh: '获取分组选中值' } }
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
    { name: 'teleported', type: 'boolean', default: 'false', desc: { zh: '下拉面板是否挂载到 body' } },
    { name: 'placement', type: "'top' | 'bottom'", default: "'bottom'", desc: { zh: '下拉面板弹出位置' } },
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

export default defineEntries([
  inputEntry,
  inputNumberEntry,
  checkboxEntry,
  radioEntry,
  selectEntry
])

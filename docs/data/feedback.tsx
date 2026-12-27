import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

const modalEntry: WaterDocEntry = {
  id: 'modal',
  group: 'feedback',
  name: { zh: 'Modal 弹窗' },
  desc: {
    zh: '模态对话框，用于承载需要用户关注或操作的内容，支持标题、底部操作按钮与多种关闭方式。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: '通过 model-value 控制显示隐藏，也可以调用 showModal() / hideModal() 方法。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button
              type="primary"
              onclick="document.getElementById('demo-modal-basic').showModal()"
            >打开弹窗</ew-button>
            <span class="water-demo__label" id="demo-modal-log">等待操作...</span>
            <ew-modal
              id="demo-modal-basic"
              title="提示"
              show-cancel-button
              show-confirm-button
            >
              <div style="line-height: 1.7;">
                这是一段弹窗内容，点击「确定」或「取消」按钮可以关闭弹窗，
                也可以通过右上角关闭按钮或点击遮罩关闭。
              </div>
            </ew-modal>
          `}
          setup={(root) => {
            const modal = root.querySelector('#demo-modal-basic')!
            const log = root.querySelector('#demo-modal-log')!
            const handlers: Array<[string, (event: Event) => void]> = [
              ['confirm', () => (log.textContent = '已点击确定')],
              ['cancel', () => (log.textContent = '已点击取消')],
              ['close', () => {
                if (!log.textContent || log.textContent.startsWith('已点击')) return
                log.textContent = '弹窗已关闭'
              }]
            ]
            handlers.forEach(([name, handler]) => modal.addEventListener(name, handler))
            return () => {
              handlers.forEach(([name, handler]) => modal.removeEventListener(name, handler))
            }
          }}
        />
      ),
      code: `<ew-button
  type="primary"
  onclick="document.getElementById('demo-modal-basic').showModal()"
>打开弹窗</ew-button>

<ew-modal
  id="demo-modal-basic"
  title="提示"
  show-cancel-button
  show-confirm-button
>
  这是一段弹窗内容
</ew-modal>

<script>
  const modal = document.getElementById('demo-modal-basic')
  modal.addEventListener('confirm', () => console.log('已点击确定'))
  modal.addEventListener('cancel', () => console.log('已点击取消'))
  modal.addEventListener('close', () => console.log('弹窗已关闭'))
</script>`
    },
    {
      title: { zh: '自定义按钮文案与宽度' },
      desc: { zh: '通过 width、top、cancel-button-text 与 confirm-button-text 自定义弹窗样式。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button
              type="danger"
              onclick="document.getElementById('demo-modal-danger').showModal()"
            >删除确认</ew-button>
            <ew-modal
              id="demo-modal-danger"
              title="删除确认"
              width="420px"
              top="20vh"
              show-cancel-button
              show-confirm-button
              cancel-button-text="再想想"
              confirm-button-text="确认删除"
              close-on-click-modal="false"
            >
              <div style="line-height: 1.7;">
                删除后数据无法恢复，确定要删除这条记录吗？
              </div>
            </ew-modal>
          `}
        />
      ),
      code: `<ew-button
  type="danger"
  onclick="document.getElementById('demo-modal-danger').showModal()"
>删除确认</ew-button>

<ew-modal
  id="demo-modal-danger"
  title="删除确认"
  width="420px"
  top="20vh"
  show-cancel-button
  show-confirm-button
  cancel-button-text="再想想"
  confirm-button-text="确认删除"
  close-on-click-modal="false"
>
  删除后数据无法恢复，确定要删除这条记录吗？
</ew-modal>`
    }
  ],
  props: [
    { name: 'model-value', type: 'boolean', default: 'false', desc: { zh: '是否显示弹窗' } },
    { name: 'title', type: 'string', default: "''", desc: { zh: '弹窗标题' } },
    { name: 'width', type: 'string | number', default: "'500px'", desc: { zh: '弹窗宽度' } },
    { name: 'top', type: 'string', default: "'15vh'", desc: { zh: '弹窗距顶部距离' } },
    { name: 'fullscreen', type: 'boolean', default: 'false', desc: { zh: '是否全屏显示' } },
    { name: 'center', type: 'boolean', default: 'false', desc: { zh: '标题与内容是否居中' } },
    { name: 'show-close', type: 'boolean', default: 'true', desc: { zh: '是否显示右上角关闭按钮' } },
    { name: 'show-cancel-button', type: 'boolean', default: 'false', desc: { zh: '是否显示取消按钮' } },
    { name: 'show-confirm-button', type: 'boolean', default: 'false', desc: { zh: '是否显示确定按钮' } },
    { name: 'cancel-button-text', type: 'string', default: "'取消'", desc: { zh: '取消按钮文案' } },
    { name: 'confirm-button-text', type: 'string', default: "'确定'", desc: { zh: '确定按钮文案' } },
    { name: 'close-on-click-modal', type: 'boolean', default: 'true', desc: { zh: '点击遮罩是否关闭弹窗' } },
    { name: 'close-on-press-escape', type: 'boolean', default: 'true', desc: { zh: '按下 Esc 是否关闭弹窗' } },
    { name: 'lock-scroll', type: 'boolean', default: 'true', desc: { zh: '打开弹窗时是否锁定页面滚动' } },
    { name: 'append-to-body', type: 'boolean', default: 'false', desc: { zh: '是否将弹窗追加到 body' } }
  ],
  events: [
    { name: 'confirm', desc: { zh: '点击确定按钮时触发' } },
    { name: 'cancel', desc: { zh: '点击取消按钮时触发' } },
    { name: 'close', desc: { zh: '弹窗关闭时触发' } },
    { name: 'update:model-value', detail: 'false', desc: { zh: '弹窗关闭时派发，用于双向绑定' } }
  ],
  methods: [
    { name: 'showModal()', desc: { zh: '打开弹窗' } },
    { name: 'hideModal()', desc: { zh: '关闭弹窗' } }
  ],
  slots: [{ name: 'default', desc: { zh: '弹窗内容' } }]
}

export default defineEntries([modalEntry])

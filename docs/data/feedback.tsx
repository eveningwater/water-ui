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
    },
    {
      title: { zh: '全屏与居中' },
      desc: {
        zh: 'fullscreen 让弹窗在视口中全屏展示；center 让标题、内容与底部按钮居中；top 控制弹窗距顶部距离。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button
              type="primary"
              plain
              onclick="document.getElementById('demo-modal-fullscreen').showModal()"
            >全屏弹窗</ew-button>
            <ew-button
              type="primary"
              plain
              onclick="document.getElementById('demo-modal-center').showModal()"
            >居中弹窗（top 10vh）</ew-button>
            <ew-modal
              id="demo-modal-fullscreen"
              title="全屏弹窗"
              fullscreen
              show-confirm-button
              confirm-button-text="关闭"
            >
              <div style="line-height: 1.7;">
                全屏模式下弹窗内容区占据视口的大部分空间，适合展示大段内容或表格。
              </div>
            </ew-modal>
            <ew-modal
              id="demo-modal-center"
              title="居中弹窗"
              width="460px"
              top="10vh"
              center
              show-cancel-button
              show-confirm-button
            >
              <div style="line-height: 1.7;">
                标题、内容与底部按钮均居中显示，弹窗距顶部 10vh。
              </div>
            </ew-modal>
          `}
        />
      ),
      code: `<ew-button onclick="document.getElementById('fullscreen-modal').showModal()">全屏弹窗</ew-button>
<ew-button onclick="document.getElementById('center-modal').showModal()">居中弹窗</ew-button>

<ew-modal id="fullscreen-modal" title="全屏弹窗" fullscreen show-confirm-button>
  全屏模式下的弹窗内容
</ew-modal>

<ew-modal id="center-modal" title="居中弹窗" width="460px" top="10vh" center
  show-cancel-button show-confirm-button>
  标题、内容与底部按钮均居中显示
</ew-modal>`
    },
    {
      title: { zh: '关闭方式控制' },
      desc: {
        zh: 'show-close="false" 隐藏关闭按钮，close-on-click-modal="false" 禁用遮罩关闭，close-on-press-escape="false" 禁用 Esc 关闭。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button
              type="primary"
              onclick="document.getElementById('demo-modal-close').showModal()"
            >打开（仅底部按钮可关闭）</ew-button>
            <span class="water-demo__label" id="demo-modal-close-log">等待操作...</span>
            <ew-modal
              id="demo-modal-close"
              title="关闭方式控制"
              width="420px"
              show-close="false"
              close-on-click-modal="false"
              close-on-press-escape="false"
              show-cancel-button
              show-confirm-button
              cancel-button-text="取消"
              confirm-button-text="知道了"
            >
              <div style="line-height: 1.7;">
                已关闭右上角按钮、遮罩点击与 Esc 关闭，只能通过底部按钮关闭。
              </div>
            </ew-modal>
          `}
          setup={(root) => {
            const modal = root.querySelector('#demo-modal-close')!
            const log = root.querySelector('#demo-modal-close-log')!
            const handlers: Array<[string, () => void]> = [
              ['cancel', () => (log.textContent = '已点击取消')],
              ['confirm', () => (log.textContent = '已点击知道了')],
              ['close', () => (log.textContent = '弹窗已关闭')]
            ]
            handlers.forEach(([name, handler]) => modal.addEventListener(name, handler))
            return () => {
              handlers.forEach(([name, handler]) => modal.removeEventListener(name, handler))
            }
          }}
        />
      ),
      code: `<ew-modal
  id="close-control-modal"
  title="关闭方式控制"
  show-close="false"
  close-on-click-modal="false"
  close-on-press-escape="false"
  show-cancel-button
  show-confirm-button
>
  只能通过底部按钮关闭
</ew-modal>

<script>
  const modal = document.getElementById('close-control-modal')
  modal.addEventListener('close', () => console.log('弹窗已关闭'))
</script>`
    },
    {
      title: { zh: 'append-to-body 与滚动锁定' },
      desc: {
        zh: 'append-to-body 将弹窗宿主挂载到 body，避免父级层叠上下文影响；lock-scroll="false" 可关闭页面滚动锁定；关闭时派发 update:model-value 事件。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-button id="demo-modal-body-btn" type="primary" plain>打开弹窗</ew-button>
            <span class="water-demo__label" id="demo-modal-body-log">尚未打开</span>
            <ew-modal
              id="demo-modal-body"
              title="append-to-body"
              width="420px"
              append-to-body
              lock-scroll="false"
              show-confirm-button
              confirm-button-text="好"
            >
              <div style="line-height: 1.7;">
                弹窗宿主会被挂载到 document.body，同时不会锁定页面滚动。
              </div>
            </ew-modal>
          `}
          setup={(root) => {
            const button = root.querySelector('#demo-modal-body-btn')!
            const modal = root.querySelector('#demo-modal-body') as HTMLElement & {
              showModal?: () => void
            }
            const log = root.querySelector('#demo-modal-body-log')!
            let lastEvent = '尚未打开'

            const updateLog = () => {
              log.textContent = `${lastEvent}；宿主父节点：${
                modal.parentElement?.tagName ?? '-'
              }；body overflow：${document.body.style.overflow || '默认'}`
            }

            const onOpen = () => {
              modal.showModal?.()
              setTimeout(updateLog, 0)
            }
            const onClose = () => setTimeout(updateLog, 0)
            const onUpdate = (event: Event) => {
              lastEvent = `update:model-value → ${(event as CustomEvent).detail}`
              updateLog()
            }

            button.addEventListener('click', onOpen)
            modal.addEventListener('close', onClose)
            modal.addEventListener('update:model-value', onUpdate)

            return () => {
              button.removeEventListener('click', onOpen)
              modal.removeEventListener('close', onClose)
              modal.removeEventListener('update:model-value', onUpdate)
            }
          }}
        />
      ),
      code: `<ew-modal
  id="body-modal"
  title="append-to-body"
  append-to-body
  lock-scroll="false"
  show-confirm-button
>
  弹窗宿主会被挂载到 document.body
</ew-modal>

<script>
  const modal = document.getElementById('body-modal')
  modal.addEventListener('update:model-value', (event) => {
    console.log('model-value 更新为：', event.detail)
  })
</script>`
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

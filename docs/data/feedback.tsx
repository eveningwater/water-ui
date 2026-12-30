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

const tooltipEntry: WaterDocEntry = {
  id: 'tooltip',
  group: 'feedback',
  name: { zh: 'Tooltip 文字提示' },
  desc: {
    zh: '用于在鼠标悬停、点击或聚焦时展示简短的提示信息，支持 12 个方向、暗色/浅色效果与自定义内容。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: '通过 content 设置提示文字，默认插槽为触发元素；也可以使用 content 插槽自定义提示内容，并监听 show / hide 事件。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-tooltip id="demo-tooltip-basic" content="这是一段提示文字">
              <ew-button>悬停查看提示</ew-button>
            </ew-tooltip>
            <ew-tooltip content="支持 content 插槽自定义内容">
              <ew-button plain>自定义内容</ew-button>
              <span slot="content">支持 <strong>富文本</strong> 内容</span>
            </ew-tooltip>
            <span class="water-demo__label" id="demo-tooltip-log">等待显示...</span>
          `}
          setup={(root) => {
            const tooltip = root.querySelector('#demo-tooltip-basic')!
            const log = root.querySelector('#demo-tooltip-log')!
            const onShow = (event: Event) => {
              const detail = (event as CustomEvent).detail
              log.textContent = `显示：placement = ${detail.placement}`
            }
            const onHide = () => {
              log.textContent = '隐藏'
            }
            tooltip.addEventListener('show', onShow)
            tooltip.addEventListener('hide', onHide)
            return () => {
              tooltip.removeEventListener('show', onShow)
              tooltip.removeEventListener('hide', onHide)
            }
          }}
        />
      ),
      code: `<ew-tooltip content="这是一段提示文字">
  <ew-button>悬停查看提示</ew-button>
</ew-tooltip>

<ew-tooltip content="默认内容">
  <ew-button>自定义内容</ew-button>
  <span slot="content">支持 <strong>富文本</strong> 内容</span>
</ew-tooltip>

<script>
  const tooltip = document.querySelector('ew-tooltip')
  tooltip.addEventListener('show', (event) => {
    console.log('placement：', event.detail.placement)
  })
  tooltip.addEventListener('hide', () => console.log('隐藏'))
</script>`
    },
    {
      title: { zh: '不同位置' },
      desc: {
        zh: 'placement 支持 top / bottom / left / right 及其 -start / -end 变体，空间不足时会自动翻转到另一侧。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <div class="water-demo-row" style="flex-wrap: wrap; gap: 8px;">
              ${[
                'top-start',
                'top',
                'top-end',
                'left-start',
                'left',
                'left-end',
                'right-start',
                'right',
                'right-end',
                'bottom-start',
                'bottom',
                'bottom-end'
              ]
                .map(
                  (placement) => `
                <ew-tooltip content="${placement}" placement="${placement}">
                  <ew-button size="small" plain>${placement}</ew-button>
                </ew-tooltip>`
                )
                .join('')}
            </div>
          `}
        />
      ),
      code: `<ew-tooltip content="顶部" placement="top">
  <ew-button>top</ew-button>
</ew-tooltip>

<ew-tooltip content="右侧起点" placement="right-start">
  <ew-button>right-start</ew-button>
</ew-tooltip>

<ew-tooltip content="底部终点" placement="bottom-end">
  <ew-button>bottom-end</ew-button>
</ew-tooltip>`
    },
    {
      title: { zh: '暗色与浅色效果' },
      desc: {
        zh: 'effect 支持 dark 与 light，配合 max-width 控制长文本换行宽度。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-tooltip content="暗色效果下的一段较长的提示文字，超出最大宽度会自动换行。" placement="top">
              <ew-button>暗色效果</ew-button>
            </ew-tooltip>
            <ew-tooltip
              effect="light"
              max-width="220"
              content="浅色效果下的一段较长的提示文字，超出最大宽度会自动换行。"
              placement="bottom"
            >
              <ew-button plain>浅色效果</ew-button>
            </ew-tooltip>
          `}
        />
      ),
      code: `<ew-tooltip content="暗色效果的提示文字" placement="top">
  <ew-button>暗色效果</ew-button>
</ew-tooltip>

<ew-tooltip effect="light" max-width="220" content="浅色效果的提示文字">
  <ew-button>浅色效果</ew-button>
</ew-tooltip>`
    },
    {
      title: { zh: '触发方式' },
      desc: {
        zh: 'trigger 支持 hover / click / focus / manual，manual 模式下通过 show() / hide() 方法控制。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row" style="flex-wrap: wrap;">
              <ew-tooltip content="鼠标悬停触发" placement="top">
                <ew-button>hover</ew-button>
              </ew-tooltip>
              <ew-tooltip content="点击触发，再次点击或点击外部关闭" trigger="click" placement="top">
                <ew-button>click</ew-button>
              </ew-tooltip>
              <ew-tooltip content="聚焦触发" trigger="focus" placement="top">
                <ew-input placeholder="聚焦查看提示" style="width: 160px;"></ew-input>
              </ew-tooltip>
              <ew-tooltip id="demo-tooltip-manual" content="由方法控制显示" trigger="manual" placement="top">
                <ew-button>manual</ew-button>
              </ew-tooltip>
              <ew-button
                size="small"
                onclick="document.getElementById('demo-tooltip-manual').show()"
              >show()</ew-button>
              <ew-button
                size="small"
                onclick="document.getElementById('demo-tooltip-manual').hide()"
              >hide()</ew-button>
            </div>
          `}
        />
      ),
      code: `<ew-tooltip content="点击触发" trigger="click">
  <ew-button>click</ew-button>
</ew-tooltip>

<ew-tooltip content="聚焦触发" trigger="focus">
  <ew-input placeholder="聚焦查看提示"></ew-input>
</ew-tooltip>

<ew-tooltip id="manual-tooltip" content="由方法控制" trigger="manual">
  <ew-button>manual</ew-button>
</ew-tooltip>

<script>
  document.querySelector('#manual-tooltip').show()
  document.querySelector('#manual-tooltip').hide()
</script>`
    },
    {
      title: { zh: '延迟、偏移与禁用' },
      desc: {
        zh: 'show-after / hide-after 控制显示与隐藏延迟，offset 调整与触发元素的距离，disabled 禁用提示。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-tooltip
              content="延迟 300ms 显示，500ms 后隐藏"
              show-after="300"
              hide-after="500"
              placement="top"
            >
              <ew-button>延迟显示</ew-button>
            </ew-tooltip>
            <ew-tooltip content="与触发元素相距 16px" offset="16" placement="top">
              <ew-button plain>offset 16</ew-button>
            </ew-tooltip>
            <ew-tooltip content="不会显示的提示" disabled>
              <ew-button disabled>禁用提示</ew-button>
            </ew-tooltip>
          `}
        />
      ),
      code: `<ew-tooltip content="延迟显示" show-after="300" hide-after="500">
  <ew-button>延迟显示</ew-button>
</ew-tooltip>

<ew-tooltip content="与触发元素相距 16px" offset="16">
  <ew-button>offset 16</ew-button>
</ew-tooltip>

<ew-tooltip content="不会显示" disabled>
  <ew-button disabled>禁用提示</ew-button>
</ew-tooltip>`
    }
  ],
  props: [
    { name: 'content', type: 'string', default: "''", desc: { zh: '提示内容，content 插槽优先' } },
    {
      name: 'placement',
      type: 'top | top-start | top-end | bottom | bottom-start | bottom-end | left | left-start | left-end | right | right-start | right-end',
      default: "'bottom'",
      desc: { zh: '提示出现的位置，空间不足时自动翻转' }
    },
    { name: 'effect', type: "'dark' | 'light'", default: "'dark'", desc: { zh: '提示的明暗效果' } },
    {
      name: 'trigger',
      type: "'hover' | 'click' | 'focus' | 'manual'",
      default: "'hover'",
      desc: { zh: '触发显示的方式' }
    },
    { name: 'offset', type: 'number', default: '8', desc: { zh: '提示与触发元素的间距（px）' } },
    { name: 'show-after', type: 'number', default: '0', desc: { zh: '显示延迟（ms）' } },
    { name: 'hide-after', type: 'number', default: '200', desc: { zh: '隐藏延迟（ms）' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用提示' } },
    { name: 'max-width', type: 'string | number', default: '320px', desc: { zh: '提示内容最大宽度，数字按 px 处理' } },
    { name: 'visible', type: 'boolean', default: 'false', desc: { zh: '是否显示提示，可配合 update:visible 双向绑定' } }
  ],
  events: [
    { name: 'show', detail: '{ placement }', desc: { zh: '提示显示时触发' } },
    { name: 'hide', detail: '{ placement }', desc: { zh: '提示隐藏时触发' } },
    { name: 'update:visible', detail: 'boolean', desc: { zh: '显示状态变化时派发，用于双向绑定' } }
  ],
  methods: [
    { name: 'show()', desc: { zh: '显示提示' } },
    { name: 'hide()', desc: { zh: '隐藏提示' } },
    { name: 'update()', desc: { zh: '重新计算提示位置' } }
  ],
  slots: [
    { name: 'default', desc: { zh: '触发提示的元素' } },
    { name: 'content', desc: { zh: '自定义提示内容，优先级高于 content 属性' } }
  ]
}

const alertEntry: WaterDocEntry = {
  id: 'alert',
  group: 'feedback',
  name: { zh: 'Alert 提示' },
  desc: {
    zh: '用于页面中展示重要的提示信息，支持四种类型、深浅两种主题、图标、描述文案与关闭操作。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 type 设置提示类型，可选 success、info、warning、error。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-alert title="这是一条成功提示" type="success"></ew-alert>
            <ew-alert title="这是一条普通提示" type="info"></ew-alert>
            <ew-alert title="这是一条警告提示" type="warning"></ew-alert>
            <ew-alert title="这是一条错误提示" type="error"></ew-alert>
          `}
        />
      ),
      code: `<ew-alert title="这是一条成功提示" type="success"></ew-alert>
<ew-alert title="这是一条普通提示" type="info"></ew-alert>
<ew-alert title="这是一条警告提示" type="warning"></ew-alert>
<ew-alert title="这是一条错误提示" type="error"></ew-alert>`
    },
    {
      title: { zh: '主题' },
      desc: { zh: 'effect 为 dark 时使用深色背景，适合需要更强调的场景。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-alert title="浅色主题（默认）" type="success"></ew-alert>
            <ew-alert title="深色主题" type="success" effect="dark"></ew-alert>
            <ew-alert title="深色警告" type="warning" effect="dark"></ew-alert>
          `}
        />
      ),
      code: `<ew-alert title="浅色主题（默认）" type="success"></ew-alert>
<ew-alert title="深色主题" type="success" effect="dark"></ew-alert>`
    },
    {
      title: { zh: '显示图标' },
      desc: { zh: '设置 show-icon 后会在左侧显示当前类型对应的图标。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-alert title="带图标的成功提示" type="success" show-icon></ew-alert>
            <ew-alert title="带图标的警告提示" type="warning" show-icon></ew-alert>
            <ew-alert title="带图标的错误提示" type="error" show-icon effect="dark"></ew-alert>
          `}
        />
      ),
      code: `<ew-alert title="带图标的成功提示" type="success" show-icon></ew-alert>`
    },
    {
      title: { zh: '带描述文案' },
      desc: { zh: 'description 用于补充说明，也可以用默认插槽传入更复杂的内容。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-alert
              title="配置已保存"
              type="success"
              show-icon
              description="新的主题配置已生效，刷新页面后仍然保持。"
            ></ew-alert>
            <ew-alert title="发布前请检查" type="warning" show-icon>
              当前表单还有 2 个字段未填写，建议补全后再提交。
            </ew-alert>
          `}
        />
      ),
      code: `<ew-alert
  title="配置已保存"
  type="success"
  show-icon
  description="新的主题配置已生效，刷新页面后仍然保持。"
></ew-alert>

<!-- 默认插槽作为描述 -->
<ew-alert title="发布前请检查" type="warning" show-icon>
  当前表单还有 2 个字段未填写。
</ew-alert>`
    },
    {
      title: { zh: '可关闭' },
      desc: {
        zh: '设置 closable 显示关闭按钮，关闭后派发 close 事件；close-text 可以把图标换成文案。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-alert
              id="demo-alert-closable"
              title="可关闭提示"
              description="点击右侧关闭按钮可以关闭本条提示。"
              type="info"
              show-icon
              closable
            ></ew-alert>
            <ew-alert
              id="demo-alert-close-text"
              title="自定义关闭文案"
              type="warning"
              closable
              close-text="知道了"
            ></ew-alert>
            <div class="water-demo-row">
              <ew-button size="small" id="demo-alert-reset">重新显示</ew-button>
              <span class="water-demo__label" id="demo-alert-log">提示：未关闭</span>
            </div>
          `}
          setup={(root) => {
            const first = root.querySelector('#demo-alert-closable') as HTMLElement
            const second = root.querySelector('#demo-alert-close-text') as HTMLElement
            const reset = root.querySelector('#demo-alert-reset') as HTMLElement
            const log = root.querySelector('#demo-alert-log') as HTMLElement

            const onClose = (event: Event) => {
              const detail = (event as CustomEvent).detail
              log.textContent = `已关闭：${detail?.title || ''}`
            }
            const onReset = () => {
              ;(first as any).open()
              ;(second as any).open()
              log.textContent = '提示：已重新显示'
            }

            first.addEventListener('close', onClose)
            second.addEventListener('close', onClose)
            reset.addEventListener('click', onReset)

            return () => {
              first.removeEventListener('close', onClose)
              second.removeEventListener('close', onClose)
              reset.removeEventListener('click', onReset)
            }
          }}
        />
      ),
      code: `<ew-alert title="可关闭提示" type="info" show-icon closable></ew-alert>
<ew-alert title="自定义关闭文案" type="warning" closable close-text="知道了"></ew-alert>

<script>
  const alert = document.querySelector('ew-alert')
  alert.addEventListener('close', (event) => {
    console.log('已关闭：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '内容居中' },
      desc: { zh: '设置 center 让标题与描述居中展示，常用于页面顶部的整体提示。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-alert
              title="系统将于今晚 23:00 进行维护"
              type="warning"
              show-icon
              center
              style="width: 100%;"
            ></ew-alert>
          `}
        />
      ),
      code: `<ew-alert
  title="系统将于今晚 23:00 进行维护"
  type="warning"
  show-icon
  center
></ew-alert>`
    }
  ],
  props: [
    { name: 'title', type: 'string', desc: { zh: '标题文本，也可以用 slot="title" 自定义' } },
    { name: 'description', type: 'string', desc: { zh: '描述文本，也可以使用默认插槽' } },
    {
      name: 'type',
      type: "'success' | 'info' | 'warning' | 'error' | 'danger'",
      default: "'info'",
      desc: { zh: '提示类型，danger 是 error 的别名' }
    },
    {
      name: 'effect',
      type: "'light' | 'dark'",
      default: "'light'",
      desc: { zh: '主题，dark 使用类型主色的深色背景' }
    },
    { name: 'closable', type: 'boolean', default: 'false', desc: { zh: '是否显示关闭按钮' } },
    { name: 'close-text', type: 'string', desc: { zh: '关闭按钮文案，设置后替换关闭图标' } },
    { name: 'show-icon', type: 'boolean', default: 'false', desc: { zh: '是否显示类型图标' } },
    { name: 'center', type: 'boolean', default: 'false', desc: { zh: '内容是否居中' } }
  ],
  events: [
    { name: 'close', detail: '{ type, title }', desc: { zh: '关闭提示后触发，detail 为当前提示信息' } },
    { name: 'open', detail: '{ type }', desc: { zh: '调用 open 重新显示后触发' } }
  ],
  methods: [
    { name: 'close()', desc: { zh: '关闭提示并派发 close 事件，已关闭时不会重复派发' } },
    { name: 'open()', desc: { zh: '重新显示提示并派发 open 事件' } },
    { name: 'getVisible()', desc: { zh: '获取当前显示状态' } },
    { name: 'setVisible(visible)', desc: { zh: '设置显示状态，等价于 open / close' } }
  ],
  slots: [
    { name: 'default', desc: { zh: '描述内容，未提供时使用 description 属性' } },
    { name: 'title', desc: { zh: '标题内容，未提供时使用 title 属性' } }
  ]
}

const progressEntry: WaterDocEntry = {
  id: 'progress',
  group: 'feedback',
  name: { zh: 'Progress 进度条' },
  desc: {
    zh: '用于展示任务进度，支持条形与环形、状态色、条纹动画与自定义文字，可通过 getPercentage / setPercentage 读取和修改进度。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: 'percentage 取值 0 - 100，超出范围会自动裁剪，默认在右侧显示百分比文字。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-progress percentage="0" style="width: 100%;"></ew-progress>
            <ew-progress percentage="30" style="width: 100%;"></ew-progress>
            <ew-progress percentage="70" style="width: 100%;"></ew-progress>
            <ew-progress percentage="100" style="width: 100%;"></ew-progress>
          `}
        />
      ),
      code: `<ew-progress percentage="30"></ew-progress>
<ew-progress percentage="70"></ew-progress>
<ew-progress percentage="100"></ew-progress>`
    },
    {
      title: { zh: '线宽与内部文字' },
      desc: {
        zh: 'stroke-width 控制进度条高度；text-inside 会把百分比放进进度条内部，适合较粗的进度条。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-progress percentage="45" stroke-width="4" style="width: 100%;"></ew-progress>
            <ew-progress percentage="60" stroke-width="12" style="width: 100%;"></ew-progress>
            <ew-progress percentage="72" stroke-width="22" text-inside style="width: 100%;"></ew-progress>
          `}
        />
      ),
      code: `<ew-progress percentage="45" stroke-width="4"></ew-progress>
<ew-progress percentage="60" stroke-width="12"></ew-progress>
<ew-progress percentage="72" stroke-width="22" text-inside></ew-progress>`
    },
    {
      title: { zh: '状态与自定义颜色' },
      desc: {
        zh: 'status 会同时改变进度条颜色并把百分比换成状态图标；color 可以指定任意颜色，渐变可通过 --ew-progress-color 自定义属性设置。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-progress percentage="100" status="success" style="width: 100%;"></ew-progress>
            <ew-progress percentage="60" status="warning" style="width: 100%;"></ew-progress>
            <ew-progress percentage="30" status="danger" style="width: 100%;"></ew-progress>
            <ew-progress percentage="80" color="#8b5cf6" style="width: 100%;"></ew-progress>
            <ew-progress
              percentage="55"
              style="width: 100%; --ew-progress-color: linear-gradient(90deg, #38bdf8, #6366f1);"
            ></ew-progress>
          `}
        />
      ),
      code: `<ew-progress percentage="100" status="success"></ew-progress>
<ew-progress percentage="60" status="warning"></ew-progress>
<ew-progress percentage="30" status="danger"></ew-progress>
<ew-progress percentage="80" color="#8b5cf6"></ew-progress>

<!-- 渐变通过自定义属性设置 -->
<ew-progress
  percentage="55"
  style="--ew-progress-color: linear-gradient(90deg, #38bdf8, #6366f1);"
></ew-progress>`
    },
    {
      title: { zh: '条纹动画' },
      desc: { zh: 'striped 显示条纹，配合 striped-flow 让条纹滚动，常用于表示进行中的任务。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-progress percentage="50" stroke-width="12" striped style="width: 100%;"></ew-progress>
            <ew-progress
              percentage="70"
              stroke-width="12"
              striped
              striped-flow
              style="width: 100%;"
            ></ew-progress>
          `}
        />
      ),
      code: `<ew-progress percentage="50" stroke-width="12" striped></ew-progress>
<ew-progress percentage="70" stroke-width="12" striped striped-flow></ew-progress>`
    },
    {
      title: { zh: '环形进度条' },
      desc: {
        zh: 'type="circle" 渲染环形进度条，百分比文字显示在圆环中心，圆环直径可以通过 --ew-progress-circle-size 调整。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-progress percentage="25" type="circle"></ew-progress>
            <ew-progress percentage="60" type="circle" status="warning"></ew-progress>
            <ew-progress percentage="100" type="circle" status="success"></ew-progress>
            <ew-progress
              percentage="80"
              type="circle"
              stroke-width="4"
              style="--ew-progress-circle-size: 72px;"
            ></ew-progress>
          `}
        />
      ),
      code: `<ew-progress percentage="25" type="circle"></ew-progress>
<ew-progress percentage="60" type="circle" status="warning"></ew-progress>
<ew-progress percentage="100" type="circle" status="success"></ew-progress>

<!-- 通过自定义属性调整圆环尺寸 -->
<ew-progress
  percentage="80"
  type="circle"
  stroke-width="4"
  style="--ew-progress-circle-size: 72px;"
></ew-progress>`
    },
    {
      title: { zh: '动态进度与自定义文字' },
      desc: {
        zh: '调用 setPercentage 修改进度；通过 format 属性传入函数可以自定义文字，例如展示已完成数量。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-progress id="demo-progress-dynamic" percentage="0" style="width: 100%;"></ew-progress>
            <div class="water-demo-row">
              <ew-button size="small" type="primary" id="demo-progress-add">增加 20%</ew-button>
              <ew-button size="small" id="demo-progress-reset">重置</ew-button>
              <span class="water-demo__label" id="demo-progress-log">当前进度：0%</span>
            </div>
            <ew-progress id="demo-progress-format" percentage="60" style="width: 100%;"></ew-progress>
          `}
          setup={(root) => {
            const bar = root.querySelector('#demo-progress-dynamic') as HTMLElement & {
              getPercentage: () => number
              setPercentage: (value: number) => void
            }
            const formatted = root.querySelector('#demo-progress-format') as HTMLElement & {
              format?: (percentage: number) => string
            }
            const add = root.querySelector('#demo-progress-add') as HTMLElement
            const reset = root.querySelector('#demo-progress-reset') as HTMLElement
            const log = root.querySelector('#demo-progress-log') as HTMLElement

            // 用 total 模拟「已完成 3 / 5 步」这类业务文案
            let total = 5
            formatted.format = (percentage) => `已完成 ${Math.round((percentage / 100) * total)}/${total}`

            const syncLog = () => {
              log.textContent = `当前进度：${bar.getPercentage()}%`
            }
            const onAdd = () => {
              bar.setPercentage(bar.getPercentage() + 20)
              syncLog()
            }
            const onReset = () => {
              bar.setPercentage(0)
              syncLog()
            }

            add.addEventListener('click', onAdd)
            reset.addEventListener('click', onReset)

            return () => {
              add.removeEventListener('click', onAdd)
              reset.removeEventListener('click', onReset)
              formatted.format = undefined
            }
          }}
        />
      ),
      code: `<ew-progress id="progress" percentage="0"></ew-progress>
<ew-button id="add">增加 20%</ew-button>

<ew-progress id="progress-format" percentage="60"></ew-progress>

<script>
  const progress = document.getElementById('progress')
  document.getElementById('add').addEventListener('click', () => {
    progress.setPercentage(progress.getPercentage() + 20)
  })

  // 自定义百分比文字
  const formatted = document.getElementById('progress-format')
  formatted.format = (percentage) => \`已完成 \${Math.round((percentage / 100) * 5)}/5\`
</script>`
    }
  ],
  props: [
    {
      name: 'percentage',
      type: 'number',
      default: '0',
      desc: { zh: '百分比，取值 0 - 100，超出范围会被裁剪' }
    },
    {
      name: 'type',
      type: "'line' | 'circle'",
      default: "'line'",
      desc: { zh: '展示类型，line 为条形，circle 为环形' }
    },
    {
      name: 'status',
      type: "'success' | 'warning' | 'danger'",
      desc: { zh: '状态色，设置后覆盖默认颜色并显示对应状态图标' }
    },
    { name: 'color', type: 'string', desc: { zh: '自定义颜色，渐变请使用 --ew-progress-color' } },
    { name: 'stroke-width', type: 'number', default: '6', desc: { zh: '进度条线宽，单位 px' } },
    { name: 'show-text', type: 'boolean', default: 'true', desc: { zh: '是否显示百分比文字' } },
    {
      name: 'text-inside',
      type: 'boolean',
      default: 'false',
      desc: { zh: '百分比文字是否放在进度条内部，仅 line 类型有效' }
    },
    { name: 'striped', type: 'boolean', default: 'false', desc: { zh: '是否显示条纹效果' } },
    {
      name: 'striped-flow',
      type: 'boolean',
      default: 'false',
      desc: { zh: '条纹是否流动，需要同时开启 striped' }
    }
  ],
  methods: [
    { name: 'getPercentage()', desc: { zh: '获取当前百分比（已裁剪到 0 - 100）' } },
    { name: 'setPercentage(percentage)', desc: { zh: '设置百分比，等价于修改 percentage 属性' } },
    {
      name: 'format',
      desc: { zh: '函数属性，用于自定义百分比文字，传入 undefined 恢复默认格式' }
    }
  ]
}

const resultEntry: WaterDocEntry = {
  id: 'result',
  group: 'feedback',
  name: { zh: 'Result 结果页' },
  desc: {
    zh: '用于反馈一系列操作任务的处理结果，内置成功、警告、信息、错误四种状态图标，支持标题、副标题与操作区插槽。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: '通过 icon 设置结果状态，可选 success、warning、info、error，图标颜色跟随状态对应的主题色。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-result
              icon="success"
              title="支付成功"
              sub-title="订单号 202312300001，预计 3 个工作日内发货。"
              style="width: 100%;"
            ></ew-result>
            <ew-result
              icon="warning"
              title="有风险操作"
              sub-title="请确认当前账号已开启二次验证后再继续。"
              style="width: 100%;"
            ></ew-result>
            <ew-result
              icon="info"
              title="暂无权限"
              sub-title="请联系管理员开通对应的数据查看权限。"
              style="width: 100%;"
            ></ew-result>
            <ew-result
              icon="error"
              title="提交失败"
              sub-title="网络异常，请检查网络后重试。"
              style="width: 100%;"
            ></ew-result>
          `}
        />
      ),
      code: `<ew-result icon="success" title="支付成功" sub-title="订单号 202312300001"></ew-result>
<ew-result icon="warning" title="有风险操作" sub-title="请先开启二次验证"></ew-result>
<ew-result icon="info" title="暂无权限" sub-title="请联系管理员开通权限"></ew-result>
<ew-result icon="error" title="提交失败" sub-title="网络异常，请稍后重试"></ew-result>`
    },
    {
      title: { zh: '自定义图标' },
      desc: {
        zh: '通过 icon 插槽替换内置图标，图标容器尺寸由 --ew-result-icon-size 控制，默认 64px。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-result title="已加入收藏" sub-title="可以在个人中心的收藏列表查看。" style="width: 100%;">
              <span
                slot="icon"
                style="display: inline-flex; width: 64px; height: 64px; color: #8b5cf6;"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" style="width: 100%; height: 100%;">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              </span>
            </ew-result>
          `}
        />
      ),
      code: `<ew-result title="已加入收藏" sub-title="可以在个人中心的收藏列表查看。">
  <span slot="icon" style="display: inline-flex; width: 64px; height: 64px; color: #8b5cf6;">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  </span>
</ew-result>`
    },
    {
      title: { zh: '标题与副标题插槽' },
      desc: {
        zh: 'title、sub-title 插槽支持富文本，未提供插槽时使用同名属性作为默认内容。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-result icon="success" style="width: 100%;">
              <strong slot="title">发布成功</strong>
              <span slot="sub-title">
                版本 <strong>0.0.44</strong> 已发布，可前往
                <ew-link type="primary" href="#/components/result">发布记录</ew-link>
                查看详情。
              </span>
            </ew-result>
          `}
        />
      ),
      code: `<ew-result icon="success">
  <strong slot="title">发布成功</strong>
  <span slot="sub-title">
    版本 <strong>0.0.44</strong> 已发布，可前往发布记录查看详情。
  </span>
</ew-result>`
    },
    {
      title: { zh: '操作区' },
      desc: {
        zh: 'extra 插槽用于放置操作按钮，只有插槽存在内容时才会展示操作区。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-result
              icon="error"
              title="订单支付失败"
              sub-title="银行卡余额不足，请更换支付方式后重试。"
              style="width: 100%;"
            >
              <div slot="extra" style="display: flex; gap: 8px; justify-content: center;">
                <ew-button id="demo-result-retry" type="primary" size="small">重新支付</ew-button>
                <ew-button id="demo-result-back" size="small">返回订单</ew-button>
              </div>
            </ew-result>
            <span class="water-demo__label" id="demo-result-log">等待操作...</span>
          `}
          setup={(root) => {
            const retry = root.querySelector('#demo-result-retry') as HTMLElement
            const back = root.querySelector('#demo-result-back') as HTMLElement
            const log = root.querySelector('#demo-result-log') as HTMLElement

            const onRetry = () => {
              log.textContent = '已点击「重新支付」'
            }
            const onBack = () => {
              log.textContent = '已点击「返回订单」'
            }

            retry.addEventListener('click', onRetry)
            back.addEventListener('click', onBack)

            return () => {
              retry.removeEventListener('click', onRetry)
              back.removeEventListener('click', onBack)
            }
          }}
        />
      ),
      code: `<ew-result icon="error" title="订单支付失败" sub-title="银行卡余额不足">
  <div slot="extra" style="display: flex; gap: 8px; justify-content: center;">
    <ew-button type="primary" size="small">重新支付</ew-button>
    <ew-button size="small">返回订单</ew-button>
  </div>
</ew-result>`
    },
    {
      title: { zh: '动态切换状态' },
      desc: {
        zh: '修改 icon 属性即可切换状态，图标、图标颜色与无障碍角色会同步更新。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-button size="small" data-icon="success">success</ew-button>
              <ew-button size="small" data-icon="warning">warning</ew-button>
              <ew-button size="small" data-icon="info">info</ew-button>
              <ew-button size="small" data-icon="error">error</ew-button>
            </div>
            <ew-result
              id="demo-result-dynamic"
              icon="info"
              title="等待操作"
              sub-title="点击上方按钮切换结果状态。"
              style="width: 100%;"
            ></ew-result>
          `}
          setup={(root) => {
            const element = root.querySelector('#demo-result-dynamic') as HTMLElement
            const buttons = Array.from(root.querySelectorAll('[data-icon]')) as HTMLElement[]

            const onClick = (event: Event) => {
              const icon = (event.currentTarget as HTMLElement).dataset.icon
              if (!icon) return
              element.setAttribute('icon', icon)
            }

            buttons.forEach((button) => button.addEventListener('click', onClick))

            return () => {
              buttons.forEach((button) => button.removeEventListener('click', onClick))
            }
          }}
        />
      ),
      code: `<ew-result id="result" icon="info" title="等待操作"></ew-result>

<script>
  const result = document.getElementById('result')
  result.setAttribute('icon', 'success')
  result.setAttribute('title', '操作成功')
</script>`
    }
  ],
  props: [
    {
      name: 'icon',
      type: "'success' | 'warning' | 'info' | 'error'",
      default: "'info'",
      desc: { zh: '结果状态，决定内置图标与图标颜色' }
    },
    { name: 'title', type: 'string', desc: { zh: '标题文本，也可以用 slot="title" 自定义' } },
    { name: 'sub-title', type: 'string', desc: { zh: '副标题文本，也可以用 slot="sub-title" 自定义' } }
  ],
  slots: [
    { name: 'icon', desc: { zh: '自定义图标，设置后覆盖内置图标' } },
    { name: 'title', desc: { zh: '标题内容，优先级高于 title 属性' } },
    { name: 'sub-title', desc: { zh: '副标题内容，优先级高于 sub-title 属性' } },
    { name: 'extra', desc: { zh: '操作区内容，未提供时整个区域隐藏' } }
  ]
}

const loadingEntry: WaterDocEntry = {
  id: 'loading',
  group: 'feedback',
  name: { zh: 'Loading 加载' },
  desc: {
    zh: '用于在数据加载时展示过渡效果，可包裹任意内容作为局部遮罩，也支持全屏加载、自定义文案、尺寸与旋转图标。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: '默认处于加载中，在内容上方展示遮罩；通过 setLoading(false) 或 loading="false" 结束加载。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-loading id="demo-loading-basic" text="正在加载数据...">
              <div
                style="box-sizing: border-box; width: 320px; padding: 20px; border: 1px solid var(--ew-border-color, #e2e8f0); border-radius: 8px;"
              >
                <strong>订单概览</strong>
                <p style="margin: 8px 0 0;">今日新增订单 128 笔，成交金额 ¥ 32,480。</p>
              </div>
            </ew-loading>
            <div class="water-demo-row">
              <ew-button size="small" id="demo-loading-toggle">切换加载状态</ew-button>
              <span class="water-demo__label" id="demo-loading-log">当前：加载中</span>
            </div>
          `}
          setup={(root) => {
            const element = root.querySelector('#demo-loading-basic') as HTMLElement & {
              getLoading: () => boolean
              setLoading: (loading: boolean) => void
            }
            const toggle = root.querySelector('#demo-loading-toggle') as HTMLElement
            const log = root.querySelector('#demo-loading-log') as HTMLElement

            const onToggle = () => {
              const next = !element.getLoading()
              element.setLoading(next)
              log.textContent = `当前：${next ? '加载中' : '加载完成'}`
            }

            toggle.addEventListener('click', onToggle)

            return () => {
              toggle.removeEventListener('click', onToggle)
            }
          }}
        />
      ),
      code: `<ew-loading id="loading" text="正在加载数据...">
  <div>这里是真实内容</div>
</ew-loading>

<script>
  const loading = document.getElementById('loading')
  loading.setLoading(false)
  console.log(loading.getLoading())
</script>`
    },
    {
      title: { zh: '不同尺寸' },
      desc: { zh: 'size 控制旋转图标尺寸，可选 small（18px）、medium（24px）、large（32px）。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-loading size="small" text="小尺寸" style="width: 100%;">
              <div style="height: 72px; border: 1px dashed var(--ew-border-color, #cbd5e1); border-radius: 8px;"></div>
            </ew-loading>
            <ew-loading text="默认尺寸" style="width: 100%;">
              <div style="height: 72px; border: 1px dashed var(--ew-border-color, #cbd5e1); border-radius: 8px;"></div>
            </ew-loading>
            <ew-loading size="large" text="大尺寸" style="width: 100%;">
              <div style="height: 88px; border: 1px dashed var(--ew-border-color, #cbd5e1); border-radius: 8px;"></div>
            </ew-loading>
          `}
        />
      ),
      code: `<ew-loading size="small" text="小尺寸">
  <div>内容区域</div>
</ew-loading>

<ew-loading size="large" text="大尺寸">
  <div>内容区域</div>
</ew-loading>`
    },
    {
      title: { zh: '全屏加载' },
      desc: {
        zh: '设置 fullscreen 后遮罩固定覆盖整个视口，适合页面级请求或提交操作，可配合 background 调整遮罩颜色。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row">
              <ew-button size="small" type="primary" id="demo-loading-fullscreen-on">打开全屏加载</ew-button>
              <ew-button size="small" id="demo-loading-fullscreen-off">关闭</ew-button>
              <span class="water-demo__label" id="demo-loading-fullscreen-log">全屏加载：关闭</span>
            </div>
            <ew-loading
              id="demo-loading-fullscreen"
              fullscreen
              loading="false"
              text="正在保存，请稍候..."
            ></ew-loading>
          `}
          setup={(root) => {
            const element = root.querySelector('#demo-loading-fullscreen') as HTMLElement & {
              setLoading: (loading: boolean) => void
            }
            const open = root.querySelector('#demo-loading-fullscreen-on') as HTMLElement
            const close = root.querySelector('#demo-loading-fullscreen-off') as HTMLElement
            const log = root.querySelector('#demo-loading-fullscreen-log') as HTMLElement

            const setVisible = (visible: boolean) => {
              element.setLoading(visible)
              log.textContent = `全屏加载：${visible ? '开启' : '关闭'}`
            }
            const onOpen = () => setVisible(true)
            const onClose = () => setVisible(false)

            open.addEventListener('click', onOpen)
            close.addEventListener('click', onClose)

            return () => {
              open.removeEventListener('click', onOpen)
              close.removeEventListener('click', onClose)
            }
          }}
        />
      ),
      code: `<ew-loading id="fullscreen-loading" fullscreen text="正在保存，请稍候..."></ew-loading>

<script>
  const loading = document.getElementById('fullscreen-loading')
  loading.show()
  // 请求结束后关闭
  loading.hide()
</script>`
    },
    {
      title: { zh: '自定义旋转图标' },
      desc: { zh: '通过 spinner 插槽替换内置旋转图标，图标尺寸跟随 size 或 --ew-loading-spinner-size。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-loading id="demo-loading-custom" text="自定义图标" style="width: 100%;">
              <div style="height: 96px; border: 1px dashed var(--ew-border-color, #cbd5e1); border-radius: 8px;"></div>
              <span
                slot="spinner"
                style="display: inline-flex; width: 28px; height: 28px; color: #8b5cf6;"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" style="width: 100%; height: 100%;">
                  <path d="M12 2.5c3.5 4.2 6.5 7.6 6.5 11.2a6.5 6.5 0 1 1-13 0C5.5 10.1 8.5 6.7 12 2.5z"></path>
                </svg>
              </span>
            </ew-loading>
          `}
        />
      ),
      code: `<ew-loading text="自定义图标">
  <div>内容区域</div>
  <span slot="spinner" style="display: inline-flex; width: 28px; height: 28px; color: #8b5cf6;">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5c3.5 4.2 6.5 7.6 6.5 11.2a6.5 6.5 0 1 1-13 0C5.5 10.1 8.5 6.7 12 2.5z" />
    </svg>
  </span>
</ew-loading>`
    },
    {
      title: { zh: '自定义遮罩背景' },
      desc: {
        zh: 'background 设置遮罩背景色，也可以省略 text 只保留旋转图标，配合自定义属性 --ew-loading-spinner-size 调整尺寸。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-loading background="rgba(14, 165, 233, 0.12)" style="width: 100%;">
              <div style="height: 96px; border: 1px dashed var(--ew-border-color, #cbd5e1); border-radius: 8px;"></div>
            </ew-loading>
            <ew-loading
              text="自定义尺寸"
              style="width: 100%; --ew-loading-spinner-size: 40px;"
            >
              <div style="height: 104px; border: 1px dashed var(--ew-border-color, #cbd5e1); border-radius: 8px;"></div>
            </ew-loading>
          `}
        />
      ),
      code: `<ew-loading background="rgba(14, 165, 233, 0.12)">
  <div>内容区域</div>
</ew-loading>

<!-- 通过自定义属性调整图标尺寸 -->
<ew-loading text="自定义尺寸" style="--ew-loading-spinner-size: 40px;">
  <div>内容区域</div>
</ew-loading>`
    }
  ],
  props: [
    {
      name: 'loading',
      type: 'boolean',
      default: 'true',
      desc: { zh: '是否处于加载中，false 时只展示内容' }
    },
    { name: 'text', type: 'string', desc: { zh: '加载提示文字，为空时只展示旋转图标' } },
    {
      name: 'size',
      type: "'small' | 'medium' | 'large'",
      default: "'medium'",
      desc: { zh: '旋转图标尺寸，分别对应 18px / 24px / 32px' }
    },
    { name: 'fullscreen', type: 'boolean', default: 'false', desc: { zh: '遮罩是否固定覆盖整个视口' } },
    { name: 'background', type: 'string', desc: { zh: '遮罩背景色，支持任意 CSS 颜色值' } }
  ],
  methods: [
    { name: 'show()', desc: { zh: '开始加载，等价于 loading="true"' } },
    { name: 'hide()', desc: { zh: '结束加载，等价于 loading="false"' } },
    { name: 'getLoading()', desc: { zh: '获取当前加载状态' } },
    { name: 'setLoading(loading)', desc: { zh: '设置加载状态' } }
  ],
  slots: [
    { name: 'default', desc: { zh: '被遮罩覆盖的内容' } },
    { name: 'spinner', desc: { zh: '自定义旋转图标，设置后替换内置图标' } }
  ]
}

export default defineEntries([
  modalEntry,
  tooltipEntry,
  alertEntry,
  progressEntry,
  resultEntry,
  loadingEntry
])


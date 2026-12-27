import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

const containerEntry: WaterDocEntry = {
  id: 'container',
  group: 'layout',
  name: { zh: 'Container 布局容器' },
  desc: {
    zh: '用于布局的容器组件，包含 ew-container、ew-header、ew-aside、ew-main 与 ew-footer。'
  },
  demos: [
    {
      title: { zh: '基础布局' },
      desc: {
        zh: '外层容器设置 direction="vertical"，内部嵌套水平容器组合侧边栏与主内容区。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-container class="water-demo-container" direction="vertical">
              <ew-header height="52px">
                <div class="water-demo-header">Header</div>
              </ew-header>
              <ew-container>
                <ew-aside width="160px">
                  <div class="water-demo-header">Aside</div>
                </ew-aside>
                <ew-main>
                  <div class="water-demo-header">Main</div>
                </ew-main>
              </ew-container>
              <ew-footer height="48px">
                <div class="water-demo-header">Footer</div>
              </ew-footer>
            </ew-container>
          `}
        />
      ),
      code: `<ew-container direction="vertical">
  <ew-header height="52px">Header</ew-header>
  <ew-container>
    <ew-aside width="160px">Aside</ew-aside>
    <ew-main>Main</ew-main>
  </ew-container>
  <ew-footer height="48px">Footer</ew-footer>
</ew-container>`
    }
  ],
  props: [
    { name: '[container] direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: { zh: '子元素排列方向' } },
    { name: '[header] height', type: 'string', default: "'60px'", desc: { zh: '头部高度，纯数字自动补 px' } },
    { name: '[aside] width', type: 'string', default: "'200px'", desc: { zh: '侧边栏宽度' } },
    { name: '[footer] height', type: 'string', default: "'60px'", desc: { zh: '底部高度，纯数字自动补 px' } },
    { name: '[main]', type: '-', desc: { zh: '主内容区，自动占满剩余空间' } }
  ],
  slots: [{ name: 'default', desc: { zh: '容器内容' } }]
}

const gridEntry: WaterDocEntry = {
  id: 'grid',
  group: 'layout',
  name: { zh: 'Grid 栅格' },
  desc: {
    zh: '通过 ew-row 与 ew-col 进行 24 栅格布局，支持间距、偏移、对齐与响应式断点。'
  },
  demos: [
    {
      title: { zh: '基础栅格' },
      desc: { zh: '一行分为 24 份，通过 span 设置列宽。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-row gutter="12">
              <ew-col span="8"><div class="water-demo-box">span: 8</div></ew-col>
              <ew-col span="8"><div class="water-demo-box">span: 8</div></ew-col>
              <ew-col span="8"><div class="water-demo-box">span: 8</div></ew-col>
            </ew-row>
            <ew-row gutter="12" style="margin-top: 12px;">
              <ew-col span="6"><div class="water-demo-box">span: 6</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">span: 6</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">span: 6</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">span: 6</div></ew-col>
            </ew-row>
          `}
        />
      ),
      code: `<ew-row gutter="12">
  <ew-col span="8">span: 8</ew-col>
  <ew-col span="8">span: 8</ew-col>
  <ew-col span="8">span: 8</ew-col>
</ew-row>

<ew-row gutter="12">
  <ew-col span="6">span: 6</ew-col>
  <ew-col span="6">span: 6</ew-col>
  <ew-col span="6">span: 6</ew-col>
  <ew-col span="6">span: 6</ew-col>
</ew-row>`
    },
    {
      title: { zh: '偏移与对齐' },
      desc: { zh: '通过 offset 设置列偏移，通过 row 的 justify / align 控制对齐方式。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-row gutter="12">
              <ew-col span="6" offset="6"><div class="water-demo-box">span: 6, offset: 6</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">span: 6</div></ew-col>
            </ew-row>
            <ew-row gutter="12" type="flex" justify="space-between" align="middle" style="margin-top: 12px;">
              <ew-col span="4"><div class="water-demo-box">start</div></ew-col>
              <ew-col span="4"><div class="water-demo-box">middle</div></ew-col>
              <ew-col span="4"><div class="water-demo-box">end</div></ew-col>
            </ew-row>
          `}
        />
      ),
      code: `<ew-row gutter="12">
  <ew-col span="6" offset="6">span: 6, offset: 6</ew-col>
  <ew-col span="6">span: 6</ew-col>
</ew-row>

<ew-row gutter="12" type="flex" justify="space-between" align="middle">
  <ew-col span="4">start</ew-col>
  <ew-col span="4">middle</ew-col>
  <ew-col span="4">end</ew-col>
</ew-row>`
    },
    {
      title: { zh: '响应式布局' },
      desc: { zh: '通过 xs / sm / md / lg / xl 设置不同断点下的列宽。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-row gutter="12">
              <ew-col xs="24" sm="12" md="8" lg="6">
                <div class="water-demo-box">响应式列</div>
              </ew-col>
              <ew-col xs="24" sm="12" md="8" lg="6">
                <div class="water-demo-box">响应式列</div>
              </ew-col>
              <ew-col xs="24" sm="12" md="8" lg="6">
                <div class="water-demo-box">响应式列</div>
              </ew-col>
              <ew-col xs="24" sm="12" md="8" lg="6">
                <div class="water-demo-box">响应式列</div>
              </ew-col>
            </ew-row>
          `}
        />
      ),
      code: `<ew-row gutter="12">
  <ew-col xs="24" sm="12" md="8" lg="6">响应式列</ew-col>
  <ew-col xs="24" sm="12" md="8" lg="6">响应式列</ew-col>
  <ew-col xs="24" sm="12" md="8" lg="6">响应式列</ew-col>
  <ew-col xs="24" sm="12" md="8" lg="6">响应式列</ew-col>
</ew-row>`
    }
  ],
  props: [
    { name: '[row] gutter', type: 'number | string', default: '0', desc: { zh: '列之间的间距' } },
    { name: '[row] type', type: "'flex'", desc: { zh: '设置为 flex 布局' } },
    { name: '[row] justify', type: "'start' | 'end' | 'center' | 'space-around' | 'space-between'", desc: { zh: '水平对齐方式' } },
    { name: '[row] align', type: "'top' | 'middle' | 'bottom'", desc: { zh: '垂直对齐方式' } },
    { name: '[row] tag', type: 'string', default: "'div'", desc: { zh: '渲染的标签名' } },
    { name: '[col] span', type: 'number', default: '24', desc: { zh: '列宽，总宽为 24' } },
    { name: '[col] offset', type: 'number', default: '0', desc: { zh: '左侧偏移格数' } },
    { name: '[col] push / pull', type: 'number', default: '0', desc: { zh: '左右移动格数' } },
    { name: '[col] xs / sm / md / lg / xl', type: 'number | object', desc: { zh: '响应式断点列宽配置' } },
    { name: '[col] tag', type: 'string', default: "'div'", desc: { zh: '渲染的标签名' } }
  ]
}

const spaceEntry: WaterDocEntry = {
  id: 'space',
  group: 'layout',
  name: { zh: 'Space 间距' },
  desc: {
    zh: '设置组件之间的统一间距，支持水平 / 垂直方向、自定义间距、自动换行与填充。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: 'size 支持预设（small / default / large）与数字像素值。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-space size="small">
              <ew-button>按钮 1</ew-button>
              <ew-button>按钮 2</ew-button>
              <ew-button>按钮 3</ew-button>
            </ew-space>
            <ew-space size="16">
              <ew-button type="primary">按钮 1</ew-button>
              <ew-button type="primary">按钮 2</ew-button>
              <ew-button type="primary">按钮 3</ew-button>
            </ew-space>
            <ew-space size="large">
              <ew-button type="success">按钮 1</ew-button>
              <ew-button type="success">按钮 2</ew-button>
            </ew-space>
          `}
        />
      ),
      code: `<ew-space size="small">
  <ew-button>按钮 1</ew-button>
  <ew-button>按钮 2</ew-button>
</ew-space>

<ew-space size="16">
  <ew-button type="primary">按钮 1</ew-button>
  <ew-button type="primary">按钮 2</ew-button>
</ew-space>

<ew-space size="large">
  <ew-button type="success">按钮 1</ew-button>
  <ew-button type="success">按钮 2</ew-button>
</ew-space>`
    },
    {
      title: { zh: '垂直间距与自动换行' },
      desc: { zh: 'direction="vertical" 纵向排列，wrap 允许自动换行。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-space direction="vertical" size="12">
              <ew-button type="primary">第一行</ew-button>
              <ew-button type="primary">第二行</ew-button>
              <ew-button type="primary">第三行</ew-button>
            </ew-space>
            <ew-space wrap size="12" style="max-width: 260px;">
              <ew-button>标签 1</ew-button>
              <ew-button>标签 2</ew-button>
              <ew-button>标签 3</ew-button>
              <ew-button>标签 4</ew-button>
              <ew-button>标签 5</ew-button>
              <ew-button>标签 6</ew-button>
            </ew-space>
          `}
        />
      ),
      code: `<ew-space direction="vertical" size="12">
  <ew-button type="primary">第一行</ew-button>
  <ew-button type="primary">第二行</ew-button>
</ew-space>

<ew-space wrap size="12" style="max-width: 260px;">
  <ew-button>标签 1</ew-button>
  <ew-button>标签 2</ew-button>
  <ew-button>标签 3</ew-button>
</ew-space>`
    }
  ],
  props: [
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: { zh: '排列方向' } },
    { name: 'alignment', type: "'start' | 'end' | 'center' | 'baseline' | 'stretch'", default: "'start'", desc: { zh: '交叉轴对齐方式' } },
    { name: 'size', type: "number | 'small' | 'default' | 'large' | 'x,y'", default: "'default'", desc: { zh: '间距大小，支持水平/垂直分别设置' } },
    { name: 'wrap', type: 'boolean', default: 'false', desc: { zh: '是否自动换行' } },
    { name: 'fill', type: 'boolean', default: 'false', desc: { zh: '是否让子元素填充剩余空间' } },
    { name: 'fill-ratio', type: 'number', desc: { zh: '填充比例' } },
    { name: 'spacer', type: 'string | number', desc: { zh: '自定义间隔元素' } },
    { name: 'tag', type: 'string', default: "'div'", desc: { zh: '渲染的标签名' } }
  ],
  methods: [
    { name: 'setDirection(direction)', desc: { zh: '设置排列方向' } },
    { name: 'setAlignment(alignment)', desc: { zh: '设置对齐方式' } },
    { name: 'setSize(size)', desc: { zh: '设置间距大小' } },
    { name: 'setWrap(wrap)', desc: { zh: '设置是否换行' } },
    { name: 'setFill(fill)', desc: { zh: '设置是否填充' } },
    { name: 'setFillRatio(ratio)', desc: { zh: '设置填充比例' } },
    { name: 'setSpacer(spacer)', desc: { zh: '设置自定义间隔元素' } }
  ],
  slots: [{ name: 'default', desc: { zh: '需要设置间距的子元素' } }]
}

const splitterEntry: WaterDocEntry = {
  id: 'splitter',
  group: 'layout',
  name: { zh: 'Splitter 分割面板' },
  desc: {
    zh: '用于水平或垂直划分区域，支持拖拽调整面板大小、折叠面板、尺寸限制与 lazy 模式，API 与 Element Plus Splitter 保持一致。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '未设置 size 时自动均分空间；设置 size 支持百分比、像素与数字（按像素处理）。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-splitter style="height: 200px;">
              <ew-splitter-pane size="30%">
                <div class="water-demo-pane">左侧面板（30%）</div>
              </ew-splitter-pane>
              <ew-splitter-pane>
                <div class="water-demo-pane">右侧面板（自动均分剩余空间）</div>
              </ew-splitter-pane>
            </ew-splitter>
          `}
        />
      ),
      code: `<ew-splitter>
  <ew-splitter-pane size="30%">左侧面板</ew-splitter-pane>
  <ew-splitter-pane>右侧面板</ew-splitter-pane>
</ew-splitter>`
    },
    {
      title: { zh: '可折叠与尺寸限制' },
      desc: {
        zh: '设置 collapsible 后悬停分割条显示折叠按钮，结合 min / max 限制拖拽范围。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-splitter style="height: 200px;">
              <ew-splitter-pane size="35%" collapsible min="80" max="60%">
                <div class="water-demo-pane">可折叠面板（min: 80px，max: 60%）</div>
              </ew-splitter-pane>
              <ew-splitter-pane collapsible>
                <div class="water-demo-pane">右侧面板</div>
              </ew-splitter-pane>
              <ew-splitter-pane resizable="false">
                <div class="water-demo-pane">固定面板（resizable="false"）</div>
              </ew-splitter-pane>
            </ew-splitter>
          `}
        />
      ),
      code: `<ew-splitter>
  <ew-splitter-pane size="35%" collapsible min="80" max="60%">
    可折叠面板
  </ew-splitter-pane>
  <ew-splitter-pane collapsible>右侧面板</ew-splitter-pane>
  <ew-splitter-pane resizable="false">固定面板</ew-splitter-pane>
</ew-splitter>`
    },
    {
      title: { zh: '纵向布局与自定义折叠按钮' },
      desc: {
        zh: '设置 layout="vertical" 纵向分割；开启 lazy 后拖拽过程中不实时更新尺寸。可通过 start-collapsible / end-collapsible 插槽自定义折叠按钮。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-splitter layout="vertical" lazy style="height: 260px;">
              <ew-splitter-pane size="40%" collapsible>
                <span slot="start-collapsible" class="water-demo-collapse-btn">↑</span>
                <span slot="end-collapsible" class="water-demo-collapse-btn">↓</span>
                <div class="water-demo-pane">顶部面板（40%）</div>
              </ew-splitter-pane>
              <ew-splitter-pane>
                <div class="water-demo-pane">底部面板（60%）</div>
              </ew-splitter-pane>
            </ew-splitter>
          `}
        />
      ),
      code: `<ew-splitter layout="vertical" lazy>
  <ew-splitter-pane size="40%" collapsible>
    <span slot="start-collapsible">↑</span>
    <span slot="end-collapsible">↓</span>
    顶部面板
  </ew-splitter-pane>
  <ew-splitter-pane>底部面板</ew-splitter-pane>
</ew-splitter>`
    }
  ],
  props: [
    { name: '[splitter] layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: { zh: '分割方向' } },
    { name: '[splitter] lazy', type: 'boolean', default: 'false', desc: { zh: '是否开启懒加载模式，拖拽结束才更新面板尺寸' } },
    { name: '[pane] size', type: 'string | number', desc: { zh: '面板尺寸（像素或百分比），数字按像素处理' } },
    { name: '[pane] min', type: 'string | number', desc: { zh: '面板最小尺寸（像素或百分比）' } },
    { name: '[pane] max', type: 'string | number', desc: { zh: '面板最大尺寸（像素或百分比）' } },
    { name: '[pane] resizable', type: 'boolean', default: 'true', desc: { zh: '是否允许调整大小，相邻分割条需两侧面板均允许' } },
    { name: '[pane] collapsible', type: "boolean | 'start' | 'end' | 'both'", default: 'false', desc: { zh: '是否允许折叠，支持指定方向' } },
    { name: '[pane] splitterPanelRef', type: 'HTMLElement | null', desc: { zh: '暴露的面板内容容器元素' } }
  ],
  events: [
    { name: '[splitter] resize-start', detail: '{ index: number, sizes: number[] }', desc: { zh: '开始拖拽分割条时触发' } },
    { name: '[splitter] resize', detail: '{ index: number, sizes: number[] }', desc: { zh: '拖拽调整过程中触发（lazy 模式下不触发）' } },
    { name: '[splitter] resize-end', detail: '{ index: number, sizes: number[] }', desc: { zh: '结束拖拽时触发' } },
    { name: '[splitter] collapse', detail: "{ index: number, type: 'start' | 'end', sizes: number[] }", desc: { zh: '折叠或展开面板时触发' } },
    { name: '[pane] update:size', detail: 'number', desc: { zh: '面板尺寸变化时触发，单位为像素' } }
  ],
  slots: [
    { name: '[pane] default', desc: { zh: '面板内容' } },
    { name: '[pane] start-collapsible', desc: { zh: '自定义 start 折叠按钮内容' } },
    { name: '[pane] end-collapsible', desc: { zh: '自定义 end 折叠按钮内容' } }
  ]
}

export default defineEntries([containerEntry, gridEntry, spaceEntry, splitterEntry])

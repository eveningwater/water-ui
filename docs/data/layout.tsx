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
    },
    {
      title: { zh: '水平与垂直方向' },
      desc: {
        zh: '默认 direction 为 horizontal，子元素水平排列；设置 direction="vertical" 后子元素垂直排列。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-container class="water-demo-container" direction="vertical" style="height: 200px;">
              <ew-header height="48px">
                <div class="water-demo-header">Header（vertical）</div>
              </ew-header>
              <ew-main>
                <div class="water-demo-header">Main（子元素垂直排列）</div>
              </ew-main>
              <ew-footer height="44px">
                <div class="water-demo-header">Footer</div>
              </ew-footer>
            </ew-container>
            <ew-container class="water-demo-container" style="height: 150px; margin-top: 12px;">
              <ew-aside width="140px">
                <div class="water-demo-header">Aside</div>
              </ew-aside>
              <ew-main>
                <div class="water-demo-header">Main（子元素水平排列）</div>
              </ew-main>
            </ew-container>
          `}
        />
      ),
      code: `<ew-container direction="vertical" style="height: 200px;">
  <ew-header height="48px">Header</ew-header>
  <ew-main>Main</ew-main>
  <ew-footer height="44px">Footer</ew-footer>
</ew-container>

<ew-container style="height: 150px;">
  <ew-aside width="140px">Aside</ew-aside>
  <ew-main>Main</ew-main>
</ew-container>`
    },
    {
      title: { zh: '自定义尺寸' },
      desc: {
        zh: 'header / footer 支持 height，aside 支持 width，纯数字自动补 px，也支持百分比等 CSS 尺寸。main 自动占满剩余空间。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-container class="water-demo-container" direction="vertical">
              <ew-header height="80">
                <div class="water-demo-header">height="80" → 80px</div>
              </ew-header>
              <ew-container style="height: 160px;">
                <ew-aside width="30%">
                  <div class="water-demo-header">width="30%"</div>
                </ew-aside>
                <ew-main>
                  <div class="water-demo-header">Main 自适应剩余宽度</div>
                </ew-main>
              </ew-container>
              <ew-footer height="56px">
                <div class="water-demo-header">height="56px"</div>
              </ew-footer>
            </ew-container>
          `}
        />
      ),
      code: `<ew-container direction="vertical">
  <ew-header height="80">height="80" → 80px</ew-header>
  <ew-container style="height: 160px;">
    <ew-aside width="30%">width="30%"</ew-aside>
    <ew-main>Main 自适应剩余宽度</ew-main>
  </ew-container>
  <ew-footer height="56px">height="56px"</ew-footer>
</ew-container>`
    },
    {
      title: { zh: '嵌套布局' },
      desc: { zh: '容器可以任意嵌套，组合出侧边栏、顶部导航与内层分区的复杂布局。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-container class="water-demo-container" direction="vertical" style="height: 280px;">
              <ew-header height="52px">
                <div class="water-demo-header">外层 Header</div>
              </ew-header>
              <ew-container>
                <ew-aside width="150px">
                  <div class="water-demo-header">外层 Aside</div>
                </ew-aside>
                <ew-main>
                  <ew-container direction="vertical" style="height: 100%;">
                    <ew-header height="40px">
                      <div class="water-demo-header">内层 Header</div>
                    </ew-header>
                    <ew-main>
                      <div class="water-demo-header">内层 Main</div>
                    </ew-main>
                    <ew-footer height="40px">
                      <div class="water-demo-header">内层 Footer</div>
                    </ew-footer>
                  </ew-container>
                </ew-main>
              </ew-container>
            </ew-container>
          `}
        />
      ),
      code: `<ew-container direction="vertical" style="height: 280px;">
  <ew-header height="52px">外层 Header</ew-header>
  <ew-container>
    <ew-aside width="150px">外层 Aside</ew-aside>
    <ew-main>
      <ew-container direction="vertical" style="height: 100%;">
        <ew-header height="40px">内层 Header</ew-header>
        <ew-main>内层 Main</ew-main>
        <ew-footer height="40px">内层 Footer</ew-footer>
      </ew-container>
    </ew-main>
  </ew-container>
</ew-container>`
    },
    {
      title: { zh: '固定头部与底部' },
      desc: {
        zh: '容器设置固定高度后，header 与 footer 保持固定，main 自动占满剩余空间并在内容超出时滚动。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-container class="water-demo-container" direction="vertical" style="height: 260px;">
              <ew-header height="52px">
                <div class="water-demo-header">固定头部</div>
              </ew-header>
              <ew-main>
                <div style="padding: 12px 16px; line-height: 1.8; font-size: 13px;">
                  <div>第 1 行内容</div>
                  <div>第 2 行内容</div>
                  <div>第 3 行内容</div>
                  <div>第 4 行内容</div>
                  <div>第 5 行内容</div>
                  <div>第 6 行内容</div>
                  <div>第 7 行内容</div>
                  <div>第 8 行内容</div>
                  <div>第 9 行内容</div>
                  <div>第 10 行内容</div>
                  <div>第 11 行内容</div>
                  <div>第 12 行内容</div>
                </div>
              </ew-main>
              <ew-footer height="48px">
                <div class="water-demo-header">固定底部</div>
              </ew-footer>
            </ew-container>
          `}
        />
      ),
      code: `<ew-container direction="vertical" style="height: 260px;">
  <ew-header height="52px">固定头部</ew-header>
  <ew-main>
    <div style="line-height: 1.8;">
      <!-- 超出高度的内容会滚动 -->
      <div>第 1 行内容</div>
      <div>第 2 行内容</div>
    </div>
  </ew-main>
  <ew-footer height="48px">固定底部</ew-footer>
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
    },
    {
      title: { zh: '推拉排序' },
      desc: { zh: '通过 push / pull 在不改变 DOM 顺序的情况下左右移动列，实现内容排序。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-row gutter="12">
              <ew-col span="8" push="8"><div class="water-demo-box">col-8 push-8</div></ew-col>
              <ew-col span="8" pull="8"><div class="water-demo-box">col-8 pull-8</div></ew-col>
              <ew-col span="8"><div class="water-demo-box">col-8</div></ew-col>
            </ew-row>
          `}
        />
      ),
      code: `<ew-row gutter="12">
  <ew-col span="8" push="8">col-8 push-8</ew-col>
  <ew-col span="8" pull="8">col-8 pull-8</ew-col>
  <ew-col span="8">col-8</ew-col>
</ew-row>`
    },
    {
      title: { zh: '响应式对象配置' },
      desc: {
        zh: 'xs / sm / md / lg / xl 支持对象格式，可同时配置 span、offset、push 与 pull。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-row gutter="12">
              <ew-col
                xs='{"span":24}'
                sm='{"span":12}'
                md='{"span":8}'
              ><div class="water-demo-box">span 24 / 12 / 8</div></ew-col>
              <ew-col
                xs='{"span":24}'
                sm='{"span":12}'
                md='{"span":8,"offset":8}'
              ><div class="water-demo-box">md 偏移 8</div></ew-col>
            </ew-row>
          `}
        />
      ),
      code: `<ew-row gutter="12">
  <ew-col xs='{"span":24}' sm='{"span":12}' md='{"span":8}'>span 24 / 12 / 8</ew-col>
  <ew-col xs='{"span":24}' sm='{"span":12}' md='{"span":8,"offset":8}'>md 偏移 8</ew-col>
</ew-row>`
    },
    {
      title: { zh: '间距与自定义标签' },
      desc: {
        zh: 'gutter 控制列间距；row 与 col 的 tag 可以自定义渲染的标签名，便于语义化布局。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-row gutter="0">
              <ew-col span="6"><div class="water-demo-box">gutter 0</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">gutter 0</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">gutter 0</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">gutter 0</div></ew-col>
            </ew-row>
            <ew-row gutter="24" style="margin-top: 12px;">
              <ew-col span="6"><div class="water-demo-box">gutter 24</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">gutter 24</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">gutter 24</div></ew-col>
              <ew-col span="6"><div class="water-demo-box">gutter 24</div></ew-col>
            </ew-row>
            <ew-row tag="section" gutter="12" style="margin-top: 12px;">
              <ew-col tag="article" span="12"><div class="water-demo-box">tag="article"</div></ew-col>
              <ew-col tag="article" span="12"><div class="water-demo-box">tag="article"</div></ew-col>
            </ew-row>
          `}
        />
      ),
      code: `<ew-row gutter="0">
  <ew-col span="6">gutter 0</ew-col>
  <ew-col span="6">gutter 0</ew-col>
</ew-row>

<ew-row gutter="24">
  <ew-col span="6">gutter 24</ew-col>
  <ew-col span="6">gutter 24</ew-col>
</ew-row>

<ew-row tag="section" gutter="12">
  <ew-col tag="article" span="12">tag="article"</ew-col>
  <ew-col tag="article" span="12">tag="article"</ew-col>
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
  <ew-button>标签 4</ew-button>
  <ew-button>标签 5</ew-button>
  <ew-button>标签 6</ew-button>
</ew-space>`
    },
    {
      title: { zh: '对齐方式' },
      desc: {
        zh: 'alignment 控制交叉轴对齐，支持 start / end / center / baseline / stretch。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-space alignment="start" size="8">
              <div class="water-demo-box" style="height: 28px; line-height: 28px;">start</div>
              <div class="water-demo-box" style="height: 44px; line-height: 44px;">start</div>
            </ew-space>
            <ew-space alignment="center" size="8">
              <div class="water-demo-box" style="height: 28px; line-height: 28px;">center</div>
              <div class="water-demo-box" style="height: 44px; line-height: 44px;">center</div>
            </ew-space>
            <ew-space alignment="end" size="8">
              <div class="water-demo-box" style="height: 28px; line-height: 28px;">end</div>
              <div class="water-demo-box" style="height: 44px; line-height: 44px;">end</div>
            </ew-space>
            <ew-space alignment="baseline" size="8">
              <div class="water-demo-box" style="height: 32px; line-height: 32px; font-size: 18px;">baseline</div>
              <div class="water-demo-box" style="height: 52px; line-height: 52px; font-size: 12px;">baseline</div>
            </ew-space>
            <ew-space alignment="stretch" size="8" style="height: 52px;">
              <div class="water-demo-box">stretch</div>
              <div class="water-demo-box">stretch</div>
            </ew-space>
          `}
        />
      ),
      code: `<ew-space alignment="start">
  <div style="height: 28px;">start</div>
  <div style="height: 44px;">start</div>
</ew-space>

<ew-space alignment="center">...</ew-space>
<ew-space alignment="end">...</ew-space>
<ew-space alignment="baseline">...</ew-space>
<ew-space alignment="stretch" style="height: 52px;">...</ew-space>`
    },
    {
      title: { zh: '双向间距与填充' },
      desc: {
        zh: 'size 支持 "x,y" 分别设置水平与垂直间距；fill 让子元素等分填充剩余空间，fill-ratio 调整填充比例。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-space wrap size="8,24" style="max-width: 300px;">
              <ew-button>按钮 1</ew-button>
              <ew-button>按钮 2</ew-button>
              <ew-button>按钮 3</ew-button>
              <ew-button>按钮 4</ew-button>
              <ew-button>按钮 5</ew-button>
              <ew-button>按钮 6</ew-button>
            </ew-space>
            <ew-space fill size="12" style="margin-top: 12px;">
              <ew-button type="primary">等分 1</ew-button>
              <ew-button type="primary">等分 2</ew-button>
              <ew-button type="primary">等分 3</ew-button>
            </ew-space>
            <ew-space fill fill-ratio="2" size="12" style="margin-top: 12px;">
              <ew-button type="success" plain>fill-ratio 2</ew-button>
              <ew-button type="success" plain>fill-ratio 2</ew-button>
            </ew-space>
          `}
        />
      ),
      code: `<ew-space wrap size="8,24" style="max-width: 300px;">
  <ew-button>按钮 1</ew-button>
  <ew-button>按钮 2</ew-button>
  <ew-button>按钮 3</ew-button>
</ew-space>

<ew-space fill size="12">
  <ew-button type="primary">等分 1</ew-button>
  <ew-button type="primary">等分 2</ew-button>
</ew-space>

<ew-space fill fill-ratio="2" size="12">
  <ew-button type="success">fill-ratio 2</ew-button>
  <ew-button type="success">fill-ratio 2</ew-button>
</ew-space>`
    },
    {
      title: { zh: '自定义间隔元素' },
      desc: { zh: 'spacer 会在相邻子元素之间插入自定义分隔内容，例如竖线或圆点。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-space spacer="|" size="8">
              <span>链接 1</span>
              <span>链接 2</span>
              <span>链接 3</span>
            </ew-space>
            <ew-space spacer="·" size="small" style="margin-top: 12px;">
              <ew-button size="small">复制</ew-button>
              <ew-button size="small">编辑</ew-button>
              <ew-button size="small">删除</ew-button>
            </ew-space>
          `}
        />
      ),
      code: `<ew-space spacer="|" size="8">
  <span>链接 1</span>
  <span>链接 2</span>
  <span>链接 3</span>
</ew-space>

<ew-space spacer="·" size="small">
  <ew-button size="small">复制</ew-button>
  <ew-button size="small">编辑</ew-button>
  <ew-button size="small">删除</ew-button>
</ew-space>`
    },
    {
      title: { zh: '实例方法' },
      desc: {
        zh: '通过 setDirection / setAlignment / setSize / setWrap / setFill / setFillRatio / setSpacer 动态调整间距配置。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-space id="demo-space-method" size="12" style="max-width: 320px;">
              <ew-button>按钮 1</ew-button>
              <ew-button>按钮 2</ew-button>
              <ew-button>按钮 3</ew-button>
            </ew-space>
            <div class="water-demo-row">
              <ew-button id="demo-space-direction" size="small" plain>setDirection</ew-button>
              <ew-button id="demo-space-alignment" size="small" plain>setAlignment</ew-button>
              <ew-button id="demo-space-size" size="small" plain>setSize(24)</ew-button>
              <ew-button id="demo-space-wrap" size="small" plain>setWrap(true)</ew-button>
            </div>
            <div class="water-demo-row">
              <ew-button id="demo-space-fill" size="small" plain>setFill(true)</ew-button>
              <ew-button id="demo-space-fill-ratio" size="small" plain>setFillRatio(2)</ew-button>
              <ew-button id="demo-space-spacer" size="small" plain>setSpacer('|')</ew-button>
            </div>
            <span class="water-demo__label" id="demo-space-method-log"></span>
          `}
          setup={(root) => {
            const space = root.querySelector('#demo-space-method') as HTMLElement & {
              setDirection?: (direction: 'horizontal' | 'vertical') => void
              setAlignment?: (alignment: 'start' | 'end' | 'center' | 'baseline' | 'stretch') => void
              setSize?: (size: number | 'small' | 'default' | 'large' | [number, number]) => void
              setWrap?: (wrap: boolean) => void
              setFill?: (fill: boolean) => void
              setFillRatio?: (ratio: number) => void
              setSpacer?: (spacer: string | number) => void
            }
            const log = root.querySelector('#demo-space-method-log')!

            const updateLog = () => {
              const read = (name: string, fallback: string) => space.getAttribute(name) ?? fallback
              log.textContent = `direction：${read('direction', 'horizontal')}，alignment：${read(
                'alignment',
                'start'
              )}，size：${read('size', 'default')}，wrap：${space.hasAttribute('wrap')}，fill：${space.hasAttribute(
                'fill'
              )}，fill-ratio：${read('fill-ratio', '-')}，spacer：${read('spacer', '-')}`
            }

            const handlers: [string, () => void][] = [
              ['#demo-space-direction', () => space.setDirection?.('vertical')],
              ['#demo-space-alignment', () => space.setAlignment?.('center')],
              ['#demo-space-size', () => space.setSize?.(24)],
              ['#demo-space-wrap', () => space.setWrap?.(true)],
              ['#demo-space-fill', () => space.setFill?.(true)],
              ['#demo-space-fill-ratio', () => space.setFillRatio?.(2)],
              ['#demo-space-spacer', () => space.setSpacer?.('|')]
            ]

            const listeners = handlers.map(([selector, handler]) => {
              const button = root.querySelector(selector)!
              const listener = () => {
                handler()
                updateLog()
              }
              button.addEventListener('click', listener)
              return () => button.removeEventListener('click', listener)
            })
            updateLog()

            return () => listeners.forEach((dispose) => dispose())
          }}
        />
      ),
      code: `<ew-space id="method-space" size="12">
  <ew-button>按钮 1</ew-button>
  <ew-button>按钮 2</ew-button>
</ew-space>

<script>
  const space = document.querySelector('#method-space')

  space.setDirection('vertical')
  space.setAlignment('center')
  space.setSize(24)
  space.setWrap(true)
  space.setFill(true)
  space.setFillRatio(2)
  space.setSpacer('|')
</script>`
    }
  ],
  props: [
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: { zh: '排列方向' } },
    { name: 'alignment', type: "'start' | 'end' | 'center' | 'baseline' | 'stretch'", default: "'start'", desc: { zh: '交叉轴对齐方式' } },
    { name: 'size', type: "number | 'small' | 'default' | 'large' | 'x,y'", default: "'default'", desc: { zh: '间距大小，支持水平/垂直分别设置' } },
    { name: 'wrap', type: 'boolean', default: 'false', desc: { zh: '是否自动换行' } },
    { name: 'fill', type: 'boolean', default: 'false', desc: { zh: '是否让子元素等分填充剩余空间' } },
    { name: 'fill-ratio', type: 'number', desc: { zh: '子元素填充时的 flex-grow 比例，默认 1' } },
    { name: 'spacer', type: 'string | number', desc: { zh: '相邻子元素之间插入的自定义间隔内容' } },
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
    },
    {
      title: { zh: '拖拽事件与尺寸监听' },
      desc: {
        zh: '拖拽时依次触发 resize-start / resize / resize-end，面板尺寸变化时派发 update:size（单位为像素），折叠面板时触发 collapse。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-splitter id="demo-splitter-events" style="height: 200px;">
              <ew-splitter-pane id="demo-splitter-pane-a" size="40%" collapsible>
                <div class="water-demo-pane">面板 A（40%）</div>
              </ew-splitter-pane>
              <ew-splitter-pane>
                <div class="water-demo-pane">面板 B</div>
              </ew-splitter-pane>
            </ew-splitter>
            <span class="water-demo__label" id="demo-splitter-events-log">拖拽分割条或点击折叠按钮查看事件</span>
          `}
          setup={(root) => {
            const splitter = root.querySelector('#demo-splitter-events')!
            const pane = root.querySelector('#demo-splitter-pane-a')!
            const log = root.querySelector('#demo-splitter-events-log')!

            const handlers: Array<[string, (event: Event) => void]> = [
              [
                'resize-start',
                (event) => {
                  const detail = (event as CustomEvent).detail
                  log.textContent = `resize-start：index ${detail.index}，sizes [${detail.sizes.join(', ')}]`
                }
              ],
              [
                'resize',
                (event) => {
                  const detail = (event as CustomEvent).detail
                  log.textContent = `resize：index ${detail.index}，sizes [${detail.sizes.join(', ')}]`
                }
              ],
              [
                'resize-end',
                (event) => {
                  const detail = (event as CustomEvent).detail
                  log.textContent = `resize-end：index ${detail.index}，sizes [${detail.sizes.join(', ')}]`
                }
              ],
              [
                'collapse',
                (event) => {
                  const detail = (event as CustomEvent).detail
                  log.textContent = `collapse：index ${detail.index}，type ${detail.type}`
                }
              ]
            ]
            handlers.forEach(([name, handler]) => splitter.addEventListener(name, handler))

            const sizeHandler = (event: Event) => {
              log.textContent = `update:size：${(event as CustomEvent).detail}px`
            }
            pane.addEventListener('update:size', sizeHandler)

            return () => {
              handlers.forEach(([name, handler]) => splitter.removeEventListener(name, handler))
              pane.removeEventListener('update:size', sizeHandler)
            }
          }}
        />
      ),
      code: `<ew-splitter id="events-splitter">
  <ew-splitter-pane id="events-pane" size="40%" collapsible>面板 A</ew-splitter-pane>
  <ew-splitter-pane>面板 B</ew-splitter-pane>
</ew-splitter>

<script>
  const splitter = document.querySelector('#events-splitter')

  splitter.addEventListener('resize-start', (event) => {
    console.log('开始拖拽：', event.detail)
  })
  splitter.addEventListener('resize', (event) => {
    console.log('拖拽中：', event.detail)
  })
  splitter.addEventListener('resize-end', (event) => {
    console.log('结束拖拽：', event.detail)
  })
  splitter.addEventListener('collapse', (event) => {
    console.log('折叠面板：', event.detail)
  })

  document.querySelector('#events-pane').addEventListener('update:size', (event) => {
    console.log('面板宽度：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '折叠方向控制' },
      desc: {
        zh: 'collapsible 支持 true / "both" / "start" / "end" / "false"，可控制分割条上显示哪些方向的折叠按钮。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-splitter style="height: 170px;">
              <ew-splitter-pane size="30%" collapsible="end">
                <div class="water-demo-pane">左侧（collapsible="end"）</div>
              </ew-splitter-pane>
              <ew-splitter-pane collapsible="start">
                <div class="water-demo-pane">右侧（collapsible="start"）</div>
              </ew-splitter-pane>
            </ew-splitter>
            <ew-splitter style="height: 170px; margin-top: 12px;">
              <ew-splitter-pane size="30%" collapsible="both">
                <div class="water-demo-pane">左侧（collapsible="both"）</div>
              </ew-splitter-pane>
              <ew-splitter-pane collapsible="false">
                <div class="water-demo-pane">右侧（collapsible="false"）</div>
              </ew-splitter-pane>
            </ew-splitter>
          `}
        />
      ),
      code: `<ew-splitter>
  <ew-splitter-pane size="30%" collapsible="end">左侧</ew-splitter-pane>
  <ew-splitter-pane collapsible="start">右侧</ew-splitter-pane>
</ew-splitter>

<ew-splitter>
  <ew-splitter-pane size="30%" collapsible="both">左侧</ew-splitter-pane>
  <ew-splitter-pane collapsible="false">右侧</ew-splitter-pane>
</ew-splitter>`
    },
    {
      title: { zh: '嵌套分割与数字尺寸' },
      desc: {
        zh: 'size 为纯数字时按像素处理；分割面板可以相互嵌套，组合出水平和垂直混合布局。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-splitter style="height: 240px;">
              <ew-splitter-pane size="220">
                <div class="water-demo-pane">左侧固定 220px</div>
              </ew-splitter-pane>
              <ew-splitter-pane>
                <ew-splitter layout="vertical" style="height: 100%;">
                  <ew-splitter-pane size="50%">
                    <div class="water-demo-pane">右上（50%）</div>
                  </ew-splitter-pane>
                  <ew-splitter-pane>
                    <div class="water-demo-pane">右下</div>
                  </ew-splitter-pane>
                </ew-splitter>
              </ew-splitter-pane>
            </ew-splitter>
          `}
        />
      ),
      code: `<ew-splitter style="height: 240px;">
  <ew-splitter-pane size="220">左侧固定 220px</ew-splitter-pane>
  <ew-splitter-pane>
    <ew-splitter layout="vertical" style="height: 100%;">
      <ew-splitter-pane size="50%">右上</ew-splitter-pane>
      <ew-splitter-pane>右下</ew-splitter-pane>
    </ew-splitter>
  </ew-splitter-pane>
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

import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

const tableEntry: WaterDocEntry = {
  id: 'table',
  group: 'data',
  name: { zh: 'Table 表格' },
  desc: {
    zh: '用于展示多条结构类似的数据，支持斑马纹、边框、多选、排序、固定列与自定义列等能力。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 data 属性传入 JSON 数组，使用 ew-table-column 定义列。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-table
              stripe
              border
              data='[{"name":"张三","age":28,"role":"前端工程师"},{"name":"李四","age":32,"role":"后端工程师"},{"name":"王五","age":26,"role":"UI 设计师"}]'
            >
              <ew-table-column prop="name" label="姓名"></ew-table-column>
              <ew-table-column prop="age" label="年龄"></ew-table-column>
              <ew-table-column prop="role" label="职位"></ew-table-column>
            </ew-table>
          `}
        />
      ),
      code: `<ew-table
  stripe
  border
  data='[
    {"name":"张三","age":28,"role":"前端工程师"},
    {"name":"李四","age":32,"role":"后端工程师"},
    {"name":"王五","age":26,"role":"UI 设计师"}
  ]'
>
  <ew-table-column prop="name" label="姓名"></ew-table-column>
  <ew-table-column prop="age" label="年龄"></ew-table-column>
  <ew-table-column prop="role" label="职位"></ew-table-column>
</ew-table>`
    },
    {
      title: { zh: '多选与排序' },
      desc: {
        zh: '设置 type="selection" 开启多选列，设置 sortable 开启列排序，通过事件获取结果。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-table
              id="demo-table-select"
              data='[{"id":1,"name":"张三","score":86},{"id":2,"name":"李四","score":92},{"id":3,"name":"王五","score":78}]'
            >
              <ew-table-column type="selection" width="48"></ew-table-column>
              <ew-table-column prop="name" label="姓名" sortable></ew-table-column>
              <ew-table-column prop="score" label="分数" sortable></ew-table-column>
            </ew-table>
            <span class="water-demo__label" id="demo-table-log">未选择任何行</span>
          `}
          setup={(root) => {
            const table = root.querySelector('#demo-table-select')!
            const log = root.querySelector('#demo-table-log')!
            const selectionHandler = (event: Event) => {
              const rows = (event as CustomEvent).detail as any[]
              log.textContent = rows.length
                ? `已选择：${rows.map((row) => row.name).join('、')}`
                : '未选择任何行'
            }
            const sortHandler = (event: Event) => {
              const detail = (event as CustomEvent).detail
              log.textContent = `排序：${detail.prop} ${detail.order ?? '默认'}`
            }
            table.addEventListener('selection-change', selectionHandler)
            table.addEventListener('sort-change', sortHandler)
            return () => {
              table.removeEventListener('selection-change', selectionHandler)
              table.removeEventListener('sort-change', sortHandler)
            }
          }}
        />
      ),
      code: `<ew-table data='[{"id":1,"name":"张三","score":86},{"id":2,"name":"李四","score":92}]'>
  <ew-table-column type="selection" width="48"></ew-table-column>
  <ew-table-column prop="name" label="姓名" sortable></ew-table-column>
  <ew-table-column prop="score" label="分数" sortable></ew-table-column>
</ew-table>

<script>
  const table = document.querySelector('ew-table')
  table.addEventListener('selection-change', (event) => {
    console.log('选中行：', event.detail)
  })
  table.addEventListener('sort-change', (event) => {
    console.log('排序变化：', event.detail)
  })
</script>`
    }
  ],
  props: [
    { name: 'data', type: 'any[]', default: '[]', desc: { zh: '表格数据，属性格式为 JSON 数组字符串' } },
    { name: 'columns', type: 'TableColumn[]', default: '[]', desc: { zh: '列配置，属性格式为 JSON 数组字符串；也可使用 ew-table-column 声明' } },
    { name: 'stripe', type: 'boolean', default: 'false', desc: { zh: '是否显示斑马纹' } },
    { name: 'border', type: 'boolean', default: 'false', desc: { zh: '是否显示纵向边框' } },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '表格尺寸' } },
    { name: 'fit', type: 'boolean', default: 'false', desc: { zh: '列宽是否自撑开' } },
    { name: 'show-header', type: 'boolean', default: 'true', desc: { zh: '是否显示表头' } },
    { name: 'highlight-current-row', type: 'boolean', default: 'false', desc: { zh: '是否高亮当前行' } },
    { name: 'current-row-key', type: 'string | number', desc: { zh: '当前高亮行的 key' } },
    { name: 'row-key', type: 'string', default: "'id'", desc: { zh: '行数据的唯一键' } },
    { name: 'empty-text', type: 'string', default: "'暂无数据'", desc: { zh: '空数据提示文本' } },
    { name: 'show-summary / sum-text', type: 'boolean / string', default: "false / '合计'", desc: { zh: '是否显示合计行及合计文案' } },
    { name: 'row-class-name / row-style / cell-class-name / cell-style', type: 'string', desc: { zh: '行与单元格的类名或样式配置' } },
    { name: 'header-row-class-name / header-row-style / header-cell-class-name / header-cell-style', type: 'string', desc: { zh: '表头行与单元格的类名或样式配置' } },
    { name: 'default-sort', type: 'object', desc: { zh: '默认排序配置，JSON 字符串' } },
    { name: 'tooltip-effect', type: "'dark' | 'light'", default: "'dark'", desc: { zh: '提示主题' } },
    { name: 'table-layout', type: "'fixed' | 'auto'", default: "'auto'", desc: { zh: '表格布局模式' } },
    { name: 'scrollbar-always-on / flexible', type: 'boolean', default: 'false', desc: { zh: '滚动条常显 / 弹性布局' } },
    { name: '[column] type', type: "'selection' | 'index' | 'expand'", desc: { zh: '列类型：多选、序号或展开' } },
    { name: '[column] label / prop', type: 'string', desc: { zh: '列标题与对应数据字段' } },
    { name: '[column] width / min-width', type: 'number', desc: { zh: '列宽与最小列宽' } },
    { name: '[column] fixed', type: "'left' | 'right'", desc: { zh: '列固定方向' } },
    { name: '[column] sortable / sort-by / sort-orders', type: 'boolean / string / string[]', desc: { zh: '排序相关配置' } },
    { name: '[column] align / header-align', type: "'left' | 'center' | 'right'", default: "'left'", desc: { zh: '单元格与表头对齐方式' } },
    { name: '[column] show-overflow-tooltip / resizable', type: 'boolean', default: 'false', desc: { zh: '溢出提示与列宽拖拽' } },
    { name: '[column] filters / filter-multiple / filtered-value', type: 'any[] / boolean / any[]', desc: { zh: '筛选相关配置' } }
  ],
  events: [
    { name: 'sort-change', detail: '{ prop: string, order: string | null }', desc: { zh: '排序变化时触发' } },
    { name: 'selection-change', detail: 'any[]', desc: { zh: '选中行变化时触发' } },
    { name: 'expand-change', detail: '{ row: any, expanded: boolean }', desc: { zh: '展开行变化时触发' } }
  ],
  methods: [
    { name: 'setData(data)', desc: { zh: '设置表格数据' } },
    { name: 'getData()', desc: { zh: '获取表格数据' } },
    { name: 'setColumns(columns)', desc: { zh: '设置列配置' } },
    { name: 'getColumns()', desc: { zh: '获取列配置' } },
    { name: 'getSelectedRows()', desc: { zh: '获取选中的行数据' } },
    { name: 'clearSelection()', desc: { zh: '清空选择' } },
    { name: 'toggleRowSelection(row, selected?)', desc: { zh: '切换某一行的选中状态' } },
    { name: 'toggleAllSelection()', desc: { zh: '切换全选状态' } }
  ]
}

const scrollbarEntry: WaterDocEntry = {
  id: 'scrollbar',
  group: 'data',
  name: { zh: 'Scrollbar 滚动条' },
  desc: {
    zh: '模拟原生滚动条的容器组件，支持自定义滚动条尺寸、常显与滚动控制方法。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 height 或 max-height 限制容器高度，超出部分自动出现自定义滚动条。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-scrollbar height="180px" style="width: 100%; max-width: 420px;">
              <div style="padding: 12px 16px; line-height: 1.8; font-size: 13px;">
                <div>第 1 条数据：Water UI 滚动条组件</div>
                <div>第 2 条数据：支持自定义滚动条样式</div>
                <div>第 3 条数据：支持设置固定高度或最大高度</div>
                <div>第 4 条数据：支持滚动到指定位置</div>
                <div>第 5 条数据：支持监听滚动事件</div>
                <div>第 6 条数据：支持自定义滚动条尺寸</div>
                <div>第 7 条数据：支持常显滚动条</div>
                <div>第 8 条数据：支持横向与纵向滚动</div>
                <div>第 9 条数据：内容超出容器高度时可滚动</div>
                <div>第 10 条数据：结束</div>
              </div>
            </ew-scrollbar>
          `}
        />
      ),
      code: `<ew-scrollbar height="180px">
  <div style="padding: 12px 16px; line-height: 1.8;">
    <div>第 1 条数据：Water UI 滚动条组件</div>
    <div>第 2 条数据：支持自定义滚动条样式</div>
    <!-- 更多内容 -->
  </div>
</ew-scrollbar>`
    },
    {
      title: { zh: '常显滚动条与最大高度' },
      desc: { zh: '设置 always 让滚动条常显，使用 max-height 在内容不足时不占满高度。' },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-scrollbar max-height="140px" always style="width: 100%; max-width: 420px;">
              <div style="padding: 12px 16px; line-height: 1.8; font-size: 13px;">
                <div>内容较少时容器高度自适应</div>
                <div>内容超出 max-height 时出现滚动条</div>
                <div>第 3 行内容</div>
                <div>第 4 行内容</div>
                <div>第 5 行内容</div>
                <div>第 6 行内容</div>
              </div>
            </ew-scrollbar>
          `}
        />
      ),
      code: `<ew-scrollbar max-height="140px" always>
  <div style="padding: 12px 16px; line-height: 1.8;">
    <div>内容较少时容器高度自适应</div>
    <div>内容超出 max-height 时出现滚动条</div>
  </div>
</ew-scrollbar>`
    }
  ],
  props: [
    { name: 'height', type: 'string | number', desc: { zh: '容器固定高度' } },
    { name: 'max-height', type: 'string | number', desc: { zh: '容器最大高度' } },
    { name: 'always', type: 'boolean', default: 'false', desc: { zh: '滚动条是否常显' } },
    { name: 'min-size', type: 'number', default: '20', desc: { zh: '滚动条最小尺寸（像素）' } },
    { name: 'noresize', type: 'boolean', default: 'false', desc: { zh: '是否禁用容器尺寸监听' } },
    { name: 'tag', type: 'string', default: "'div'", desc: { zh: '外层容器标签名' } },
    { name: 'wrap-style / wrap-class', type: 'string', desc: { zh: '包裹容器的行内样式与类名' } },
    { name: 'view-class / view-style', type: 'string', desc: { zh: '内容视图容器的类名与行内样式' } }
  ],
  events: [
    { name: 'scroll', detail: '{ scrollTop: number, scrollLeft: number }', desc: { zh: '滚动时触发' } }
  ],
  methods: [
    { name: 'setHeight(height)', desc: { zh: '设置容器高度' } },
    { name: 'setMaxHeight(maxHeight)', desc: { zh: '设置容器最大高度' } },
    { name: 'setAlways(always)', desc: { zh: '设置滚动条是否常显' } },
    { name: 'setMinSize(minSize)', desc: { zh: '设置滚动条最小尺寸' } },
    { name: 'scrollTo(options | x, y)', desc: { zh: '滚动到指定位置' } },
    { name: 'scrollToTop() / scrollToBottom()', desc: { zh: '滚动到顶部 / 底部' } },
    { name: 'scrollToLeft() / scrollToRight()', desc: { zh: '滚动到左侧 / 右侧' } },
    { name: 'getScrollTop() / getScrollLeft()', desc: { zh: '获取滚动位置' } },
    { name: 'getScrollHeight() / getScrollWidth()', desc: { zh: '获取可滚动内容尺寸' } },
    { name: 'getClientHeight() / getClientWidth()', desc: { zh: '获取可视区域尺寸' } },
    { name: 'forceUpdateScrollbar()', desc: { zh: '强制更新滚动条' } }
  ],
  slots: [{ name: 'default', desc: { zh: '滚动内容' } }]
}

export default defineEntries([tableEntry, scrollbarEntry])

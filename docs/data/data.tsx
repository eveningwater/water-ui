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
    },
    {
      title: { zh: '序号、对齐与默认排序' },
      desc: {
        zh: 'type="index" 生成序号列，align / header-align 控制单元格与表头对齐，default-sort 设置初始排序。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-table
              default-sort='{"prop":"score","order":"descending"}'
              data='[{"name":"张三","score":86,"city":"北京"},{"name":"李四","score":92,"city":"上海"},{"name":"王五","score":78,"city":"广州"}]'
            >
              <ew-table-column type="index" label="#" width="60"></ew-table-column>
              <ew-table-column prop="name" label="姓名" width="120"></ew-table-column>
              <ew-table-column prop="score" label="分数" width="100" align="center" header-align="center"></ew-table-column>
              <ew-table-column prop="city" label="城市" min-width="120" align="right" header-align="right"></ew-table-column>
            </ew-table>
          `}
        />
      ),
      code: `<ew-table default-sort='{"prop":"score","order":"descending"}'
  data='[{"name":"张三","score":86},{"name":"李四","score":92}]'>
  <ew-table-column type="index" label="#" width="60"></ew-table-column>
  <ew-table-column prop="name" label="姓名"></ew-table-column>
  <ew-table-column prop="score" label="分数" align="center" header-align="center"></ew-table-column>
</ew-table>`
    },
    {
      title: { zh: '展开行' },
      desc: { zh: 'type="expand" 生成展开列，展开状态变化时触发 expand-change 事件。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-table
              id="demo-table-expand"
              data='[{"id":1,"name":"张三","email":"zhangsan@example.com"},{"id":2,"name":"李四","email":"lisi@example.com"}]'
            >
              <ew-table-column type="expand" width="48"></ew-table-column>
              <ew-table-column prop="name" label="姓名"></ew-table-column>
              <ew-table-column prop="email" label="邮箱"></ew-table-column>
            </ew-table>
            <span class="water-demo__label" id="demo-table-expand-log">尚未展开任何行</span>
          `}
          setup={(root) => {
            const table = root.querySelector('#demo-table-expand')!
            const log = root.querySelector('#demo-table-expand-log')!
            const handler = (event: Event) => {
              const detail = (event as CustomEvent).detail
              log.textContent = `${detail.expanded ? '展开' : '收起'}：${detail.row.name}`
            }
            table.addEventListener('expand-change', handler)
            return () => table.removeEventListener('expand-change', handler)
          }}
        />
      ),
      code: `<ew-table data='[{"id":1,"name":"张三","email":"zhangsan@example.com"}]'>
  <ew-table-column type="expand" width="48"></ew-table-column>
  <ew-table-column prop="name" label="姓名"></ew-table-column>
  <ew-table-column prop="email" label="邮箱"></ew-table-column>
</ew-table>

<script>
  const table = document.querySelector('ew-table')
  table.addEventListener('expand-change', (event) => {
    console.log('展开状态：', event.detail.expanded, event.detail.row)
  })
</script>`
    },
    {
      title: { zh: '尺寸、隐藏表头与空数据' },
      desc: {
        zh: 'size 支持 small / medium / large；show-header="false" 隐藏表头；empty-text 自定义空数据文案。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-table
              size="small"
              stripe
              data='[{"name":"张三","score":86},{"name":"李四","score":92}]'
            >
              <ew-table-column prop="name" label="姓名"></ew-table-column>
              <ew-table-column prop="score" label="分数" align="center"></ew-table-column>
            </ew-table>
            <ew-table
              size="large"
              border
              data='[{"name":"张三","score":86},{"name":"李四","score":92}]'
            >
              <ew-table-column prop="name" label="姓名"></ew-table-column>
              <ew-table-column prop="score" label="分数" align="center"></ew-table-column>
            </ew-table>
            <ew-table show-header="false" data='[{"name":"张三","score":86}]'>
              <ew-table-column prop="name" label="姓名"></ew-table-column>
              <ew-table-column prop="score" label="分数" align="center"></ew-table-column>
            </ew-table>
            <ew-table empty-text="没有匹配的数据" data='[]'>
              <ew-table-column prop="name" label="姓名"></ew-table-column>
              <ew-table-column prop="score" label="分数"></ew-table-column>
            </ew-table>
          `}
        />
      ),
      code: `<ew-table size="small" stripe data='[{"name":"张三","score":86}]'>
  <ew-table-column prop="name" label="姓名"></ew-table-column>
  <ew-table-column prop="score" label="分数"></ew-table-column>
</ew-table>

<ew-table show-header="false" data='[{"name":"张三","score":86}]'>
  <ew-table-column prop="name" label="姓名"></ew-table-column>
</ew-table>

<ew-table empty-text="没有匹配的数据" data="[]">
  <ew-table-column prop="name" label="姓名"></ew-table-column>
</ew-table>`
    },
    {
      title: { zh: '合计行' },
      desc: {
        zh: 'show-summary 显示合计行，sum-text 自定义合计文案，通过 summaryMethod 计算各列合计数据。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-table
              id="demo-table-summary"
              show-summary
              sum-text="总计"
              data='[{"name":"张三","score":86},{"name":"李四","score":92},{"name":"王五","score":78}]'
            >
              <ew-table-column prop="name" label="姓名"></ew-table-column>
              <ew-table-column prop="score" label="分数" align="center"></ew-table-column>
            </ew-table>
          `}
          setup={(root) => {
            const table = root.querySelector('#demo-table-summary') as HTMLElement & {
              summaryMethod?: (param: { data: { name: string; score: number }[] }) => unknown[]
            }
            table.summaryMethod = ({ data }) => [
              '总计',
              `${data.reduce((total, row) => total + row.score, 0)} 分`
            ]
          }}
        />
      ),
      code: `<ew-table id="summary-table" show-summary sum-text="总计"
  data='[{"name":"张三","score":86},{"name":"李四","score":92}]'>
  <ew-table-column prop="name" label="姓名"></ew-table-column>
  <ew-table-column prop="score" label="分数"></ew-table-column>
</ew-table>

<script>
  const table = document.querySelector('#summary-table')
  table.summaryMethod = ({ data }) => [
    '总计',
    data.reduce((total, row) => total + row.score, 0)
  ]
</script>`
    },
    {
      title: { zh: '固定列与溢出提示' },
      desc: {
        zh: 'fixed="left" / fixed="right" 固定列，show-overflow-tooltip 在内容溢出时展示原生提示，table-layout 控制表格布局。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-table
              table-layout="fixed"
              style="display: block; width: 420px;"
              data='[{"id":1,"name":"张三","role":"前端工程师，负责组件库与文档站建设","city":"北京","score":86},{"id":2,"name":"李四","role":"后端工程师，负责服务端接口与数据存储","city":"上海","score":92},{"id":3,"name":"王五","role":"UI 设计师，负责设计系统与视觉规范","city":"广州","score":78}]'
            >
              <ew-table-column prop="id" label="ID" width="80" fixed="left"></ew-table-column>
              <ew-table-column prop="name" label="姓名" width="120" fixed="left"></ew-table-column>
              <ew-table-column prop="role" label="职位" width="220" show-overflow-tooltip></ew-table-column>
              <ew-table-column prop="city" label="城市" width="160" show-overflow-tooltip></ew-table-column>
              <ew-table-column prop="score" label="分数" width="90" align="center" fixed="right"></ew-table-column>
            </ew-table>
          `}
        />
      ),
      code: `<ew-table table-layout="fixed" style="display: block; width: 420px;"
  data='[{"id":1,"name":"张三","role":"前端工程师","city":"北京","score":86}]'>
  <ew-table-column prop="id" label="ID" width="80" fixed="left"></ew-table-column>
  <ew-table-column prop="name" label="姓名" width="120" fixed="left"></ew-table-column>
  <ew-table-column prop="role" label="职位" width="220" show-overflow-tooltip></ew-table-column>
  <ew-table-column prop="score" label="分数" width="90" fixed="right"></ew-table-column>
</ew-table>`
    },
    {
      title: { zh: '当前行高亮与自定义样式' },
      desc: {
        zh: 'highlight-current-row 配合 current-row-key 高亮当前行；row-style / cell-style / header-cell-style 支持 JSON 行内样式，row-class-name / cell-class-name / header-*-class-name 支持自定义类名。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-table
              highlight-current-row
              current-row-key="2"
              row-class-name="water-table-row"
              row-style='{"fontStyle":"italic"}'
              cell-class-name="water-table-cell"
              cell-style='{"color":"#0ea5e9"}'
              header-row-class-name="water-table-header-row"
              header-row-style='{"background":"#f1f5f9"}'
              header-cell-class-name="water-table-header-cell"
              header-cell-style='{"letter-spacing":"1px"}'
              data='[{"id":1,"name":"张三","score":86},{"id":2,"name":"李四","score":92},{"id":3,"name":"王五","score":78}]'
            >
              <ew-table-column prop="name" label="姓名" width="120"></ew-table-column>
              <ew-table-column prop="score" label="分数" width="100" align="center"></ew-table-column>
            </ew-table>
          `}
        />
      ),
      code: `<ew-table highlight-current-row current-row-key="2"
  row-style='{"fontStyle":"italic"}'
  cell-style='{"color":"#0ea5e9"}'
  header-row-style='{"background":"#f1f5f9"}'
  header-cell-style='{"letter-spacing":"1px"}'
  data='[{"id":1,"name":"张三","score":86},{"id":2,"name":"李四","score":92}]'>
  <ew-table-column prop="name" label="姓名"></ew-table-column>
  <ew-table-column prop="score" label="分数"></ew-table-column>
</ew-table>`
    },
    {
      title: { zh: '列配置与实例方法' },
      desc: {
        zh: '通过 columns 属性或 setColumns 设置列配置，列配置支持 formatter；实例方法可动态操作数据、列与选中状态。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-table
              id="demo-table-method"
              row-key="id"
              columns='[{"prop":"id","label":"ID","width":80},{"prop":"name","label":"姓名","width":120},{"prop":"score","label":"分数","width":100,"align":"center"},{"type":"selection","width":48}]'
              data='[{"id":1,"name":"张三","score":86},{"id":2,"name":"李四","score":92}]'
            ></ew-table>
            <div class="water-demo-row">
              <ew-button id="demo-table-append" size="small" type="primary" plain>setData 追加</ew-button>
              <ew-button id="demo-table-toggle-row" size="small" plain>toggleRowSelection</ew-button>
              <ew-button id="demo-table-toggle-all" size="small" plain>toggleAllSelection</ew-button>
              <ew-button id="demo-table-clear" size="small" plain>clearSelection</ew-button>
              <ew-button id="demo-table-columns" size="small" plain>setColumns</ew-button>
            </div>
            <span class="water-demo__label" id="demo-table-method-log"></span>
          `}
          setup={(root) => {
            const table = root.querySelector('#demo-table-method') as HTMLElement & {
              getData?: () => { id: number; name: string; score: number }[]
              setData?: (data: { id: number; name: string; score: number }[]) => void
              getColumns?: () => unknown[]
              setColumns?: (columns: unknown[]) => void
              getSelectedRows?: () => unknown[]
              clearSelection?: () => void
              toggleRowSelection?: (row: unknown, selected?: boolean) => void
              toggleAllSelection?: () => void
            }
            const log = root.querySelector('#demo-table-method-log')!
            let nextId = 3

            const updateLog = () => {
              log.textContent = `数据 ${table.getData?.().length ?? 0} 行，已选 ${
                table.getSelectedRows?.().length ?? 0
              } 行，共 ${table.getColumns?.().length ?? 0} 列`
            }

            const handlers: [string, () => void][] = [
              [
                '#demo-table-append',
                () => {
                  table.setData?.([
                    ...(table.getData?.() ?? []),
                    { id: nextId, name: `赵六${nextId}`, score: 80 + (nextId % 10) }
                  ])
                  nextId += 1
                  updateLog()
                }
              ],
              [
                '#demo-table-toggle-row',
                () => {
                  table.toggleRowSelection?.(table.getData?.()[0])
                  updateLog()
                }
              ],
              [
                '#demo-table-toggle-all',
                () => {
                  table.toggleAllSelection?.()
                  updateLog()
                }
              ],
              [
                '#demo-table-clear',
                () => {
                  table.clearSelection?.()
                  updateLog()
                }
              ],
              [
                '#demo-table-columns',
                () => {
                  table.setColumns?.([
                    { prop: 'id', label: 'ID', width: 80 },
                    { prop: 'name', label: '姓名', width: 120 },
                    { prop: 'score', label: '分数', width: 100, align: 'center' },
                    {
                      prop: 'score',
                      label: '等级',
                      width: 100,
                      align: 'center',
                      formatter: (row: { score: number }) => (row.score >= 90 ? '优秀' : '良好')
                    },
                    { type: 'selection', width: 48 }
                  ])
                  updateLog()
                }
              ]
            ]

            const listeners = handlers.map(([selector, handler]) => {
              const button = root.querySelector(selector)!
              button.addEventListener('click', handler)
              return () => button.removeEventListener('click', handler)
            })
            table.addEventListener('selection-change', updateLog)
            updateLog()

            return () => {
              listeners.forEach((dispose) => dispose())
              table.removeEventListener('selection-change', updateLog)
            }
          }}
        />
      ),
      code: `<ew-table id="method-table"
  columns='[{"prop":"id","label":"ID","width":80},{"prop":"name","label":"姓名"},{"type":"selection","width":48}]'
  data='[{"id":1,"name":"张三","score":86},{"id":2,"name":"李四","score":92}]'
></ew-table>

<script>
  const table = document.querySelector('#method-table')

  table.setData([...table.getData(), { id: 3, name: '王五', score: 78 }])
  table.toggleRowSelection(table.getData()[0])
  table.toggleAllSelection()
  table.clearSelection()
  table.setColumns([
    { prop: 'name', label: '姓名' },
    { prop: 'score', label: '等级', formatter: (row) => (row.score >= 90 ? '优秀' : '良好') }
  ])

  console.log(table.getData(), table.getColumns(), table.getSelectedRows())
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
    { name: 'summary-method', type: '(param: { columns, data }) => any[]', desc: { zh: '合计行数据计算函数，通过 JS 属性 summaryMethod 设置' } },
    { name: 'default-expand-all', type: 'boolean', default: 'false', desc: { zh: '是否默认展开所有行（配合 expand 列使用）' } },
    { name: 'expand-row-keys', type: 'array', desc: { zh: '默认展开的行 key 集合，属性格式为 JSON 数组字符串' } },
    { name: 'row-class-name / cell-class-name', type: 'string', desc: { zh: '行与单元格的自定义类名' } },
    { name: 'row-style / cell-style', type: 'object', desc: { zh: '行与单元格的行内样式，属性格式为 JSON 对象字符串' } },
    { name: 'header-row-class-name / header-cell-class-name', type: 'string', desc: { zh: '表头行与表头单元格的自定义类名' } },
    { name: 'header-row-style / header-cell-style', type: 'object', desc: { zh: '表头行与表头单元格的行内样式，属性格式为 JSON 对象字符串' } },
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
      desc: { zh: '通过 height 限制容器高度，内容超出时出现自定义滚动条；滚动时触发 scroll 事件并返回当前位置。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-scrollbar id="demo-scrollbar-base" height="180px" style="width: 100%; max-width: 420px;">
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
            <span class="water-demo__label" id="demo-scrollbar-base-log">scrollTop：0，scrollLeft：0</span>
          `}
          setup={(root) => {
            const scrollbar = root.querySelector('#demo-scrollbar-base')!
            const log = root.querySelector('#demo-scrollbar-base-log')!
            const handler = (event: Event) => {
              const detail = (event as CustomEvent).detail as { scrollTop: number; scrollLeft: number }
              log.textContent = `scrollTop：${Math.round(detail.scrollTop)}，scrollLeft：${Math.round(detail.scrollLeft)}`
            }
            scrollbar.addEventListener('scroll', handler)
            return () => scrollbar.removeEventListener('scroll', handler)
          }}
        />
      ),
      code: `<ew-scrollbar height="180px">
  <div style="padding: 12px 16px; line-height: 1.8;">
    <div>第 1 条数据：Water UI 滚动条组件</div>
    <div>第 2 条数据：支持自定义滚动条样式</div>
    <!-- 更多内容 -->
  </div>
</ew-scrollbar>

<script>
  const scrollbar = document.querySelector('ew-scrollbar')
  scrollbar.addEventListener('scroll', (event) => {
    console.log('滚动位置：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '最大高度、常显与最小尺寸' },
      desc: {
        zh: 'max-height 让容器在内容不足时自适应高度；always 让滚动条常显；min-size 控制滑块的最小像素尺寸。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-scrollbar max-height="140px" always min-size="40" style="width: 100%; max-width: 420px;">
              <div style="padding: 12px 16px; line-height: 1.8; font-size: 13px;">
                <div>内容较少时容器高度自适应</div>
                <div>内容超出 max-height 时出现滚动条</div>
                <div>第 3 行内容</div>
                <div>第 4 行内容</div>
                <div>第 5 行内容</div>
                <div>第 6 行内容</div>
                <div>第 7 行内容</div>
              </div>
            </ew-scrollbar>
            <ew-scrollbar max-height="120px" style="width: 100%; max-width: 420px;">
              <div style="padding: 12px 16px; line-height: 1.8; font-size: 13px;">
                <div>内容未超出 max-height，不显示滚动条</div>
                <div>第二行内容</div>
              </div>
            </ew-scrollbar>
          `}
        />
      ),
      code: `<ew-scrollbar max-height="140px" always min-size="40">
  <div style="padding: 12px 16px; line-height: 1.8;">
    <div>内容较少时容器高度自适应</div>
    <div>内容超出 max-height 时出现滚动条</div>
  </div>
</ew-scrollbar>

<ew-scrollbar max-height="120px">
  <div>内容未超出 max-height，不显示滚动条</div>
</ew-scrollbar>`
    },
    {
      title: { zh: '横向滚动与自定义样式' },
      desc: {
        zh: 'tag 自定义内容视图标签；wrap-class / wrap-style 作用于包裹层，view-class / view-style 作用于内容视图；内容超宽时出现横向滚动条。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--block"
          html={`
            <ew-scrollbar
              tag="section"
              height="96px"
              wrap-class="demo-scrollbar-wrap"
              wrap-style="padding: 4px;"
              view-class="demo-scrollbar-view"
              view-style="display: flex; gap: 8px; width: max-content; padding: 8px;"
              style="width: 100%; max-width: 420px;"
            >
              <div style="width: 120px; height: 56px; border-radius: 6px; background: #ecf5ff; color: #409eff; display: flex; align-items: center; justify-content: center; font-size: 13px;">卡片 1</div>
              <div style="width: 120px; height: 56px; border-radius: 6px; background: #f0f9eb; color: #67c23a; display: flex; align-items: center; justify-content: center; font-size: 13px;">卡片 2</div>
              <div style="width: 120px; height: 56px; border-radius: 6px; background: #fdf6ec; color: #e6a23c; display: flex; align-items: center; justify-content: center; font-size: 13px;">卡片 3</div>
              <div style="width: 120px; height: 56px; border-radius: 6px; background: #fef0f0; color: #f56c6c; display: flex; align-items: center; justify-content: center; font-size: 13px;">卡片 4</div>
              <div style="width: 120px; height: 56px; border-radius: 6px; background: #f4f4f5; color: #909399; display: flex; align-items: center; justify-content: center; font-size: 13px;">卡片 5</div>
            </ew-scrollbar>
          `}
        />
      ),
      code: `<ew-scrollbar
  tag="section"
  height="96px"
  wrap-class="demo-scrollbar-wrap"
  wrap-style="padding: 4px;"
  view-class="demo-scrollbar-view"
  view-style="display: flex; gap: 8px; width: max-content;"
>
  <div class="demo-card">卡片 1</div>
  <div class="demo-card">卡片 2</div>
  <div class="demo-card">卡片 3</div>
</ew-scrollbar>`
    },
    {
      title: { zh: '实例方法控制滚动' },
      desc: {
        zh: '通过 scrollTo / scrollToTop / scrollToBottom / scrollToLeft / scrollToRight 控制滚动位置，并通过 get 系列方法读取滚动信息。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-scrollbar id="demo-scrollbar-method" height="140px" style="width: 100%; max-width: 420px;">
              <div style="padding: 12px; display: flex; flex-direction: column; gap: 8px;">
                <div style="height: 40px; line-height: 40px; padding: 0 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">第 1 行</div>
                <div style="height: 40px; line-height: 40px; padding: 0 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">第 2 行</div>
                <div style="height: 40px; line-height: 40px; padding: 0 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">第 3 行</div>
                <div style="height: 40px; line-height: 40px; padding: 0 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">第 4 行</div>
                <div style="height: 40px; line-height: 40px; padding: 0 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">第 5 行</div>
                <div style="height: 40px; line-height: 40px; padding: 0 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">第 6 行</div>
                <div style="height: 40px; line-height: 40px; padding: 0 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">第 7 行</div>
              </div>
            </ew-scrollbar>
            <div class="water-demo-row">
              <ew-button id="demo-scrollbar-top" size="small" plain>scrollToTop</ew-button>
              <ew-button id="demo-scrollbar-bottom" size="small" plain>scrollToBottom</ew-button>
              <ew-button id="demo-scrollbar-to" size="small" plain>scrollTo(60)</ew-button>
              <ew-button id="demo-scrollbar-height" size="small" plain>setHeight(200)</ew-button>
              <ew-button id="demo-scrollbar-max-height" size="small" plain>setMaxHeight(240)</ew-button>
            </div>
            <div class="water-demo-row">
              <ew-button id="demo-scrollbar-always" size="small" plain>setAlways(true)</ew-button>
              <ew-button id="demo-scrollbar-min-size" size="small" plain>setMinSize(40)</ew-button>
              <ew-button id="demo-scrollbar-force" size="small" plain>forceUpdateScrollbar</ew-button>
            </div>
            <span class="water-demo__label" id="demo-scrollbar-method-log"></span>
          `}
          setup={(root) => {
            const scrollbar = root.querySelector('#demo-scrollbar-method') as HTMLElement & {
              scrollTo?: (options: ScrollToOptions) => void
              scrollToTop?: () => void
              scrollToBottom?: () => void
              setHeight?: (height: string | number) => void
              setMaxHeight?: (maxHeight: string | number) => void
              setAlways?: (always: boolean) => void
              setMinSize?: (minSize: number) => void
              forceUpdateScrollbar?: () => void
              getScrollTop?: () => number
              getScrollLeft?: () => number
              getScrollHeight?: () => number
              getClientHeight?: () => number
            }
            const log = root.querySelector('#demo-scrollbar-method-log')!

            const updateLog = () => {
              log.textContent = `scrollTop：${Math.round(scrollbar.getScrollTop?.() ?? 0)}，scrollLeft：${Math.round(
                scrollbar.getScrollLeft?.() ?? 0
              )}，内容高度：${scrollbar.getScrollHeight?.() ?? 0}，可视高度：${scrollbar.getClientHeight?.() ?? 0}`
            }

            const handlers: [string, () => void][] = [
              ['#demo-scrollbar-top', () => scrollbar.scrollToTop?.()],
              ['#demo-scrollbar-bottom', () => scrollbar.scrollToBottom?.()],
              ['#demo-scrollbar-to', () => scrollbar.scrollTo?.({ top: 60 })],
              ['#demo-scrollbar-height', () => scrollbar.setHeight?.(200)],
              ['#demo-scrollbar-max-height', () => scrollbar.setMaxHeight?.(240)],
              ['#demo-scrollbar-always', () => scrollbar.setAlways?.(true)],
              ['#demo-scrollbar-min-size', () => scrollbar.setMinSize?.(40)],
              ['#demo-scrollbar-force', () => scrollbar.forceUpdateScrollbar?.()]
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
            scrollbar.addEventListener('scroll', updateLog)
            updateLog()

            return () => {
              listeners.forEach((dispose) => dispose())
              scrollbar.removeEventListener('scroll', updateLog)
            }
          }}
        />
      ),
      code: `<ew-scrollbar id="method-scrollbar" height="140px">
  <div style="padding: 12px;">滚动内容</div>
</ew-scrollbar>

<script>
  const scrollbar = document.querySelector('#method-scrollbar')

  scrollbar.scrollToTop()
  scrollbar.scrollToBottom()
  scrollbar.scrollTo({ top: 60 })
  scrollbar.setHeight(200)
  scrollbar.setMaxHeight(240)
  scrollbar.setAlways(true)
  scrollbar.setMinSize(40)
  scrollbar.forceUpdateScrollbar()

  console.log(scrollbar.getScrollTop(), scrollbar.getScrollLeft())
  console.log(scrollbar.getScrollHeight(), scrollbar.getScrollWidth())
  console.log(scrollbar.getClientHeight(), scrollbar.getClientWidth())
</script>`
    },
    {
      title: { zh: '尺寸监听与 noresize' },
      desc: {
        zh: '默认通过 ResizeObserver 监听容器尺寸变化并自动更新滚动条；设置 noresize 后不再监听，需要手动调用 forceUpdateScrollbar 更新。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div id="demo-scrollbar-resize-box" style="width: 100%; max-width: 420px; transition: width 0.2s;">
              <ew-scrollbar id="demo-scrollbar-resize" height="110px" style="width: 100%;">
                <div style="display: flex; gap: 8px; width: max-content; padding: 8px;">
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #ecf5ff; border-radius: 4px; font-size: 13px;">默认监听</div>
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #ecf5ff; border-radius: 4px; font-size: 13px;">自动更新</div>
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #ecf5ff; border-radius: 4px; font-size: 13px;">滚动条尺寸</div>
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #ecf5ff; border-radius: 4px; font-size: 13px;">卡片 4</div>
                </div>
              </ew-scrollbar>
              <ew-scrollbar id="demo-scrollbar-noresize" height="110px" noresize style="width: 100%; margin-top: 8px;">
                <div style="display: flex; gap: 8px; width: max-content; padding: 8px;">
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #f0f9eb; border-radius: 4px; font-size: 13px;">noresize</div>
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #f0f9eb; border-radius: 4px; font-size: 13px;">不监听尺寸</div>
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #f0f9eb; border-radius: 4px; font-size: 13px;">手动更新</div>
                  <div style="width: 120px; height: 40px; line-height: 40px; text-align: center; background: #f0f9eb; border-radius: 4px; font-size: 13px;">卡片 4</div>
                </div>
              </ew-scrollbar>
            </div>
            <div class="water-demo-row">
              <ew-button id="demo-scrollbar-narrow" size="small" plain>宽度 60%</ew-button>
              <ew-button id="demo-scrollbar-wide" size="small" plain>宽度 100%</ew-button>
              <ew-button id="demo-scrollbar-update" size="small" plain>forceUpdateScrollbar</ew-button>
            </div>
            <span class="water-demo__label" id="demo-scrollbar-resize-log"></span>
          `}
          setup={(root) => {
            const box = root.querySelector('#demo-scrollbar-resize-box') as HTMLElement
            const resizeScrollbar = root.querySelector('#demo-scrollbar-resize') as HTMLElement & {
              getClientWidth?: () => number
              forceUpdateScrollbar?: () => void
            }
            const noresizeScrollbar = root.querySelector('#demo-scrollbar-noresize') as HTMLElement & {
              getClientWidth?: () => number
              forceUpdateScrollbar?: () => void
            }
            const log = root.querySelector('#demo-scrollbar-resize-log')!

            const updateLog = () => {
              log.textContent = `容器宽度：${Math.round(box.getBoundingClientRect().width)}px，默认监听可视宽度：${
                resizeScrollbar.getClientWidth?.() ?? 0
              }px`
            }

            const handlers: [string, () => void][] = [
              ['#demo-scrollbar-narrow', () => { box.style.width = '60%' }],
              ['#demo-scrollbar-wide', () => { box.style.width = '100%' }],
              [
                '#demo-scrollbar-update',
                () => {
                  resizeScrollbar.forceUpdateScrollbar?.()
                  noresizeScrollbar.forceUpdateScrollbar?.()
                }
              ]
            ]

            const listeners = handlers.map(([selector, handler]) => {
              const button = root.querySelector(selector)!
              const listener = () => {
                handler()
                setTimeout(updateLog, 0)
              }
              button.addEventListener('click', listener)
              return () => button.removeEventListener('click', listener)
            })
            updateLog()

            return () => listeners.forEach((dispose) => dispose())
          }}
        />
      ),
      code: `<div id="resize-box" style="width: 100%;">
  <!-- 默认监听容器尺寸 -->
  <ew-scrollbar height="110px">
    <div style="width: 600px;">横向滚动内容</div>
  </ew-scrollbar>

  <!-- 关闭尺寸监听，需手动更新 -->
  <ew-scrollbar height="110px" noresize>
    <div style="width: 600px;">横向滚动内容</div>
  </ew-scrollbar>
</div>

<script>
  document.querySelector('#resize-box').style.width = '60%'
  document.querySelector('ew-scrollbar[noresize]').forceUpdateScrollbar()
</script>`
    }
  ],
  props: [
    { name: 'height', type: 'string | number', desc: { zh: '容器固定高度，数字按像素处理' } },
    { name: 'max-height', type: 'string | number', desc: { zh: '容器最大高度，数字按像素处理' } },
    { name: 'always', type: 'boolean', default: 'false', desc: { zh: '滚动条是否常显' } },
    { name: 'min-size', type: 'number', default: '20', desc: { zh: '滚动条滑块最小尺寸（像素）' } },
    { name: 'noresize', type: 'boolean', default: 'false', desc: { zh: '是否关闭容器尺寸监听（关闭后需手动调用 forceUpdateScrollbar）' } },
    { name: 'tag', type: 'string', default: "'div'", desc: { zh: '内容视图容器的标签名' } },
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

const tagEntry: WaterDocEntry = {
  id: 'tag',
  group: 'data',
  name: { zh: 'Tag 标签' },
  desc: {
    zh: '用于标记和选择，支持五种类型、三种主题、尺寸、圆角、自定义颜色与可关闭能力。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: 'type 控制颜色，默认 primary；配合 slot 传入标签内容。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-tag>标签一</ew-tag>
            <ew-tag type="success">成功</ew-tag>
            <ew-tag type="info">信息</ew-tag>
            <ew-tag type="warning">警告</ew-tag>
            <ew-tag type="danger">危险</ew-tag>
          `}
        />
      ),
      code: `<ew-tag>标签一</ew-tag>
<ew-tag type="success">成功</ew-tag>
<ew-tag type="info">信息</ew-tag>
<ew-tag type="warning">警告</ew-tag>
<ew-tag type="danger">危险</ew-tag>`
    },
    {
      title: { zh: '主题' },
      desc: {
        zh: 'effect 支持 light（默认浅色底）、dark（实色底）与 plain（描边），可以组合不同类型使用。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-tag effect="dark">深色</ew-tag>
            <ew-tag effect="dark" type="success">深色</ew-tag>
            <ew-tag effect="dark" type="warning">深色</ew-tag>
            <ew-tag effect="dark" type="danger">深色</ew-tag>
            <ew-tag effect="plain">描边</ew-tag>
            <ew-tag effect="plain" type="success">描边</ew-tag>
            <ew-tag effect="plain" type="info">描边</ew-tag>
            <ew-tag effect="plain" type="danger">描边</ew-tag>
          `}
        />
      ),
      code: `<ew-tag effect="dark">深色</ew-tag>
<ew-tag effect="plain" type="success">描边</ew-tag>`
    },
    {
      title: { zh: '尺寸与圆角' },
      desc: { zh: 'size 支持 small、medium（默认）与 large，round 生成胶囊样式。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-tag size="small">小号</ew-tag>
            <ew-tag>默认</ew-tag>
            <ew-tag size="large">大号</ew-tag>
            <ew-tag round>圆角</ew-tag>
            <ew-tag round type="success" effect="dark">圆角</ew-tag>
            <ew-tag round type="warning" effect="plain" size="large">圆角大号</ew-tag>
          `}
        />
      ),
      code: `<ew-tag size="small">小号</ew-tag>
<ew-tag size="large">大号</ew-tag>
<ew-tag round type="success" effect="dark">圆角</ew-tag>`
    },
    {
      title: { zh: '可关闭' },
      desc: {
        zh: '设置 closable 显示关闭按钮，点击派发 close 事件（detail 为 { text }），由使用方决定是否移除节点。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row" id="demo-tag-list">
              <ew-tag closable>前端</ew-tag>
              <ew-tag closable type="success">后端</ew-tag>
              <ew-tag closable type="warning">设计</ew-tag>
              <ew-tag closable type="danger">测试</ew-tag>
            </div>
            <div class="water-demo-row">
              <ew-button size="small" id="demo-tag-reset">恢复全部</ew-button>
              <span class="water-demo__label" id="demo-tag-log">点击标签右侧 × 关闭</span>
            </div>
          `}
          setup={(root) => {
            const list = root.querySelector('#demo-tag-list') as HTMLElement
            const log = root.querySelector('#demo-tag-log') as HTMLElement
            const reset = root.querySelector('#demo-tag-reset') as HTMLElement
            const initial = list.innerHTML

            const onClose = (event: Event) => {
              const detail = (event as CustomEvent).detail
              log.textContent = `已关闭：${detail?.text || ''}`
              ;(event.target as HTMLElement).remove()
            }
            const onReset = () => {
              list.innerHTML = initial
              log.textContent = '已恢复全部标签'
            }

            list.addEventListener('close', onClose)
            reset.addEventListener('click', onReset)

            return () => {
              list.removeEventListener('close', onClose)
              reset.removeEventListener('click', onReset)
            }
          }}
        />
      ),
      code: `const tag = document.querySelector('ew-tag')

tag.addEventListener('close', (event) => {
  console.log('关闭的标签：', event.detail.text)
  event.target.remove()
})`
    },
    {
      title: { zh: '动态添加' },
      desc: { zh: '标签是独立的自定义元素，可以按需创建、插入与移除。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row" id="demo-tag-dynamic">
              <ew-tag closable>默认标签</ew-tag>
            </div>
            <div class="water-demo-row">
              <ew-input id="demo-tag-input" placeholder="输入标签内容" size="small" style="width: 160px;"></ew-input>
              <ew-button size="small" type="primary" id="demo-tag-add">添加标签</ew-button>
            </div>
          `}
          setup={(root) => {
            const list = root.querySelector('#demo-tag-dynamic') as HTMLElement
            const input = root.querySelector('#demo-tag-input') as HTMLElement
            const add = root.querySelector('#demo-tag-add') as HTMLElement

            const onClose = (event: Event) => {
              ;(event.target as HTMLElement).remove()
            }

            const onAdd = () => {
              const inner = input.shadowRoot?.querySelector('input')
              const text = (inner?.value || '').trim()
              if (!text) return

              const tag = document.createElement('ew-tag')
              tag.setAttribute('closable', '')
              tag.setAttribute('type', 'success')
              tag.textContent = text
              list.appendChild(tag)

              if (inner) {
                inner.value = ''
              }
            }

            list.addEventListener('close', onClose)
            add.addEventListener('click', onAdd)

            return () => {
              list.removeEventListener('close', onClose)
              add.removeEventListener('click', onAdd)
            }
          }}
        />
      ),
      code: `const tag = document.createElement('ew-tag')
tag.setAttribute('closable', '')
tag.setAttribute('type', 'success')
tag.textContent = '新标签'

document.querySelector('#tag-list').appendChild(tag)`
    },
    {
      title: { zh: '自定义颜色' },
      desc: { zh: 'color 可以直接指定背景色，此时文字自动使用白色，适合品牌色场景。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-tag color="#8b5cf6">紫色</ew-tag>
            <ew-tag color="#0f766e">墨绿</ew-tag>
            <ew-tag color="#f97316">橙色</ew-tag>
            <ew-tag color="#334155" closable>深灰</ew-tag>
          `}
        />
      ),
      code: `<ew-tag color="#8b5cf6">紫色</ew-tag>
<ew-tag color="#334155" closable>深灰</ew-tag>`
    }
  ],
  props: [
    {
      name: 'type',
      type: "'primary' | 'success' | 'info' | 'warning' | 'danger'",
      default: "'primary'",
      desc: { zh: '标签类型，error 是 danger 的别名' }
    },
    {
      name: 'effect',
      type: "'light' | 'dark' | 'plain'",
      default: "'light'",
      desc: { zh: '主题，light 为浅色底，dark 为实色底，plain 为描边' }
    },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", desc: { zh: '标签尺寸' } },
    { name: 'closable', type: 'boolean', default: 'false', desc: { zh: '是否显示关闭按钮' } },
    { name: 'round', type: 'boolean', default: 'false', desc: { zh: '是否为胶囊样式' } },
    { name: 'color', type: 'string', desc: { zh: '自定义背景色，设置后文字为白色' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用，禁用后不可关闭' } }
  ],
  events: [
    { name: 'close', detail: '{ text }', desc: { zh: '点击关闭按钮或调用 close() 时触发，由使用方决定是否移除节点' } }
  ],
  methods: [
    { name: 'close()', desc: { zh: '主动关闭标签并派发 close 事件' } },
    { name: 'getText()', desc: { zh: '获取标签文本内容' } }
  ],
  slots: [{ name: 'default', desc: { zh: '标签内容' } }]
}

const cardEntry: WaterDocEntry = {
  id: 'card',
  group: 'data',
  name: { zh: 'Card 卡片' },
  desc: {
    zh: '承载信息的通用容器，支持头部、底部、阴影与无内边距等配置，可作为列表、详情、面板等场景的基础布局单元。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '通过 header 设置头部标题，默认内容区有 20px 内边距。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-card header="卡片标题" style="width: 100%;">
              卡片内容可以是任意 HTML 结构，例如一段说明文字。
            </ew-card>
          `}
        />
      ),
      code: `<ew-card header="卡片标题">
  卡片内容可以是任意 HTML 结构，例如一段说明文字。
</ew-card>`
    },
    {
      title: { zh: '阴影' },
      desc: { zh: 'shadow 支持 always（默认）、hover 与 never，hover 在鼠标移入时展示阴影。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <div class="water-demo-row" style="width: 100%; align-items: stretch; gap: 16px;">
              <ew-card header="always" style="flex: 1;">
                始终显示阴影
              </ew-card>
              <ew-card header="hover" shadow="hover" style="flex: 1;">
                鼠标移入显示阴影
              </ew-card>
              <ew-card header="never" shadow="never" style="flex: 1;">
                不显示阴影
              </ew-card>
            </div>
          `}
        />
      ),
      code: `<ew-card header="always">始终显示阴影</ew-card>
<ew-card header="hover" shadow="hover">鼠标移入显示阴影</ew-card>
<ew-card header="never" shadow="never">不显示阴影</ew-card>`
    },
    {
      title: { zh: '自定义头部与底部' },
      desc: { zh: '使用 slot="header" 与 slot="footer" 可以放操作按钮、链接等内容。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-card style="width: 100%;">
              <span slot="header" style="display: flex; align-items: center; gap: 8px;">
                项目进度
                <ew-tag size="small" type="success">进行中</ew-tag>
              </span>
              <div style="line-height: 1.8;">
                当前已完成 8 个页面，剩余 2 个页面待验收。
              </div>
              <div slot="footer" style="display: flex; gap: 8px;">
                <ew-button size="small" type="primary">查看详情</ew-button>
                <ew-button size="small">稍后处理</ew-button>
              </div>
            </ew-card>
          `}
        />
      ),
      code: `<ew-card>
  <span slot="header">项目进度</span>
  当前已完成 8 个页面，剩余 2 个页面待验收。
  <div slot="footer">
    <ew-button size="small" type="primary">查看详情</ew-button>
  </div>
</ew-card>`
    },
    {
      title: { zh: '无内边距' },
      desc: { zh: 'body-style 可以直接覆盖内容区样式，常用于图片、表格等需要铺满的场景。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-card header="带图片的卡片" body-style="padding: 0" style="width: 100%;">
              <div
                style="height: 120px; background: linear-gradient(135deg, #38bdf8, #6366f1);"
              ></div>
              <div style="padding: 16px 20px;">
                内容区移除默认内边距后，图片可以完整铺满卡片宽度。
              </div>
            </ew-card>
          `}
        />
      ),
      code: `<ew-card header="带图片的卡片" body-style="padding: 0">
  <img src="cover.png" style="width: 100%; display: block;" />
</ew-card>`
    },
    {
      title: { zh: '卡片列表' },
      desc: { zh: '结合数组渲染即可快速搭建卡片列表，配合 hover 阴影有更好的交互反馈。' },
      demo: () => (
        <WaterDemo
          html={`
            <div
              style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; width: 100%;"
            >
              <ew-card header="组件数量" shadow="hover">36 个基础组件已交付</ew-card>
              <ew-card header="单元测试" shadow="hover">覆盖全部属性、事件与公共方法</ew-card>
              <ew-card header="视觉回归" shadow="hover">亮色与暗色主题均有快照守护</ew-card>
            </div>
          `}
        />
      ),
      code: `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;">
  <ew-card header="组件数量" shadow="hover">36 个基础组件已交付</ew-card>
</div>`
    }
  ],
  props: [
    { name: 'header', type: 'string', desc: { zh: '头部标题，也可以用 slot="header" 自定义' } },
    { name: 'footer', type: 'string', desc: { zh: '底部内容，也可以用 slot="footer" 自定义' } },
    {
      name: 'shadow',
      type: "'always' | 'hover' | 'never'",
      default: "'always'",
      desc: { zh: '阴影出现时机' }
    },
    { name: 'body-style', type: 'string', desc: { zh: '内容区行内样式，例如 padding: 0' } }
  ],
  slots: [
    { name: 'default', desc: { zh: '卡片内容' } },
    { name: 'header', desc: { zh: '自定义头部，提供后覆盖 header 属性' } },
    { name: 'footer', desc: { zh: '自定义底部，提供后覆盖 footer 属性' } }
  ]
}

const dividerEntry: WaterDocEntry = {
  id: 'divider',
  group: 'data',
  name: { zh: 'Divider 分割线' },
  desc: {
    zh: '用于分隔不同内容区块，支持水平与垂直两个方向、文字位置以及虚线等线条样式。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '默认渲染一条水平分割线，可以配合文字内容划分区块。' },
      demo: () => (
        <WaterDemo
          html={`
            <div style="width: 100%;">
              上方内容
              <ew-divider></ew-divider>
              下方内容
            </div>
          `}
        />
      ),
      code: `<ew-divider></ew-divider>`
    },
    {
      title: { zh: '带文字' },
      desc: { zh: '默认插槽内容会显示在分割线上，并自动把线条分成两段。' },
      demo: () => (
        <WaterDemo
          html={`
            <div style="width: 100%;">
              <ew-divider>默认居中</ew-divider>
            </div>
          `}
        />
      ),
      code: `<ew-divider>默认居中</ew-divider>`
    },
    {
      title: { zh: '文字位置' },
      desc: { zh: 'content-position 支持 left、center（默认）与 right。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-divider content-position="left">左侧文字</ew-divider>
            <ew-divider>居中文字</ew-divider>
            <ew-divider content-position="right">右侧文字</ew-divider>
          `}
        />
      ),
      code: `<ew-divider content-position="left">左侧文字</ew-divider>
<ew-divider content-position="right">右侧文字</ew-divider>`
    },
    {
      title: { zh: '线条样式' },
      desc: {
        zh: 'border-style 传入任意 CSS border-style；1px 下虚线/点线不容易分辨，可以配合 --ew-divider-width 调粗线条。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-divider style="--ew-divider-width: 2px;"></ew-divider>
            <ew-divider border-style="dashed" style="--ew-divider-width: 2px;"></ew-divider>
            <ew-divider border-style="dotted" style="--ew-divider-width: 2px;">点线</ew-divider>
            <ew-divider border-style="double" style="--ew-divider-width: 4px;"></ew-divider>
          `}
        />
      ),
      code: `<ew-divider style="--ew-divider-width: 2px;"></ew-divider>
<ew-divider border-style="dashed" style="--ew-divider-width: 2px;"></ew-divider>
<ew-divider border-style="dotted" style="--ew-divider-width: 2px;">点线</ew-divider>`
    },
    {
      title: { zh: '垂直分割' },
      desc: { zh: 'direction="vertical" 用于行内元素之间，宿主会自动切换为 inline 布局。' },
      demo: () => (
        <WaterDemo
          html={`
            <span>文字 A</span>
            <ew-divider direction="vertical"></ew-divider>
            <span>文字 B</span>
            <ew-divider direction="vertical"></ew-divider>
            <span>文字 C</span>
          `}
        />
      ),
      code: `<span>文字 A</span>
<ew-divider direction="vertical"></ew-divider>
<span>文字 B</span>`
    }
  ],
  props: [
    {
      name: 'direction',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      desc: { zh: '分割线方向，vertical 用于行内文字之间' }
    },
    {
      name: 'border-style',
      type: 'string',
      default: "'solid'",
      desc: { zh: '线条样式，支持任意 CSS border-style' }
    },
    {
      name: 'content-position',
      type: "'left' | 'center' | 'right'",
      default: "'center'",
      desc: { zh: '文字位置，仅水平分割线有效' }
    }
  ],
  slots: [{ name: 'default', desc: { zh: '分割线上的文字内容' } }]
}

export default defineEntries([tagEntry, cardEntry, dividerEntry, tableEntry, scrollbarEntry])

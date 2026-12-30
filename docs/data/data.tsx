import { WaterDemo } from '../src/WaterDemo'
import { defineEntries, type WaterDocEntry } from '../src/doc'

// 头像示例使用内联 SVG 图片，避免文档示例依赖外部图片资源
const avatarImage = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%2338bdf8'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%23ffffff'/%3E%3Cpath d='M10 64c0-13 10-21 22-21s22 8 22 21' fill='%23ffffff'/%3E%3C/svg%3E`
const avatarImageAlt = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%236366f1'/%3E%3Cstop offset='1' stop-color='%23a855f7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' fill='url(%23g)'/%3E%3Ccircle cx='32' cy='24' r='11' fill='%23ffffff' fill-opacity='0.9'/%3E%3Cpath d='M10 64c0-13 10-21 22-21s22 8 22 21' fill='%23ffffff' fill-opacity='0.9'/%3E%3C/svg%3E`

// 空状态的自定义图片同样使用内联 SVG，避免依赖外部资源
const emptyImage = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='8' y='14' width='48' height='36' rx='4' fill='%23f1f5f9' stroke='%2338bdf8' stroke-width='2'/%3E%3Cpath d='M8 24h48' stroke='%2338bdf8' stroke-width='2'/%3E%3Ccircle cx='15' cy='19' r='1.6' fill='%2338bdf8'/%3E%3Ccircle cx='21' cy='19' r='1.6' fill='%2338bdf8'/%3E%3C/svg%3E`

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

const skeletonEntry: WaterDocEntry = {
  id: 'skeleton',
  group: 'data',
  name: { zh: 'Skeleton 骨架屏' },
  desc: {
    zh: '在数据加载过程中展示占位图形，支持标题、段落行数、头像占位与扫光动画，加载完成后自动切换为真实内容。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '默认渲染标题与 3 行段落占位，最后一行会自动缩短。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-skeleton style="width: 100%;"></ew-skeleton>
          `}
        />
      ),
      code: `<ew-skeleton></ew-skeleton>`
    },
    {
      title: { zh: '行数与标题' },
      desc: { zh: 'rows 控制段落行数，title="false" 可以关闭标题占位，适合纯文本列表场景。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-skeleton rows="5" style="width: 100%;"></ew-skeleton>
            <ew-skeleton rows="2" title="false" style="width: 100%;"></ew-skeleton>
          `}
        />
      ),
      code: `<ew-skeleton rows="5"></ew-skeleton>

<!-- 不展示标题占位 -->
<ew-skeleton rows="2" title="false"></ew-skeleton>`
    },
    {
      title: { zh: '动画与头像' },
      desc: { zh: 'animated 开启扫光动画，avatar 展示头像占位，avatar-size 控制头像尺寸。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-skeleton animated avatar style="width: 100%;"></ew-skeleton>
            <ew-skeleton animated avatar avatar-size="64" rows="4" style="width: 100%;"></ew-skeleton>
          `}
        />
      ),
      code: `<ew-skeleton animated avatar></ew-skeleton>

<!-- 自定义头像尺寸 -->
<ew-skeleton animated avatar avatar-size="64" rows="4"></ew-skeleton>`
    },
    {
      title: { zh: '加载完成切换' },
      desc: {
        zh: '默认插槽放真实内容，loading 为 false 时隐藏占位并展示内容；也可以调用 setLoading 切换状态。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-skeleton id="demo-skeleton-dynamic" loading="false" avatar style="width: 100%;">
              <div class="water-demo-row" style="align-items: center;">
                <ew-avatar src="${avatarImage}" alt="用户头像"></ew-avatar>
                <div>
                  <div style="font-weight: 600;">Water UI</div>
                  <div class="water-demo__label">基于原生 Web Components 的组件库</div>
                </div>
              </div>
            </ew-skeleton>
            <div class="water-demo-row">
              <ew-button size="small" type="primary" id="demo-skeleton-reload">重新加载</ew-button>
              <ew-button size="small" id="demo-skeleton-finish">加载完成</ew-button>
            </div>
          `}
          setup={(root) => {
            const skeleton = root.querySelector('#demo-skeleton-dynamic') as HTMLElement & {
              setLoading: (loading: boolean) => void
            }
            const reload = root.querySelector('#demo-skeleton-reload') as HTMLElement
            const finish = root.querySelector('#demo-skeleton-finish') as HTMLElement

            const onReload = () => skeleton.setLoading(true)
            const onFinish = () => skeleton.setLoading(false)

            reload.addEventListener('click', onReload)
            finish.addEventListener('click', onFinish)

            return () => {
              reload.removeEventListener('click', onReload)
              finish.removeEventListener('click', onFinish)
            }
          }}
        />
      ),
      code: `<ew-skeleton id="skeleton" loading="false" avatar>
  <div>真实内容</div>
</ew-skeleton>
<ew-button id="reload">重新加载</ew-button>

<script>
  const skeleton = document.getElementById('skeleton')
  document.getElementById('reload').addEventListener('click', () => {
    skeleton.setLoading(true)
  })
</script>`
    }
  ],
  props: [
    { name: 'rows', type: 'number', default: '3', desc: { zh: '段落占位行数，最后一行会自动缩短' } },
    { name: 'animated', type: 'boolean', default: 'false', desc: { zh: '是否开启扫光动画' } },
    {
      name: 'loading',
      type: 'boolean',
      default: 'true',
      desc: { zh: '是否处于加载中，false 时展示默认插槽的真实内容' }
    },
    { name: 'avatar', type: 'boolean', default: 'false', desc: { zh: '是否展示头像占位' } },
    { name: 'avatar-size', type: 'number', default: '40', desc: { zh: '头像占位尺寸，单位 px' } },
    { name: 'title', type: 'boolean', default: 'true', desc: { zh: '是否展示标题占位' } }
  ],
  methods: [
    { name: 'getLoading()', desc: { zh: '获取当前加载状态' } },
    { name: 'setLoading(loading)', desc: { zh: '切换加载状态，等价于修改 loading 属性' } }
  ],
  slots: [{ name: 'default', desc: { zh: '加载完成后展示的真实内容' } }]
}

const emptyEntry: WaterDocEntry = {
  id: 'empty',
  group: 'data',
  name: { zh: 'Empty 空状态' },
  desc: {
    zh: '用于数据为空、搜索无结果等场景的占位提示，支持自定义描述、图片地址、图片插槽与底部操作区。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '默认展示内置插画与「暂无数据」描述，插画颜色会跟随当前主题。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-empty></ew-empty>
          `}
        />
      ),
      code: `<ew-empty></ew-empty>`
    },
    {
      title: { zh: '自定义描述' },
      desc: { zh: 'description 用于覆盖默认文案，显式传入空字符串可以隐藏描述。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-empty description="还没有任何订单"></ew-empty>
            <ew-empty description=""></ew-empty>
          `}
        />
      ),
      code: `<ew-empty description="还没有任何订单"></ew-empty>

<!-- 传空字符串隐藏描述 -->
<ew-empty description=""></ew-empty>`
    },
    {
      title: { zh: '自定义图片' },
      desc: { zh: 'image 传入图片地址，image-size 控制图片区域尺寸；也可以用 slot="image" 传入完整内容。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-empty image="${emptyImage}" image-size="120" description="没有匹配的搜索结果"></ew-empty>
            <ew-empty image-size="80">
              <span slot="image" style="font-size: 56px;">📭</span>
              <ew-button size="small" type="primary">新建项目</ew-button>
            </ew-empty>
          `}
        />
      ),
      code: `<ew-empty image="empty.png" image-size="120" description="没有匹配的搜索结果"></ew-empty>

<!-- 插槽自定义图片与底部操作 -->
<ew-empty>
  <img slot="image" src="empty.png" alt="" style="width: 80px;" />
  <ew-button size="small" type="primary">新建项目</ew-button>
</ew-empty>`
    },
    {
      title: { zh: '底部操作与动态文案' },
      desc: {
        zh: '默认插槽用于放置底部操作按钮；调用 setDescription 可以在筛选、加载等场景下动态更新提示。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-empty id="demo-empty-dynamic" description="暂无待办事项">
              <ew-button size="small" type="primary" id="demo-empty-add">新建待办</ew-button>
            </ew-empty>
            <span class="water-demo__label" id="demo-empty-log">空状态：暂无待办事项</span>
          `}
          setup={(root) => {
            const empty = root.querySelector('#demo-empty-dynamic') as HTMLElement & {
              getDescription: () => string
              setDescription: (description: string) => void
            }
            const add = root.querySelector('#demo-empty-add') as HTMLElement
            const log = root.querySelector('#demo-empty-log') as HTMLElement

            let count = 0
            const onCreate = () => {
              count += 1
              empty.setDescription(`已新建 ${count} 条待办`)
              log.textContent = `空状态：${empty.getDescription()}`
            }

            add.addEventListener('click', onCreate)

            return () => {
              add.removeEventListener('click', onCreate)
            }
          }}
        />
      ),
      code: `<ew-empty id="empty" description="暂无待办事项">
  <ew-button id="create">新建待办</ew-button>
</ew-empty>

<script>
  const empty = document.getElementById('empty')
  document.getElementById('create').addEventListener('click', () => {
    empty.setDescription('已新建 1 条待办')
  })
</script>`
    }
  ],
  props: [
    {
      name: 'description',
      type: 'string',
      default: "'暂无数据'",
      desc: { zh: '描述文字，显式传空字符串可以隐藏描述' }
    },
    { name: 'image', type: 'string', desc: { zh: '自定义图片地址，也可以用 slot="image" 传入完整内容' } },
    { name: 'image-size', type: 'number', default: '100', desc: { zh: '图片区域尺寸，单位 px' } }
  ],
  methods: [
    { name: 'getDescription()', desc: { zh: '获取当前描述文字' } },
    { name: 'setDescription(description)', desc: { zh: '设置描述文字，传空字符串可隐藏描述' } }
  ],
  slots: [
    { name: 'image', desc: { zh: '自定义图片内容，优先于 image 属性' } },
    { name: 'default', desc: { zh: '底部操作区，有内容时才会展示' } }
  ]
}

const avatarEntry: WaterDocEntry = {
  id: 'avatar',
  group: 'data',
  name: { zh: 'Avatar 头像' },
  desc: {
    zh: '用于展示用户或事物的头像，支持图片、文字、内置图标三种回退方式，以及尺寸、形状与图片填充方式。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: '传入 src 展示图片，也可以直接用默认插槽放文字；两者都没有时展示内置用户图标。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-avatar src="${avatarImage}" alt="用户头像"></ew-avatar>
            <ew-avatar src="${avatarImageAlt}" alt="用户头像"></ew-avatar>
            <ew-avatar>水</ew-avatar>
            <ew-avatar></ew-avatar>
          `}
        />
      ),
      code: `<ew-avatar src="https://example.com/avatar.png" alt="用户头像"></ew-avatar>

<!-- 没有图片时用文字兜底 -->
<ew-avatar>水</ew-avatar>

<!-- 图片与文字都没有时展示内置用户图标 -->
<ew-avatar></ew-avatar>`
    },
    {
      title: { zh: '尺寸' },
      desc: { zh: 'size 支持 small、medium（默认）、large，也可以直接传数字或任意 CSS 长度。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-avatar size="small" src="${avatarImage}" alt="小号"></ew-avatar>
            <ew-avatar size="medium" src="${avatarImage}" alt="中号"></ew-avatar>
            <ew-avatar size="large" src="${avatarImage}" alt="大号"></ew-avatar>
            <ew-avatar size="56" src="${avatarImage}" alt="56px"></ew-avatar>
            <ew-avatar size="4rem" src="${avatarImage}" alt="4rem"></ew-avatar>
          `}
        />
      ),
      code: `<ew-avatar size="small" src="avatar.png"></ew-avatar>
<ew-avatar src="avatar.png"></ew-avatar>
<ew-avatar size="large" src="avatar.png"></ew-avatar>

<!-- 自定义尺寸：数字按像素处理 -->
<ew-avatar size="56" src="avatar.png"></ew-avatar>
<ew-avatar size="4rem" src="avatar.png"></ew-avatar>`
    },
    {
      title: { zh: '形状与填充' },
      desc: {
        zh: 'shape 控制圆角，square 会使用主题圆角；fit 与 CSS object-fit 一致，非 cover 时更能看出图片的填充差异。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-avatar src="${avatarImage}" alt="圆形"></ew-avatar>
            <ew-avatar shape="square" src="${avatarImage}" alt="方形"></ew-avatar>
            <ew-avatar shape="square" size="56" src="${avatarImage}" alt="cover"></ew-avatar>
            <ew-avatar shape="square" size="56" fit="contain" src="${avatarImage}" alt="contain"></ew-avatar>
            <ew-avatar shape="square" size="56" fit="none" src="${avatarImage}" alt="none"></ew-avatar>
          `}
        />
      ),
      code: `<ew-avatar src="avatar.png"></ew-avatar>
<ew-avatar shape="square" src="avatar.png"></ew-avatar>

<!-- 图片填充方式 -->
<ew-avatar shape="square" size="56" fit="contain" src="avatar.png"></ew-avatar>`
    },
    {
      title: { zh: '加载失败与动态修改' },
      desc: {
        zh: '图片加载失败时会自动切回插槽内容或内置图标，并派发 error 事件；调用 setSrc 换图会自动重置失败状态。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-avatar id="demo-avatar-dynamic" src="not-found.png">水</ew-avatar>
            <div class="water-demo-row">
              <ew-button size="small" type="primary" id="demo-avatar-valid">加载正常图片</ew-button>
              <ew-button size="small" id="demo-avatar-invalid">加载失败图片</ew-button>
              <span class="water-demo__label" id="demo-avatar-log">头像：加载失败</span>
            </div>
          `}
          setup={(root) => {
            const avatar = root.querySelector('#demo-avatar-dynamic') as HTMLElement & {
              setSrc: (src: string) => void
            }
            const valid = root.querySelector('#demo-avatar-valid') as HTMLElement
            const invalid = root.querySelector('#demo-avatar-invalid') as HTMLElement
            const log = root.querySelector('#demo-avatar-log') as HTMLElement

            const onValid = () => {
              avatar.setSrc(avatarImageAlt)
              log.textContent = '头像：加载正常图片'
            }
            const onInvalid = () => {
              avatar.setSrc('not-found.png')
              log.textContent = '头像：加载失败'
            }

            valid.addEventListener('click', onValid)
            invalid.addEventListener('click', onInvalid)

            return () => {
              valid.removeEventListener('click', onValid)
              invalid.removeEventListener('click', onInvalid)
            }
          }}
        />
      ),
      code: `<ew-avatar id="avatar" src="not-found.png">水</ew-avatar>
<ew-button id="load">加载正常图片</ew-button>

<script>
  const avatar = document.getElementById('avatar')
  avatar.addEventListener('error', ({ detail }) => {
    console.log('加载失败：', detail.src)
  })

  document.getElementById('load').addEventListener('click', () => {
    // 换图会自动重置失败状态
    avatar.setSrc('avatar.png')
  })
</script>`
    }
  ],
  props: [
    { name: 'src', type: 'string', desc: { zh: '图片地址，加载失败时回退到插槽内容或内置图标' } },
    { name: 'alt', type: 'string', desc: { zh: '图片替代文本' } },
    { name: 'srcset', type: 'string', desc: { zh: '响应式图片地址集合' } },
    {
      name: 'size',
      type: "'small' | 'medium' | 'large' | number | string",
      default: "'medium'",
      desc: { zh: '头像尺寸，数字按像素处理，也可传任意 CSS 长度' }
    },
    {
      name: 'shape',
      type: "'circle' | 'square'",
      default: "'circle'",
      desc: { zh: '头像形状，square 使用主题圆角' }
    },
    {
      name: 'fit',
      type: "'fill' | 'contain' | 'cover' | 'none' | 'scale-down'",
      default: "'cover'",
      desc: { zh: '图片填充方式，取值同 CSS object-fit' }
    }
  ],
  events: [{ name: 'error', detail: '{ src }', desc: { zh: '图片加载失败时触发' } }],
  methods: [
    { name: 'getSrc()', desc: { zh: '获取当前图片地址' } },
    { name: 'setSrc(src)', desc: { zh: '设置图片地址，会自动重置加载失败状态' } }
  ],
  slots: [{ name: 'default', desc: { zh: '文字或自定义占位内容，优先于内置用户图标' } }]
}

const badgeEntry: WaterDocEntry = {
  id: 'badge',
  group: 'data',
  name: { zh: 'Badge 徽标' },
  desc: {
    zh: '用于展示消息数量或状态标记，默认定位在包裹元素的右上角，也支持独立展示、小圆点与数字上限。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: { zh: '默认插槽包裹目标元素，徽标会自动定位到右上角；不传插槽内容时徽标独立展示。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-badge value="5">
              <ew-button>消息</ew-button>
            </ew-badge>
            <ew-badge value="12" type="primary">
              <ew-button plain>评论</ew-button>
            </ew-badge>
            <ew-badge value="99">
              <ew-button plain>通知</ew-button>
            </ew-badge>
            <ew-badge value="new" type="success"></ew-badge>
          `}
        />
      ),
      code: `<ew-badge value="5">
  <ew-button>消息</ew-button>
</ew-badge>

<!-- 没有插槽内容时独立展示 -->
<ew-badge value="new" type="success"></ew-badge>`
    },
    {
      title: { zh: '最大值' },
      desc: { zh: 'value 为数字时，超过 max（默认 99）会显示为「max+」；文本内容不受 max 影响。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-badge value="120">
              <ew-button>默认上限 99</ew-button>
            </ew-badge>
            <ew-badge value="120" max="200">
              <ew-button>上限 200</ew-button>
            </ew-badge>
            <ew-badge value="120" max="10" type="warning">
              <ew-button>上限 10</ew-button>
            </ew-badge>
            <ew-badge value="hot" type="info"></ew-badge>
          `}
        />
      ),
      code: `<ew-badge value="120">
  <ew-button>默认上限 99</ew-button>
</ew-badge>

<ew-badge value="120" max="10">
  <ew-button>上限 10</ew-button>
</ew-badge>`
    },
    {
      title: { zh: '类型与小圆点' },
      desc: {
        zh: 'type 支持 primary、success、warning、danger（默认）与 info；is-dot 只显示一个小圆点，适合表示有新内容。'
      },
      demo: () => (
        <WaterDemo
          html={`
            <ew-badge value="3" type="primary"><ew-button plain>主要</ew-button></ew-badge>
            <ew-badge value="3" type="success"><ew-button plain>成功</ew-button></ew-badge>
            <ew-badge value="3" type="warning"><ew-button plain>警告</ew-button></ew-badge>
            <ew-badge value="3" type="info"><ew-button plain>信息</ew-button></ew-badge>
            <ew-badge is-dot><ew-button plain>圆点</ew-button></ew-badge>
            <ew-badge is-dot type="success"><ew-button plain>圆点</ew-button></ew-badge>
          `}
        />
      ),
      code: `<ew-badge value="3" type="success">
  <ew-button plain>成功</ew-button>
</ew-badge>

<!-- 小圆点 -->
<ew-badge is-dot>
  <ew-button plain>圆点</ew-button>
</ew-badge>`
    },
    {
      title: { zh: '零值与隐藏' },
      desc: { zh: 'value 为 0 时默认隐藏，需要展示时打开 show-zero；hidden 只隐藏徽标，不影响包裹元素。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-badge value="0"><ew-button plain>默认隐藏</ew-button></ew-badge>
            <ew-badge value="0" show-zero><ew-button plain>显示 0</ew-button></ew-badge>
            <ew-badge value="8" hidden><ew-button plain>隐藏徽标</ew-button></ew-badge>
          `}
        />
      ),
      code: `<ew-badge value="0">
  <ew-button>默认隐藏</ew-button>
</ew-badge>

<ew-badge value="0" show-zero>
  <ew-button>显示 0</ew-button>
</ew-badge>

<!-- 只隐藏徽标，按钮仍然可见 -->
<ew-badge value="8" hidden>
  <ew-button>隐藏徽标</ew-button>
</ew-badge>`
    },
    {
      title: { zh: '动态修改' },
      desc: { zh: '调用 setValue 更新数量，配合 getValue 读取当前展示的文字。' },
      demo: () => (
        <WaterDemo
          html={`
            <ew-badge id="demo-badge-dynamic" value="0" show-zero>
              <ew-button>收件箱</ew-button>
            </ew-badge>
            <div class="water-demo-row">
              <ew-button size="small" type="primary" id="demo-badge-add">新增一条</ew-button>
              <ew-button size="small" id="demo-badge-reset">清零</ew-button>
              <span class="water-demo__label" id="demo-badge-log">当前徽标：0</span>
            </div>
          `}
          setup={(root) => {
            const badge = root.querySelector('#demo-badge-dynamic') as HTMLElement & {
              getValue: () => string
              setValue: (value: number | string) => void
            }
            const add = root.querySelector('#demo-badge-add') as HTMLElement
            const reset = root.querySelector('#demo-badge-reset') as HTMLElement
            const log = root.querySelector('#demo-badge-log') as HTMLElement

            let count = 0
            const syncLog = () => {
              log.textContent = `当前徽标：${badge.getValue()}`
            }
            const onAdd = () => {
              count += 1
              badge.setValue(count)
              syncLog()
            }
            const onReset = () => {
              count = 0
              badge.setValue(0)
              syncLog()
            }

            add.addEventListener('click', onAdd)
            reset.addEventListener('click', onReset)

            return () => {
              add.removeEventListener('click', onAdd)
              reset.removeEventListener('click', onReset)
            }
          }}
        />
      ),
      code: `<ew-badge id="badge" value="0" show-zero>
  <ew-button>收件箱</ew-button>
</ew-badge>
<ew-button id="add">新增一条</ew-button>

<script>
  const badge = document.getElementById('badge')
  let count = 0
  document.getElementById('add').addEventListener('click', () => {
    count += 1
    badge.setValue(count)
  })
</script>`
    }
  ],
  props: [
    {
      name: 'value',
      type: 'number | string',
      desc: { zh: '展示内容，数字超过 max 时显示为 max+，文本内容原样展示' }
    },
    { name: 'max', type: 'number', default: '99', desc: { zh: '数字上限，超出后显示省略形式' } },
    { name: 'is-dot', type: 'boolean', default: 'false', desc: { zh: '是否只显示一个小圆点' } },
    {
      name: 'hidden',
      type: 'boolean',
      default: 'false',
      desc: { zh: '是否隐藏徽标，只隐藏徽标本身，包裹的元素仍然可见' }
    },
    {
      name: 'type',
      type: "'primary' | 'success' | 'warning' | 'danger' | 'info'",
      default: "'danger'",
      desc: { zh: '徽标颜色类型' }
    },
    {
      name: 'show-zero',
      type: 'boolean',
      default: 'false',
      desc: { zh: 'value 为 0 时是否显示徽标' }
    }
  ],
  methods: [
    { name: 'getValue()', desc: { zh: '获取当前展示的文字，隐藏或小圆点模式下为空字符串' } },
    { name: 'setValue(value)', desc: { zh: '设置徽标内容，等价于修改 value 属性' } }
  ],
  slots: [{ name: 'default', desc: { zh: '徽标包裹的目标元素，不提供时徽标独立展示' } }]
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
            <div style="display: flex; flex-direction: column; gap: 6px; width: 100%;">
              <span style="font-size: 12px; color: #64748b;">solid（2px）</span>
              <ew-divider style="--ew-divider-width: 2px;"></ew-divider>
              <span style="font-size: 12px; color: #64748b;">dashed（2px）</span>
              <ew-divider border-style="dashed" style="--ew-divider-width: 2px;"></ew-divider>
              <span style="font-size: 12px; color: #64748b;">dotted（3px）</span>
              <ew-divider border-style="dotted" style="--ew-divider-width: 3px;"></ew-divider>
              <span style="font-size: 12px; color: #64748b;">double（4px）</span>
              <ew-divider border-style="double" style="--ew-divider-width: 4px;"></ew-divider>
            </div>
          `}
        />
      ),
      code: `<ew-divider style="--ew-divider-width: 2px;"></ew-divider>
<ew-divider border-style="dashed" style="--ew-divider-width: 2px;"></ew-divider>
<ew-divider border-style="dotted" style="--ew-divider-width: 3px;"></ew-divider>
<ew-divider border-style="double" style="--ew-divider-width: 4px;"></ew-divider>`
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

const paginationEntry: WaterDocEntry = {
  id: 'pagination',
  group: 'data',
  name: { zh: 'Pagination 分页' },
  desc: {
    zh: '数据量较多时用于分页展示，通过 total、page-size、current-page 控制状态，支持总数、每页条数选择、跳页、省略号页码与多种尺寸。'
  },
  demos: [
    {
      title: { zh: '基础用法' },
      desc: {
        zh: '设置 total 与 page-size 即可渲染分页，默认展示上一页、页码与下一页；翻页时派发 current-change 事件。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-pagination id="demo-pagination-basic" total="100" style="width: 100%;"></ew-pagination>
            <span class="water-demo__label" id="demo-pagination-log">当前页：1</span>
          `}
          setup={(root) => {
            const pagination = root.querySelector('#demo-pagination-basic') as HTMLElement
            const log = root.querySelector('#demo-pagination-log') as HTMLElement

            const onChange = (event: Event) => {
              log.textContent = `当前页：${(event as CustomEvent).detail}`
            }

            pagination.addEventListener('current-change', onChange)

            return () => {
              pagination.removeEventListener('current-change', onChange)
            }
          }}
        />
      ),
      code: `<ew-pagination total="100" page-size="10"></ew-pagination>

<script>
  const pagination = document.querySelector('ew-pagination')
  pagination.addEventListener('current-change', (event) => {
    console.log('当前页：', event.detail)
  })
</script>`
    },
    {
      title: { zh: '完整功能' },
      desc: {
        zh: 'layout 按顺序组合 total、sizes、prev、pager、next、jumper，change 事件同时返回当前页与每页条数。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-pagination
              id="demo-pagination-full"
              total="200"
              layout="total, sizes, prev, pager, next, jumper"
              style="width: 100%;"
            ></ew-pagination>
            <span class="water-demo__label" id="demo-pagination-full-log">等待操作...</span>
          `}
          setup={(root) => {
            const pagination = root.querySelector('#demo-pagination-full') as HTMLElement
            const log = root.querySelector('#demo-pagination-full-log') as HTMLElement

            const onChange = (event: Event) => {
              const detail = (event as CustomEvent).detail
              log.textContent = `第 ${detail.currentPage} 页，每页 ${detail.pageSize} 条`
            }

            pagination.addEventListener('change', onChange)

            return () => {
              pagination.removeEventListener('change', onChange)
            }
          }}
        />
      ),
      code: `<ew-pagination
  total="200"
  layout="total, sizes, prev, pager, next, jumper"
></ew-pagination>

<script>
  const pagination = document.querySelector('ew-pagination')
  pagination.addEventListener('change', (event) => {
    console.log(event.detail.currentPage, event.detail.pageSize)
  })
</script>`
    },
    {
      title: { zh: '背景与尺寸' },
      desc: { zh: 'background 让页码带底色，激活项使用主色填充；small 使用更紧凑的尺寸。' },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-pagination total="120" background style="width: 100%;"></ew-pagination>
            <ew-pagination total="120" background small style="width: 100%;"></ew-pagination>
          `}
        />
      ),
      code: `<ew-pagination total="120" background></ew-pagination>

<!-- 小尺寸 -->
<ew-pagination total="120" background small></ew-pagination>`
    },
    {
      title: { zh: '页码数量与省略号' },
      desc: {
        zh: 'pager-count 控制页码按钮数量（5 - 21 的奇数，默认 7），页数超出时首尾页码固定、中间用省略号占位。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-pagination total="500" pager-count="5" style="width: 100%;"></ew-pagination>
            <ew-pagination total="500" current-page="10" pager-count="9" style="width: 100%;"></ew-pagination>
          `}
        />
      ),
      code: `<ew-pagination total="500" pager-count="5"></ew-pagination>
<ew-pagination total="500" current-page="10" pager-count="9"></ew-pagination>`
    },
    {
      title: { zh: '禁用与单页隐藏' },
      desc: {
        zh: 'disabled 禁用整个分页；hide-on-single-page 在只有一页时自动隐藏，适合数据量较少的列表。'
      },
      demo: () => (
        <WaterDemo
          class="water-demo--column"
          html={`
            <ew-pagination total="100" disabled style="width: 100%;"></ew-pagination>
            <ew-pagination total="8" hide-on-single-page style="width: 100%;"></ew-pagination>
            <span class="water-demo__label">上面的分页只有一页，已自动隐藏</span>
          `}
        />
      ),
      code: `<ew-pagination total="100" disabled></ew-pagination>

<!-- 只有一页时隐藏 -->
<ew-pagination total="8" hide-on-single-page></ew-pagination>`
    }
  ],
  props: [
    { name: 'total', type: 'number', default: '0', desc: { zh: '数据总条数' } },
    { name: 'page-size', type: 'number', default: '10', desc: { zh: '每页条数' } },
    { name: 'current-page', type: 'number', default: '1', desc: { zh: '当前页码，从 1 开始' } },
    {
      name: 'pager-count',
      type: 'number',
      default: '7',
      desc: { zh: '页码按钮数量，5 - 21 之间的奇数，偶数会自动回退' }
    },
    {
      name: 'layout',
      type: 'string',
      default: "'prev, pager, next'",
      desc: { zh: '组合展示的内容，支持 total / sizes / prev / pager / next / jumper' }
    },
    {
      name: 'page-sizes',
      type: 'string',
      default: "'10,20,30,40'",
      desc: { zh: '每页条数候选值，逗号分隔' }
    },
    { name: 'background', type: 'boolean', default: 'false', desc: { zh: '页码是否带背景色' } },
    { name: 'small', type: 'boolean', default: 'false', desc: { zh: '是否使用小尺寸' } },
    { name: 'disabled', type: 'boolean', default: 'false', desc: { zh: '是否禁用分页' } },
    {
      name: 'hide-on-single-page',
      type: 'boolean',
      default: 'false',
      desc: { zh: '只有一页时是否隐藏分页' }
    }
  ],
  events: [
    { name: 'current-change', detail: 'number', desc: { zh: '当前页变化时触发，detail 为新页码' } },
    { name: 'size-change', detail: 'number', desc: { zh: '每页条数变化时触发，detail 为新条数' } },
    {
      name: 'change',
      detail: '{ currentPage, pageSize }',
      desc: { zh: '页码或每页条数变化时触发' }
    },
    {
      name: 'update:current-page',
      detail: 'number',
      desc: { zh: '当前页变化时派发，用于双向绑定' }
    },
    {
      name: 'update:page-size',
      detail: 'number',
      desc: { zh: '每页条数变化时派发，用于双向绑定' }
    }
  ],
  methods: [
    { name: 'getCurrentPage()', desc: { zh: '获取当前页码' } },
    { name: 'setCurrentPage(page)', desc: { zh: '设置当前页码，超出范围会自动裁剪' } },
    { name: 'getPageSize()', desc: { zh: '获取每页条数' } },
    { name: 'setPageSize(size)', desc: { zh: '设置每页条数，当前页超出新页数时自动裁剪' } },
    { name: 'getTotalPages()', desc: { zh: '获取总页数' } }
  ]
}

export default defineEntries([skeletonEntry, emptyEntry, avatarEntry, badgeEntry, tagEntry, cardEntry, dividerEntry, tableEntry, scrollbarEntry, paginationEntry])

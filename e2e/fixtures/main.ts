import '../../packages/themes/src/default.css'
import '../../packages/themes/src/dark.css'
import '../../packages/core/src/index'

const starSvg = `<svg viewBox='0 0 24 24' fill='currentColor'><path d='M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z'/></svg>`

// 内联 SVG 头像，保证 e2e 不依赖外部图片资源
const avatarImage = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%2338bdf8'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%23ffffff'/%3E%3Cpath d='M10 64c0-13 10-21 22-21s22 8 22 21' fill='%23ffffff'/%3E%3C/svg%3E`
const avatarImageAlt = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%236366f1'/%3E%3Cstop offset='1' stop-color='%23a855f7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' fill='url(%23g)'/%3E%3Ccircle cx='32' cy='24' r='11' fill='%23ffffff' fill-opacity='0.9'/%3E%3Cpath d='M10 64c0-13 10-21 22-21s22 8 22 21' fill='%23ffffff' fill-opacity='0.9'/%3E%3C/svg%3E`

// 空状态自定义图片同样使用内联 SVG
const emptyImage = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='8' y='14' width='48' height='36' rx='4' fill='%23f1f5f9' stroke='%2338bdf8' stroke-width='2'/%3E%3Cpath d='M8 24h48' stroke='%2338bdf8' stroke-width='2'/%3E%3Ccircle cx='15' cy='19' r='1.6' fill='%2338bdf8'/%3E%3Ccircle cx='21' cy='19' r='1.6' fill='%2338bdf8'/%3E%3C/svg%3E`

// 结果页自定义图标插槽使用内联 SVG
const resultIcon = `<svg viewBox='0 0 24 24' fill='currentColor' style='width: 100%; height: 100%;'><path d='M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z'/></svg>`

const fixtures: Record<string, string> = {
  button: `
    <div class="fixture-row">
      <ew-button>默认按钮</ew-button>
      <ew-button type="primary">主要按钮</ew-button>
      <ew-button type="success">成功按钮</ew-button>
      <ew-button type="warning">警告按钮</ew-button>
      <ew-button type="danger">危险按钮</ew-button>
      <ew-button type="info">信息按钮</ew-button>
    </div>
    <div class="fixture-row">
      <ew-button type="primary" plain>朴素按钮</ew-button>
      <ew-button type="success" plain>朴素成功</ew-button>
      <ew-button type="warning" plain>朴素警告</ew-button>
      <ew-button type="danger" plain>朴素危险</ew-button>
      <ew-button type="info" plain>朴素信息</ew-button>
    </div>
    <div class="fixture-row">
      <ew-button type="primary" text>文本按钮</ew-button>
      <ew-button type="primary" link>链接按钮</ew-button>
      <ew-button type="primary" round>圆角按钮</ew-button>
      <ew-button type="primary" circle icon="${starSvg}"></ew-button>
      <ew-button type="primary">禁用按钮</ew-button>
      <ew-button type="primary" disabled>已禁用</ew-button>
    </div>
    <div class="fixture-row">
      <ew-button type="primary" size="small">小按钮</ew-button>
      <ew-button type="primary">中按钮</ew-button>
      <ew-button type="primary" size="large">大按钮</ew-button>
      <ew-button type="primary" icon="${starSvg}">带图标</ew-button>
    </div>
  `,
  link: `
    <div class="fixture-row">
      <ew-link>默认链接</ew-link>
      <ew-link type="primary">主要链接</ew-link>
      <ew-link type="success">成功链接</ew-link>
      <ew-link type="warning">警告链接</ew-link>
      <ew-link type="danger">危险链接</ew-link>
      <ew-link type="info">信息链接</ew-link>
    </div>
    <div class="fixture-row">
      <ew-link type="primary" underline>下划线链接</ew-link>
      <ew-link type="success" underline>成功链接</ew-link>
      <ew-link disabled>禁用链接</ew-link>
      <ew-link href="https://example.com" target="_blank" type="primary">外链</ew-link>
    </div>
    <div class="fixture-row">
      <ew-link type="primary"><ew-icon>${starSvg}</ew-icon>收藏</ew-link>
      <ew-link type="success">已完成<ew-icon>${starSvg}</ew-icon></ew-link>
    </div>
  `,
  icon: `
    <div class="fixture-row">
      <ew-icon size="small">${starSvg}</ew-icon>
      <ew-icon>${starSvg}</ew-icon>
      <ew-icon size="large">${starSvg}</ew-icon>
      <ew-icon size="28">${starSvg}</ew-icon>
    </div>
    <div class="fixture-row">
      <ew-icon color="primary">${starSvg}</ew-icon>
      <ew-icon color="success">${starSvg}</ew-icon>
      <ew-icon color="warning">${starSvg}</ew-icon>
      <ew-icon color="danger">${starSvg}</ew-icon>
      <ew-icon color="info">${starSvg}</ew-icon>
      <ew-icon color="crimson">${starSvg}</ew-icon>
    </div>
  `,
  text: `
    <div class="fixture-row">
      <ew-text type="primary">主要文本</ew-text>
      <ew-text type="success">成功文本</ew-text>
      <ew-text type="warning">警告文本</ew-text>
      <ew-text type="danger">危险文本</ew-text>
      <ew-text type="info">信息文本</ew-text>
    </div>
    <div class="fixture-row">
      <ew-text size="large">大号文本</ew-text>
      <ew-text>默认文本</ew-text>
      <ew-text size="small">小号文本</ew-text>
    </div>
    <div class="fixture-row">
      <ew-text weight="bold">加粗文本</ew-text>
      <ew-text weight="light">细体文本</ew-text>
      <ew-text style="italic">斜体文本</ew-text>
      <ew-text style="underline">下划线文本</ew-text>
      <ew-text style="line-through">删除线文本</ew-text>
    </div>
    <div class="fixture-row">
      <ew-text disabled>禁用文本</ew-text>
      <ew-text clickable>可点击文本</ew-text>
      <ew-text truncated style="width: 200px;">截断文本截断文本截断文本截断文本</ew-text>
    </div>
    <div class="fixture-row">
      <ew-text line-clamp="2" style="width: 300px;">多行截断文本多行截断文本多行截断文本多行截断文本多行截断文本多行截断文本多行截断文本多行截断文本多行截断文本</ew-text>
      <ew-text align="center" tag="div" style="width: 140px;">居中对齐</ew-text>
    </div>
  `,
  input: `
    <div class="fixture-row">
      <ew-input id="fixture-input-basic" placeholder="请输入内容" clearable style="width: 220px;"></ew-input>
      <ew-input placeholder="带初始值" value="Water UI" clearable style="width: 220px;"></ew-input>
    </div>
    <div class="fixture-row">
      <ew-input placeholder="小尺寸" size="small" style="width: 180px;"></ew-input>
      <ew-input placeholder="默认尺寸" style="width: 180px;"></ew-input>
      <ew-input placeholder="大尺寸" size="large" style="width: 180px;"></ew-input>
    </div>
    <div class="fixture-row">
      <ew-input type="password" placeholder="请输入密码" value="123456" show-password clearable style="width: 220px;"></ew-input>
      <ew-input placeholder="禁用状态" value="不可编辑" disabled clearable style="width: 220px;"></ew-input>
      <ew-input placeholder="只读状态" value="只读内容" readonly clearable style="width: 220px;"></ew-input>
    </div>
  `,
  'input-number': `
    <div class="fixture-row">
      <ew-input-number model-value="3" min="0" max="10" step="1" style="width: 145px;"></ew-input-number>
      <ew-input-number model-value="2.5" min="0" max="10" step="0.5" precision="1" style="width: 145px;"></ew-input-number>
      <ew-input-number model-value="5" disabled style="width: 145px;"></ew-input-number>
      <ew-input-number model-value="6" readonly style="width: 145px;"></ew-input-number>
    </div>
    <div class="fixture-row">
      <ew-input-number model-value="1" size="small" style="width: 150px;"></ew-input-number>
      <ew-input-number model-value="2" style="width: 150px;"></ew-input-number>
      <ew-input-number model-value="3" size="large" style="width: 150px;"></ew-input-number>
    </div>
    <div class="fixture-row">
      <ew-input-number model-value="4" controls-position="both" style="width: 145px;"></ew-input-number>
      <ew-input-number model-value="4" controls="false" style="width: 145px;"></ew-input-number>
      <ew-input-number model-value="12" clearable placeholder="可清除" style="width: 145px;"></ew-input-number>
      <ew-input-number model-value="0" min="0" max="10" style="width: 145px;"></ew-input-number>
    </div>
  `,
  checkbox: `
    <div class="fixture-row">
      <ew-checkbox label="未选中"></ew-checkbox>
      <ew-checkbox label="已选中" model-value="true"></ew-checkbox>
      <ew-checkbox label="半选" indeterminate></ew-checkbox>
      <ew-checkbox label="禁用" disabled></ew-checkbox>
      <ew-checkbox label="禁用选中" disabled model-value="true"></ew-checkbox>
    </div>
    <div class="fixture-row">
      <ew-checkbox label="带边框" border></ew-checkbox>
      <ew-checkbox label="边框选中" border model-value="true"></ew-checkbox>
      <ew-checkbox label="小号" size="small"></ew-checkbox>
      <ew-checkbox label="大号" size="large" model-value="true"></ew-checkbox>
    </div>
    <div class="fixture-row">
      <ew-checkbox-group button model-value='["sh"]'>
        <ew-checkbox label="北京" value="bj"></ew-checkbox>
        <ew-checkbox label="上海" value="sh"></ew-checkbox>
        <ew-checkbox label="广州" value="gz"></ew-checkbox>
      </ew-checkbox-group>
    </div>
    <div class="fixture-row">
      <ew-checkbox-group vertical border model-value='["1"]'>
        <ew-checkbox label="选项一" value="1"></ew-checkbox>
        <ew-checkbox label="选项二" value="2"></ew-checkbox>
      </ew-checkbox-group>
      <ew-checkbox-group disabled model-value='["b"]'>
        <ew-checkbox label="禁用一" value="a"></ew-checkbox>
        <ew-checkbox label="禁用二" value="b"></ew-checkbox>
      </ew-checkbox-group>
    </div>
    <div class="fixture-row">
      <ew-checkbox-button label="按钮复选框" value="a"></ew-checkbox-button>
      <ew-checkbox-button label="选中按钮" value="b" checked></ew-checkbox-button>
      <ew-checkbox-button label="禁用按钮" value="c" disabled></ew-checkbox-button>
    </div>
  `,
  radio: `
    <div class="fixture-row">
      <ew-radio label="未选中" name="standalone"></ew-radio>
      <ew-radio label="已选中" name="standalone" checked></ew-radio>
      <ew-radio label="禁用" name="standalone" disabled></ew-radio>
      <ew-radio label="禁用选中" name="standalone" disabled checked></ew-radio>
    </div>
    <div class="fixture-row">
      <ew-radio label="小号" size="small"></ew-radio>
      <ew-radio label="大号" size="large" checked></ew-radio>
      <ew-radio label="带边框" border></ew-radio>
      <ew-radio label="边框选中" border checked></ew-radio>
    </div>
    <div class="fixture-row">
      <ew-radio-group model-value="2">
        <ew-radio label="选项一" value="1"></ew-radio>
        <ew-radio label="选项二" value="2"></ew-radio>
        <ew-radio label="禁用项" value="3" disabled></ew-radio>
      </ew-radio-group>
    </div>
    <div class="fixture-row">
      <ew-radio-group button model-value="b">
        <ew-radio label="北京" value="a"></ew-radio>
        <ew-radio label="上海" value="b"></ew-radio>
        <ew-radio label="广州" value="c"></ew-radio>
      </ew-radio-group>
    </div>
    <div class="fixture-row">
      <ew-radio-group vertical model-value="x">
        <ew-radio label="纵向一" value="x"></ew-radio>
        <ew-radio label="纵向二" value="y"></ew-radio>
      </ew-radio-group>
      <ew-radio-group disabled model-value="m">
        <ew-radio label="禁用一" value="m"></ew-radio>
        <ew-radio label="禁用二" value="n"></ew-radio>
      </ew-radio-group>
    </div>
    <div class="fixture-row">
      <ew-radio-button label="按钮单选" name="radio-button" value="1"></ew-radio-button>
      <ew-radio-button label="已选中" name="radio-button" value="2" checked></ew-radio-button>
      <ew-radio-button label="禁用" name="radio-button" value="3" disabled></ew-radio-button>
    </div>
  `,
  select: `
    <div class="fixture-row">
      <ew-select id="fixture-select-basic" placeholder="请选择城市" clearable style="width: 220px;">
        <ew-select-option value="beijing" label="北京"></ew-select-option>
        <ew-select-option value="shanghai" label="上海"></ew-select-option>
        <ew-select-option value="guangzhou" label="广州"></ew-select-option>
        <ew-select-option value="hangzhou" label="杭州" disabled></ew-select-option>
      </ew-select>
      <ew-select value="shanghai" style="width: 220px;">
        <ew-select-option value="beijing" label="北京"></ew-select-option>
        <ew-select-option value="shanghai" label="上海"></ew-select-option>
        <ew-select-option value="guangzhou" label="广州"></ew-select-option>
      </ew-select>
    </div>
    <div class="fixture-row">
      <ew-select id="fixture-select-multiple" multiple collapse-tags style="width: 300px;">
        <ew-select-option value="html" label="HTML"></ew-select-option>
        <ew-select-option value="css" label="CSS"></ew-select-option>
        <ew-select-option value="javascript" label="JavaScript"></ew-select-option>
        <ew-select-option value="typescript" label="TypeScript"></ew-select-option>
      </ew-select>
      <ew-select value="beijing" disabled style="width: 200px;">
        <ew-select-option value="beijing" label="北京"></ew-select-option>
        <ew-select-option value="shanghai" label="上海"></ew-select-option>
      </ew-select>
    </div>
    <div class="fixture-row">
      <ew-select placeholder="小尺寸" size="small" style="width: 160px;"></ew-select>
      <ew-select placeholder="默认尺寸" style="width: 160px;"></ew-select>
      <ew-select placeholder="大尺寸" size="large" style="width: 160px;"></ew-select>
    </div>
    <div class="fixture-row">
      <ew-select id="fixture-select-grouped" placeholder="分组选择" style="width: 220px;">
        <ew-select-option-group label="水果">
          <ew-select-option value="apple" label="苹果"></ew-select-option>
          <ew-select-option value="banana" label="香蕉"></ew-select-option>
        </ew-select-option-group>
        <ew-select-option-group label="蔬菜">
          <ew-select-option value="tomato" label="番茄"></ew-select-option>
          <ew-select-option value="potato" label="土豆"></ew-select-option>
        </ew-select-option-group>
      </ew-select>
    </div>
  `,
  table: `
    <div class="fixture-row">
      <ew-table
        stripe
        border
        style="width: 100%;"
        data='[{"name":"张三","age":28,"role":"前端工程师"},{"name":"李四","age":32,"role":"后端工程师"},{"name":"王五","age":26,"role":"UI 设计师"}]'
      >
        <ew-table-column prop="name" label="姓名"></ew-table-column>
        <ew-table-column prop="age" label="年龄" width="100" align="center"></ew-table-column>
        <ew-table-column prop="role" label="职位"></ew-table-column>
      </ew-table>
    </div>
    <div class="fixture-row">
      <ew-table
        size="small"
        style="width: 100%;"
        data='[{"name":"张三","score":86},{"name":"李四","score":92},{"name":"王五","score":78}]'
      >
        <ew-table-column prop="name" label="姓名"></ew-table-column>
        <ew-table-column prop="score" label="分数" align="center"></ew-table-column>
      </ew-table>
    </div>
    <div class="fixture-row">
      <ew-table
        style="width: 100%;"
        expand-row-keys="[2]"
        data='[{"id":1,"name":"张三","role":"前端工程师"},{"id":2,"name":"李四","role":"后端工程师"}]'
      >
        <ew-table-column type="expand" width="48"></ew-table-column>
        <ew-table-column prop="name" label="姓名"></ew-table-column>
        <ew-table-column prop="role" label="职位"></ew-table-column>
      </ew-table>
    </div>
  `,
  scrollbar: `
    <div class="fixture-row">
      <ew-scrollbar height="140px" always style="width: 300px;">
        <div style="padding: 8px 12px; line-height: 1.8;">
          <div>第 1 条数据</div>
          <div>第 2 条数据</div>
          <div>第 3 条数据</div>
          <div>第 4 条数据</div>
          <div>第 5 条数据</div>
          <div>第 6 条数据</div>
          <div>第 7 条数据</div>
          <div>第 8 条数据</div>
        </div>
      </ew-scrollbar>
    </div>
    <div class="fixture-row">
      <ew-scrollbar height="90px" always style="width: 300px;">
        <div style="display: flex; gap: 8px; width: max-content; padding: 8px;">
          <div style="width: 100px; height: 56px; background: rgba(14, 165, 233, 0.12); border-radius: 6px;"></div>
          <div style="width: 100px; height: 56px; background: rgba(14, 165, 233, 0.12); border-radius: 6px;"></div>
          <div style="width: 100px; height: 56px; background: rgba(14, 165, 233, 0.12); border-radius: 6px;"></div>
          <div style="width: 100px; height: 56px; background: rgba(14, 165, 233, 0.12); border-radius: 6px;"></div>
        </div>
      </ew-scrollbar>
    </div>
  `,
  modal: `
    <ew-modal
      title="提示"
      width="420px"
      top="15vh"
      model-value="true"
      show-cancel-button
      show-confirm-button
      cancel-button-text="取消"
      confirm-button-text="确定"
    >
      <div style="line-height: 1.7;">这是一段弹窗内容，用于视觉回归测试。</div>
    </ew-modal>
  `,
  container: `
    <div class="fixture-row">
      <ew-container
        direction="vertical"
        style="width: 100%; height: 200px; border: 1px solid #e4e7ed; border-radius: 8px; overflow: hidden;"
      >
        <ew-header height="48px"><div class="fixture-pane">Header</div></ew-header>
        <ew-container>
          <ew-aside width="140px"><div class="fixture-pane">Aside</div></ew-aside>
          <ew-main><div class="fixture-pane">Main</div></ew-main>
        </ew-container>
        <ew-footer height="44px"><div class="fixture-pane">Footer</div></ew-footer>
      </ew-container>
    </div>
  `,
  grid: `
    <div class="fixture-row">
      <ew-row gutter="12" style="width: 100%;">
        <ew-col span="8"><div class="fixture-pane">span 8</div></ew-col>
        <ew-col span="8"><div class="fixture-pane">span 8</div></ew-col>
        <ew-col span="8"><div class="fixture-pane">span 8</div></ew-col>
      </ew-row>
      <ew-row gutter="12" style="width: 100%; margin-top: 8px;">
        <ew-col span="6" offset="6"><div class="fixture-pane">span 6 offset 6</div></ew-col>
        <ew-col span="6"><div class="fixture-pane">span 6</div></ew-col>
      </ew-row>
      <ew-row gutter="12" type="flex" justify="space-between" align="middle" style="width: 100%; margin-top: 8px;">
        <ew-col span="4"><div class="fixture-pane">start</div></ew-col>
        <ew-col span="4"><div class="fixture-pane">middle</div></ew-col>
        <ew-col span="4"><div class="fixture-pane">end</div></ew-col>
      </ew-row>
    </div>
  `,
  space: `
    <div class="fixture-row">
      <ew-space size="small">
        <ew-button>按钮 1</ew-button>
        <ew-button>按钮 2</ew-button>
        <ew-button>按钮 3</ew-button>
      </ew-space>
      <ew-space size="large">
        <ew-button type="primary">按钮 1</ew-button>
        <ew-button type="primary">按钮 2</ew-button>
      </ew-space>
    </div>
    <div class="fixture-row">
      <ew-space size="12" spacer="|">
        <span>链接 1</span>
        <span>链接 2</span>
        <span>链接 3</span>
      </ew-space>
    </div>
    <div class="fixture-row">
      <ew-space direction="vertical" size="8">
        <ew-button size="small">第一行</ew-button>
        <ew-button size="small">第二行</ew-button>
      </ew-space>
      <ew-space fill size="12">
        <ew-button type="success" plain>等分 1</ew-button>
        <ew-button type="success" plain>等分 2</ew-button>
      </ew-space>
    </div>
    <div class="fixture-row">
      <ew-space size="small" align="center">
        <ew-space-item><ew-button size="small">Item 1</ew-button></ew-space-item>
        <ew-space-item><ew-button size="small">Item 2</ew-button></ew-space-item>
        <ew-space-item><ew-button size="small">Item 3</ew-button></ew-space-item>
      </ew-space>
    </div>
  `,
  splitter: `
    <div class="fixture-row">
      <ew-splitter id="fixture-splitter-horizontal" style="width: 100%; height: 160px; border: 1px solid #e4e7ed; border-radius: 8px; overflow: hidden;">
        <ew-splitter-pane size="30%" collapsible>
          <div class="fixture-pane">30%</div>
        </ew-splitter-pane>
        <ew-splitter-pane collapsible>
          <div class="fixture-pane">自动分配</div>
        </ew-splitter-pane>
        <ew-splitter-pane>
          <div class="fixture-pane">自动分配</div>
        </ew-splitter-pane>
      </ew-splitter>
    </div>
    <div class="fixture-row">
      <ew-splitter layout="vertical" style="width: 100%; height: 160px; border: 1px solid #e4e7ed; border-radius: 8px; overflow: hidden;">
        <ew-splitter-pane size="50%">
          <div class="fixture-pane">上 50%</div>
        </ew-splitter-pane>
        <ew-splitter-pane>
          <div class="fixture-pane">下 50%</div>
        </ew-splitter-pane>
      </ew-splitter>
    </div>
  `,
  form: `
    <div class="fixture-row" style="align-items: flex-start; gap: 24px;">
      <ew-form id="fixture-form" label-width="76px" model='{"username":"","email":"bad"}' style="width: 340px;">
        <ew-form-item label="用户名" prop="username" required>
          <ew-input placeholder="请输入用户名" clearable></ew-input>
        </ew-form-item>
        <ew-form-item label="邮箱" prop="email" rules='[{"type":"email","message":"邮箱格式不正确"}]'>
          <ew-input value="bad"></ew-input>
        </ew-form-item>
        <ew-form-item label="备注" prop="remark" error="这是手动设置的错误信息">
          <ew-input placeholder="带错误提示"></ew-input>
        </ew-form-item>
        <ew-form-item>
          <ew-button type="primary" id="fixture-form-submit">提交</ew-button>
          <ew-button id="fixture-form-reset" style="margin-left: 8px;">重置</ew-button>
        </ew-form-item>
      </ew-form>
      <div style="width: 240px;">
        <ew-form label-position="top">
          <ew-form-item label="活动名称" prop="name">
            <ew-input placeholder="top 对齐"></ew-input>
          </ew-form-item>
        </ew-form>
        <ew-form inline>
          <ew-form-item label="关键字" prop="keyword">
            <ew-input placeholder="行内" style="width: 130px;"></ew-input>
          </ew-form-item>
        </ew-form>
        <ew-form size="small" disabled model='{"username":"水"}'>
          <ew-form-item label="禁用" prop="username">
            <ew-input value="水"></ew-input>
          </ew-form-item>
        </ew-form>
      </div>
    </div>
    <span class="fixture-label" id="fixture-form-log">表单：无操作</span>
  `,
  alert: `
    <div style="display: flex; flex-direction: column; gap: 12px; width: 100%;">
      <ew-alert
        title="配置已保存"
        type="success"
        show-icon
        description="新的主题配置已生效，刷新页面后仍然保持。"
      ></ew-alert>
      <ew-alert title="这是一条普通提示" type="info"></ew-alert>
      <ew-alert title="请求失败，请稍后重试" type="error" effect="dark" show-icon></ew-alert>
      <ew-alert
        id="fixture-alert-closable"
        title="可关闭提示"
        type="warning"
        show-icon
        closable
        description="点击右侧关闭按钮会派发 close 事件。"
      ></ew-alert>
      <ew-alert
        id="fixture-alert-close-text"
        title="自定义关闭文案"
        type="info"
        closable
        close-text="知道了"
      ></ew-alert>
      <ew-alert id="fixture-alert-slot" type="success" show-icon>
        <span slot="title">插槽标题</span>
        插槽描述内容，由默认插槽提供。
      </ew-alert>
    </div>
    <span class="fixture-label" id="fixture-alert-log">提示：未关闭</span>
  `,
  switch: `
    <div class="fixture-row" style="align-items: center; gap: 12px; width: 100%;">
      <ew-switch></ew-switch>
      <ew-switch checked></ew-switch>
      <ew-switch disabled></ew-switch>
      <ew-switch disabled checked></ew-switch>
      <ew-switch loading></ew-switch>
    </div>
    <div class="fixture-row" style="align-items: center; gap: 12px; width: 100%; margin-top: 16px;">
      <ew-switch active-text="开" inactive-text="关"></ew-switch>
      <ew-switch active-text="启用" inactive-text="停用" checked></ew-switch>
      <ew-switch active-text="开" inactive-text="关" inline-prompt checked></ew-switch>
      <ew-switch active-text="ON" inactive-text="OFF" inline-prompt width="60"></ew-switch>
    </div>
    <div class="fixture-row" style="align-items: center; gap: 12px; width: 100%; margin-top: 16px;">
      <ew-switch id="fixture-switch-toggle" active-color="#16a34a" inactive-color="#94a3b8"></ew-switch>
      <ew-switch width="60" checked></ew-switch>
      <ew-switch size="small" checked></ew-switch>
      <ew-switch size="large" checked></ew-switch>
      <ew-switch id="fixture-switch-blocked"></ew-switch>
    </div>
    <ew-form
      id="fixture-switch-form"
      label-width="72px"
      model='{"enabled":false}'
      style="margin-top: 16px;"
    >
      <ew-form-item label="启用" prop="enabled">
        <ew-switch id="fixture-switch-form-item" active-text="开" inactive-text="关"></ew-switch>
      </ew-form-item>
    </ew-form>
    <span class="fixture-label" id="fixture-switch-log">开关：关闭</span>
  `,
  skeleton: `
    <div style="display: flex; gap: 24px; width: 100%;">
      <div style="flex: 1;"><ew-skeleton></ew-skeleton></div>
      <div style="flex: 1;"><ew-skeleton rows="5"></ew-skeleton></div>
    </div>
    <div style="display: flex; gap: 24px; width: 100%; margin-top: 24px;">
      <div style="flex: 1;">
        <ew-skeleton id="fixture-skeleton-avatar" avatar animated avatar-size="56"></ew-skeleton>
      </div>
      <div style="flex: 1;">
        <ew-skeleton id="fixture-skeleton-loaded" loading="false" avatar>
          <div>真实内容已加载完成</div>
        </ew-skeleton>
      </div>
    </div>
    <div style="width: 100%; margin-top: 24px;">
      <ew-skeleton id="fixture-skeleton-dynamic" rows="2" title="false"></ew-skeleton>
    </div>
  `,
  empty: `
    <div style="display: flex; gap: 24px; width: 100%;">
      <div style="flex: 1; border: 1px dashed #cbd5e1; border-radius: 8px;">
        <ew-empty id="fixture-empty-basic"></ew-empty>
      </div>
      <div style="flex: 1; border: 1px dashed #cbd5e1; border-radius: 8px;">
        <ew-empty description="还没有任何订单"></ew-empty>
      </div>
    </div>
    <div style="display: flex; gap: 24px; width: 100%; margin-top: 16px;">
      <div style="flex: 1; border: 1px dashed #cbd5e1; border-radius: 8px;">
        <ew-empty
          id="fixture-empty-image"
          image="${emptyImage}"
          image-size="120"
          description="没有匹配的搜索结果"
        ></ew-empty>
      </div>
      <div style="flex: 1; border: 1px dashed #cbd5e1; border-radius: 8px;">
        <ew-empty id="fixture-empty-slots" image="${emptyImage}" image-size="80">
          <img slot="image" src="${emptyImage}" alt="" style="width: 80px;" />
          <ew-button size="small" type="primary">新建项目</ew-button>
        </ew-empty>
      </div>
    </div>
  `,
  avatar: `
    <div class="fixture-row" style="align-items: center; gap: 20px; width: 100%;">
      <ew-avatar src="${avatarImage}" alt="用户头像"></ew-avatar>
      <ew-avatar src="${avatarImageAlt}" alt="用户头像"></ew-avatar>
      <ew-avatar size="small" src="${avatarImage}" alt="小号"></ew-avatar>
      <ew-avatar size="large" src="${avatarImage}" alt="大号"></ew-avatar>
      <ew-avatar size="56" src="${avatarImage}" alt="56px"></ew-avatar>
      <ew-avatar size="4rem" src="${avatarImage}" alt="4rem"></ew-avatar>
    </div>
    <div class="fixture-row" style="align-items: center; gap: 20px; width: 100%; margin-top: 20px;">
      <ew-avatar shape="square" src="${avatarImage}" alt="方形"></ew-avatar>
      <ew-avatar shape="square" size="56" fit="contain" src="${avatarImage}" alt="contain"></ew-avatar>
      <ew-avatar>水</ew-avatar>
      <ew-avatar></ew-avatar>
      <ew-avatar id="fixture-avatar-error" src="/missing-avatar.png">水</ew-avatar>
      <ew-avatar id="fixture-avatar-dynamic" src="${avatarImage}" alt="动态头像"></ew-avatar>
      <span class="fixture-label" id="fixture-avatar-log">头像：待加载</span>
    </div>
  `,
  badge: `
    <div class="fixture-row" style="align-items: center; gap: 28px; flex-wrap: wrap; width: 100%;">
      <ew-badge value="5"><ew-button>消息</ew-button></ew-badge>
      <ew-badge value="12" type="primary"><ew-button plain>评论</ew-button></ew-badge>
      <ew-badge value="120"><ew-button plain>默认上限</ew-button></ew-badge>
      <ew-badge value="120" max="200"><ew-button plain>上限 200</ew-button></ew-badge>
      <ew-badge value="120" max="10" type="warning"><ew-button plain>上限 10</ew-button></ew-badge>
      <ew-badge value="new" type="success"></ew-badge>
    </div>
    <div class="fixture-row" style="align-items: center; gap: 28px; flex-wrap: wrap; width: 100%; margin-top: 24px;">
      <ew-badge value="3" type="success"><ew-button plain>成功</ew-button></ew-badge>
      <ew-badge value="3" type="warning"><ew-button plain>警告</ew-button></ew-badge>
      <ew-badge value="3" type="info"><ew-button plain>信息</ew-button></ew-badge>
      <ew-badge is-dot><ew-button plain>圆点</ew-button></ew-badge>
      <ew-badge is-dot type="success"><ew-button plain>圆点</ew-button></ew-badge>
      <ew-badge value="0"><ew-button plain>默认隐藏 0</ew-button></ew-badge>
      <ew-badge value="0" show-zero><ew-button plain>显示 0</ew-button></ew-badge>
      <ew-badge id="fixture-badge-hidden" value="8" hidden><ew-button plain>隐藏徽标</ew-button></ew-badge>
      <ew-badge id="fixture-badge-dynamic" value="3"><ew-button plain>动态</ew-button></ew-badge>
    </div>
  `,
  tag: `
    <div class="fixture-row" style="align-items: center; gap: 8px; flex-wrap: wrap; width: 100%;">
      <ew-tag>默认</ew-tag>
      <ew-tag type="success">成功</ew-tag>
      <ew-tag type="info">信息</ew-tag>
      <ew-tag type="warning">警告</ew-tag>
      <ew-tag type="danger">危险</ew-tag>
      <ew-tag type="danger" effect="dark">深色</ew-tag>
      <ew-tag effect="plain">描边</ew-tag>
      <ew-tag color="#8b5cf6">紫色</ew-tag>
    </div>
    <div class="fixture-row" style="align-items: center; gap: 8px; flex-wrap: wrap; width: 100%; margin-top: 16px;">
      <ew-tag size="small">小号</ew-tag>
      <ew-tag size="large">大号</ew-tag>
      <ew-tag round>圆角</ew-tag>
      <ew-tag round type="success" effect="dark" closable>圆角可关闭</ew-tag>
      <ew-tag id="fixture-tag-closable" type="warning" closable>可关闭</ew-tag>
      <ew-tag id="fixture-tag-disabled" disabled closable>禁用</ew-tag>
    </div>
    <span class="fixture-label" id="fixture-tag-log">标签：未关闭</span>
  `,
  card: `
    <div class="fixture-row" style="align-items: flex-start; gap: 16px; width: 100%;">
      <ew-card header="基础卡片" style="flex: 1;">
        卡片内容可以是任意 HTML 结构，例如一段说明文字。
      </ew-card>
      <ew-card id="fixture-card-slots" style="flex: 1;">
        <span slot="header">自定义头部</span>
        正文内容使用默认插槽。
        <div slot="footer" style="display: flex; gap: 8px;">
          <ew-button size="small" type="primary">查看</ew-button>
          <ew-button size="small">取消</ew-button>
        </div>
      </ew-card>
      <ew-card header="无内边距" body-style="padding: 0" style="flex: 1;">
        <div style="height: 60px; background: linear-gradient(135deg, #38bdf8, #6366f1);"></div>
        <div style="padding: 12px 20px;">内容区移除了默认内边距</div>
      </ew-card>
    </div>
    <div class="fixture-row" style="align-items: stretch; gap: 16px; width: 100%; margin-top: 16px;">
      <ew-card header="always" style="flex: 1;">始终显示阴影</ew-card>
      <ew-card id="fixture-card-hover" header="hover" shadow="hover" style="flex: 1;">
        鼠标移入显示阴影
      </ew-card>
      <ew-card header="never" shadow="never" style="flex: 1;">不显示阴影</ew-card>
    </div>
  `,
  divider: `
    <div style="width: 100%;">
      <div>默认分割线下方的内容</div>
      <ew-divider></ew-divider>
      <div>分隔后的内容</div>
      <ew-divider id="fixture-divider-left" content-position="left">左侧文字</ew-divider>
      <ew-divider id="fixture-divider-center">居中文字</ew-divider>
      <ew-divider content-position="right">右侧文字</ew-divider>
      <ew-divider border-style="dashed" style="--ew-divider-width: 2px;"></ew-divider>
      <ew-divider border-style="dotted" style="--ew-divider-width: 2px;">点线</ew-divider>
      <div style="margin-top: 16px;">
        <span>文字 A</span>
        <ew-divider id="fixture-divider-vertical" direction="vertical"></ew-divider>
        <span>文字 B</span>
        <ew-divider direction="vertical"></ew-divider>
        <span>文字 C</span>
      </div>
      <div
        id="fixture-divider-flex"
        style="display: flex; flex-direction: column; align-items: flex-start; width: 100%; margin-top: 16px;"
      >
        <ew-divider id="fixture-divider-flex-item" border-style="dotted"></ew-divider>
      </div>
    </div>
  `,
  progress: `
    <div style="display: flex; flex-direction: column; gap: 16px; width: 100%;">
      <ew-progress id="fixture-progress-basic" percentage="30" style="width: 100%;"></ew-progress>
      <ew-progress percentage="45" stroke-width="4" style="width: 100%;"></ew-progress>
      <ew-progress percentage="72" stroke-width="22" text-inside style="width: 100%;"></ew-progress>
      <ew-progress percentage="100" status="success" style="width: 100%;"></ew-progress>
      <ew-progress percentage="60" status="warning" style="width: 100%;"></ew-progress>
      <ew-progress percentage="30" status="danger" style="width: 100%;"></ew-progress>
      <ew-progress percentage="80" color="#8b5cf6" style="width: 100%;"></ew-progress>
      <ew-progress percentage="50" stroke-width="12" striped style="width: 100%;"></ew-progress>
      <ew-progress
        id="fixture-progress-striped-flow"
        percentage="70"
        stroke-width="12"
        striped
        striped-flow
        style="width: 100%;"
      ></ew-progress>
      <div style="display: flex; align-items: center; gap: 24px;">
        <ew-progress id="fixture-progress-circle" percentage="25" type="circle"></ew-progress>
        <ew-progress percentage="60" type="circle" status="warning"></ew-progress>
        <ew-progress
          percentage="80"
          type="circle"
          stroke-width="4"
          style="--ew-progress-circle-size: 72px;"
        ></ew-progress>
      </div>
    </div>
  `,
  tooltip: `
    <div class="fixture-row">
      <ew-tooltip id="fixture-tooltip-basic" content="暗色提示内容" placement="top" hide-after="0">
        <ew-button>悬停查看</ew-button>
      </ew-tooltip>
      <ew-tooltip
        id="fixture-tooltip-light"
        content="浅色提示内容，超出最大宽度会自动换行"
        effect="light"
        max-width="180"
        placement="right"
      >
        <ew-button plain>浅色效果</ew-button>
      </ew-tooltip>
      <ew-tooltip id="fixture-tooltip-click" content="点击触发提示" trigger="click" placement="bottom" hide-after="0">
        <ew-button type="primary">点击触发</ew-button>
      </ew-tooltip>
      <ew-tooltip id="fixture-tooltip-focus" content="聚焦触发提示" trigger="focus" placement="bottom" hide-after="0">
        <ew-input placeholder="聚焦查看" style="width: 160px;"></ew-input>
      </ew-tooltip>
    </div>
    <div class="fixture-row" style="margin-top: 36px;">
      <ew-tooltip id="fixture-tooltip-visible" content="默认显示的提示" visible placement="top">
        <ew-button>默认显示</ew-button>
      </ew-tooltip>
    </div>
  `,
  result: `
    <div style="display: flex; flex-direction: column; gap: 24px; width: 100%;">
      <ew-result
        id="fixture-result-success"
        icon="success"
        title="支付成功"
        sub-title="订单号 202312300001，预计 3 个工作日内发货。"
      ></ew-result>
      <ew-result
        id="fixture-result-warning"
        icon="warning"
        title="有风险操作"
        sub-title="请确认账号已开启二次验证。"
      ></ew-result>
      <ew-result
        id="fixture-result-info"
        icon="info"
        title="暂无权限"
        sub-title="请联系管理员开通对应权限。"
      ></ew-result>
      <ew-result
        id="fixture-result-error"
        icon="error"
        title="提交失败"
        sub-title="网络异常，请稍后重试。"
      ></ew-result>
      <ew-result id="fixture-result-slots" icon="success">
        <span slot="icon" style="display: inline-flex; width: 64px; height: 64px; color: #8b5cf6;">
          ${resultIcon}
        </span>
        <strong slot="title">自定义标题插槽</strong>
        <span slot="sub-title">副标题支持 <strong>富文本</strong> 内容。</span>
        <div slot="extra" style="display: flex; gap: 8px; justify-content: center;">
          <ew-button id="fixture-result-action" type="primary" size="small">查看详情</ew-button>
          <ew-button size="small">返回首页</ew-button>
        </div>
      </ew-result>
    </div>
    <span class="fixture-label" id="fixture-result-log">结果页：等待操作</span>
  `,
  loading: `
    <div style="display: flex; flex-direction: column; gap: 16px; width: 100%;">
      <ew-loading id="fixture-loading-basic" text="正在加载数据...">
        <div style="box-sizing: border-box; height: 96px; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px;">
          订单概览内容区域
        </div>
      </ew-loading>
      <div style="display: flex; gap: 16px; width: 100%;">
        <ew-loading id="fixture-loading-small" size="small" text="小尺寸" style="flex: 1;">
          <div style="height: 72px; border: 1px dashed #cbd5e1; border-radius: 8px;"></div>
        </ew-loading>
        <ew-loading id="fixture-loading-large" size="large" text="大尺寸" style="flex: 1;">
          <div style="height: 72px; border: 1px dashed #cbd5e1; border-radius: 8px;"></div>
        </ew-loading>
      </div>
      <ew-loading
        id="fixture-loading-background"
        background="rgba(14, 165, 233, 0.12)"
        style="width: 100%;"
      >
        <div style="height: 80px; border: 1px dashed #cbd5e1; border-radius: 8px;"></div>
      </ew-loading>
      <ew-loading id="fixture-loading-custom" text="自定义图标" style="width: 100%;">
        <div style="height: 80px; border: 1px dashed #cbd5e1; border-radius: 8px;"></div>
        <span
          slot="spinner"
          id="fixture-loading-spinner"
          style="display: inline-flex; width: 28px; height: 28px; color: #8b5cf6;"
        >${resultIcon}</span>
      </ew-loading>
      <ew-loading id="fixture-loading-hidden" loading="false" text="已加载完成" style="width: 100%;">
        <div style="box-sizing: border-box; height: 72px; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px;">
          真实内容已加载完成
        </div>
      </ew-loading>
    </div>
    <span class="fixture-label" id="fixture-loading-log">加载：加载中</span>
  `,
  pagination: `
    <div style="display: flex; flex-direction: column; gap: 16px; width: 100%;">
      <ew-pagination id="fixture-pagination-basic" total="100" style="width: 100%;"></ew-pagination>
      <ew-pagination
        id="fixture-pagination-full"
        total="200"
        layout="total, sizes, prev, pager, next, jumper"
        style="width: 100%;"
      ></ew-pagination>
      <ew-pagination
        id="fixture-pagination-background"
        total="120"
        background
        style="width: 100%;"
      ></ew-pagination>
      <ew-pagination
        id="fixture-pagination-small"
        total="500"
        background
        small
        pager-count="5"
        style="width: 100%;"
      ></ew-pagination>
      <ew-pagination
        id="fixture-pagination-disabled"
        total="100"
        disabled
        style="width: 100%;"
      ></ew-pagination>
      <ew-pagination
        id="fixture-pagination-single"
        total="8"
        hide-on-single-page
        style="width: 100%;"
      ></ew-pagination>
    </div>
    <span class="fixture-label" id="fixture-pagination-log">分页：第 1 页</span>
  `
}

const params = new URLSearchParams(location.search)
const fixtureName = params.get('fixture') ?? 'button'
const theme = params.get('theme') ?? 'light'

// 先应用主题，再挂载组件，保证组件的 data-ew-theme 同步正确
if (theme === 'dark' || theme === 'ink') {
  document.documentElement.setAttribute('data-theme', 'ink')
} else {
  document.documentElement.removeAttribute('data-theme')
}

const container = document.getElementById('fixture')
if (container) {
  container.innerHTML = fixtures[fixtureName] ?? fixtures.button

  // 多选下拉的初始值需要通过属性方法设置，attribute 只支持字符串
  if (fixtureName === 'select') {
    const multiple = container.querySelector('#fixture-select-multiple') as
      | (HTMLElement & { setValue?: (value: string[]) => void })
      | null
    multiple?.setValue?.(['html', 'css'])
  }

  // 表单示例需要把按钮与表单方法连接起来
  if (fixtureName === 'form') {
    const form = container.querySelector('#fixture-form') as
      | (HTMLElement & {
          submit?: () => Promise<boolean>;
          resetFields?: () => void;
        })
      | null;
    const log = container.querySelector('#fixture-form-log');

    container.querySelector('#fixture-form-submit')?.addEventListener('click', async () => {
      const valid = await form?.submit?.();
      if (log) log.textContent = valid ? '表单：提交成功' : '表单：校验失败';
    });

    container.querySelector('#fixture-form-reset')?.addEventListener('click', () => {
      form?.resetFields?.();
      if (log) log.textContent = '表单：已重置';
    });
  }

  // 提示示例需要把关闭事件写到日志里
  if (fixtureName === 'alert') {
    const log = container.querySelector('#fixture-alert-log')

    container.querySelectorAll('ew-alert').forEach((alert) => {
      alert.addEventListener('close', (event) => {
        const detail = (event as CustomEvent).detail
        if (log) log.textContent = `提示：已关闭 ${detail?.title || ''}`
      })
    })
  }

  // 开关示例需要把切换结果写到日志里，并演示 beforeChange 拦截
  if (fixtureName === 'switch') {
    const log = container.querySelector('#fixture-switch-log')
    const toggle = container.querySelector('#fixture-switch-toggle')

    toggle?.addEventListener('change', (event) => {
      const value = (event as CustomEvent).detail
      if (log) log.textContent = `开关：${value ? '打开' : '关闭'}`
    })

    const blocked = container.querySelector('#fixture-switch-blocked') as
      | (HTMLElement & { beforeChange?: (value: boolean) => boolean })
      | null
    if (blocked) {
      blocked.beforeChange = () => false
    }
  }

  // 标签示例：关闭后由使用方移除节点，并把关闭内容写到日志里
  if (fixtureName === 'tag') {
    const log = container.querySelector('#fixture-tag-log')

    container.querySelectorAll('ew-tag[closable]').forEach((tag) => {
      tag.addEventListener('close', (event) => {
        const detail = (event as CustomEvent).detail
        if (log) log.textContent = `标签：已关闭 ${detail?.text || ''}`
        tag.remove()
      })
    })
  }

  // 头像示例：把加载失败的结果写到日志里
  if (fixtureName === 'avatar') {
    const log = container.querySelector('#fixture-avatar-log')
    const avatar = container.querySelector('#fixture-avatar-error')

    avatar?.addEventListener('error', (event) => {
      const detail = (event as CustomEvent).detail
      if (log) log.textContent = `头像：加载失败 ${detail?.src ?? ''}`
    })
  }

  // 结果页示例：点击操作按钮后写入日志
  if (fixtureName === 'result') {
    const log = container.querySelector('#fixture-result-log')
    const action = container.querySelector('#fixture-result-action')

    action?.addEventListener('click', () => {
      if (log) log.textContent = '结果页：已点击查看详情'
    })
  }

  // 分页示例：把翻页与每页条数变化写到日志里
  if (fixtureName === 'pagination') {
    const log = container.querySelector('#fixture-pagination-log')

    container.querySelector('#fixture-pagination-basic')?.addEventListener('current-change', (event) => {
      const page = (event as CustomEvent).detail
      if (log) log.textContent = `分页：第 ${page} 页`
    })

    container.querySelector('#fixture-pagination-full')?.addEventListener('change', (event) => {
      const detail = (event as CustomEvent).detail
      if (log) log.textContent = `分页：第 ${detail.currentPage} 页 / 每页 ${detail.pageSize} 条`
    })
  }

  document.body.dataset.fixtureReady = 'true'
}
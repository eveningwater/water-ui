import '../../packages/themes/src/default.css'
import '../../packages/themes/src/dark.css'
import '../../packages/core/src/index'

const starSvg = `<svg viewBox='0 0 24 24' fill='currentColor'><path d='M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z'/></svg>`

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
      <ew-input placeholder="请输入内容" clearable style="width: 220px;"></ew-input>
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
  document.body.dataset.fixtureReady = 'true'
}
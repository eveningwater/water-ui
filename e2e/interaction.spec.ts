import { test, expect } from '@playwright/test'

const waitForFixture = async (page: import('@playwright/test').Page) => {
  await page.waitForFunction(() => document.body.dataset.fixtureReady === 'true')
}

test.describe('Select 交互', () => {
  test('点击下拉选项应该更新单选值并关闭下拉', async ({ page }) => {
    await page.goto('/index.html?fixture=select&theme=light')
    await waitForFixture(page)

    const select = page.locator('#fixture-select-basic')
    const dropdown = select.locator('.ew-select__dropdown')

    await select.locator('.ew-select__wrapper').click()
    await expect(dropdown).toHaveClass(/ew-select__dropdown--visible/)

    await select.locator('.ew-select__option').filter({ hasText: '广州' }).click()

    await expect(dropdown).not.toHaveClass(/ew-select__dropdown--visible/)
    await expect(select.locator('.ew-select__input')).toHaveValue('广州')

    const value = await select.evaluate((element) => (element as any).getValue())
    expect(value).toBe('guangzhou')
  })

  test('点击选项应该添加多选标签，点击标签关闭应该移除', async ({ page }) => {
    await page.goto('/index.html?fixture=select&theme=light')
    await waitForFixture(page)

    const select = page.locator('#fixture-select-multiple')
    await select.locator('.ew-select__wrapper').click()
    await select.locator('.ew-select__option').filter({ hasText: 'JavaScript' }).click()

    await expect(select.locator('.ew-select__tag')).toHaveCount(2)
    await expect(select.locator('.ew-select__tag--collapse')).toHaveText('+2')

    const values = await select.evaluate((element) => (element as any).getValue())
    expect(values).toEqual(['html', 'css', 'javascript'])

    // 点击第一个标签的关闭按钮移除 HTML
    await select.locator('.ew-select__tag-close').first().click()
    const remaining = await select.evaluate((element) => (element as any).getValue())
    expect(remaining).toEqual(['css', 'javascript'])
  })

  test('点击下拉外部应该关闭下拉', async ({ page }) => {
    await page.goto('/index.html?fixture=select&theme=light')
    await waitForFixture(page)

    const select = page.locator('#fixture-select-basic')
    await select.locator('.ew-select__wrapper').click()
    await expect(select.locator('.ew-select__dropdown')).toHaveClass(/ew-select__dropdown--visible/)

    await page.mouse.click(860, 560)

    await expect(select.locator('.ew-select__dropdown')).not.toHaveClass(/ew-select__dropdown--visible/)
  })

  test('下拉面板应该与选择器同宽并贴合在下方', async ({ page }) => {
    await page.goto('/index.html?fixture=select&theme=light')
    await waitForFixture(page)

    const select = page.locator('#fixture-select-basic')
    await select.locator('.ew-select__wrapper').click()

    const dropdown = select.locator('.ew-select__dropdown')
    await expect(dropdown).toHaveClass(/ew-select__dropdown--visible/)
    await expect(dropdown).toHaveAttribute('data-placement', 'bottom')
    // 等待滑入动画结束再测量
    await page.waitForTimeout(260)

    const triggerBox = (await select.locator('.ew-select__wrapper').boundingBox())!
    const dropdownBox = (await dropdown.boundingBox())!

    expect(Math.abs(dropdownBox.width - triggerBox.width)).toBeLessThanOrEqual(1)
    expect(Math.abs(dropdownBox.y - (triggerBox.y + triggerBox.height) - 4)).toBeLessThanOrEqual(1)
  })

  test('下拉面板的位置不应该参与过渡，避免首次展开从左上角滑入', async ({ page }) => {
    await page.goto('/index.html?fixture=select&theme=light')
    await waitForFixture(page)

    const select = page.locator('#fixture-select-basic')
    await select.locator('.ew-select__wrapper').click()

    const dropdown = select.locator('.ew-select__dropdown')
    await expect(dropdown).toHaveClass(/ew-select__dropdown--visible/)

    // 首帧就应该落在触发器下方：top / left 若参与 transition，会从 0,0 过渡过来
    const state = await dropdown.evaluate((element) => {
      const style = getComputedStyle(element)
      const inlineTop = element.style.top
      return { transitionProperty: style.transitionProperty, inlineTop }
    })

    expect(state.transitionProperty).not.toContain('all')
    expect(state.transitionProperty).toContain('opacity')
    expect(state.transitionProperty).toContain('transform')
    expect(state.transitionProperty).not.toContain('top')
    expect(state.inlineTop).not.toBe('')

    const triggerBox = (await select.locator('.ew-select__wrapper').boundingBox())!
    // 未等待动画结束就测量：位置本身不应处于过渡中
    const dropdownBox = (await dropdown.boundingBox())!
    expect(Math.abs(dropdownBox.x - triggerBox.x)).toBeLessThanOrEqual(2)
  })

  test('下方空间不足时下拉面板应该翻转到上方', async ({ page }) => {    await page.goto('/index.html?fixture=select&theme=light')
    await waitForFixture(page)

    const select = page.locator('#fixture-select-basic')
    // 把选择器固定到视口底部，模拟下方空间不足
    await select.evaluate((element) => {
      const host = element as HTMLElement
      host.style.position = 'fixed'
      host.style.left = '24px'
      host.style.bottom = '12px'
    })

    await select.locator('.ew-select__wrapper').click()

    const dropdown = select.locator('.ew-select__dropdown')
    await expect(dropdown).toHaveAttribute('data-placement', 'top')
    await page.waitForTimeout(260)

    const triggerBox = (await select.locator('.ew-select__wrapper').boundingBox())!
    const dropdownBox = (await dropdown.boundingBox())!

    expect(dropdownBox.y + dropdownBox.height).toBeLessThanOrEqual(triggerBox.y - 3)
  })

  test('分组下拉应该渲染分组标题与选项', async ({ page }) => {
    await page.goto('/index.html?fixture=select&theme=light')
    await waitForFixture(page)

    const select = page.locator('#fixture-select-grouped')
    await select.locator('.ew-select__wrapper').click()

    const dropdown = select.locator('.ew-select__dropdown')
    await expect(dropdown).toHaveClass(/ew-select__dropdown--visible/)
    await expect(dropdown.locator('.ew-select__option-group')).toHaveCount(2)
    await expect(dropdown.locator('.ew-select__option-group-header').first()).toHaveText('水果')
    await expect(dropdown.locator('.ew-select__option-group-header').last()).toHaveText('蔬菜')

    await dropdown.locator('.ew-select__option').filter({ hasText: '香蕉' }).click()

    await expect(select.locator('.ew-select__input')).toHaveValue('香蕉')
    const value = await select.evaluate((element) => (element as any).getValue())
    expect(value).toBe('banana')
  })
})

test.describe('Input 交互', () => {
  test('输入内容时宿主应该只收到携带 detail 的自定义 input 事件', async ({ page }) => {
    await page.goto('/index.html?fixture=input&theme=light')
    await waitForFixture(page)

    const input = page.locator('#fixture-input-basic')
    await input.evaluate((element) => {
      const details: unknown[] = []
      ;(element as any).__details = details
      element.addEventListener('input', (event) => details.push((event as CustomEvent).detail))
    })

    await input.locator('.ew-input__inner').fill('111111')

    const details = await input.evaluate((element) => (element as any).__details as unknown[])
    expect(details.length).toBeGreaterThan(0)
    expect(details[details.length - 1]).toBe('111111')
    // 原生事件 detail 为 undefined，不应混入监听结果
    expect(details.every((detail) => typeof detail === 'string')).toBe(true)

    await input.locator('.ew-input__clear').click()
    const afterClear = await input.evaluate((element) => (element as any).__details as unknown[])
    expect(afterClear[afterClear.length - 1]).toBe('')
  })
})

test.describe('Tooltip 交互', () => {
  test('悬停应该显示提示，移出后隐藏', async ({ page }) => {
    await page.goto('/index.html?fixture=tooltip&theme=light')
    await waitForFixture(page)

    const tooltip = page.locator('#fixture-tooltip-basic')
    const popper = tooltip.locator('.ew-tooltip__popper')
    await expect(popper).not.toHaveClass(/is-visible/)

    await tooltip.hover()
    await expect(popper).toHaveClass(/is-visible/)
    await expect(popper).toHaveAttribute('aria-hidden', 'false')
    await expect(tooltip).toHaveAttribute('aria-describedby', /ew-tooltip-\d+/)

    await page.mouse.move(860, 560)
    await expect(popper).not.toHaveClass(/is-visible/)
  })

  test('点击触发应该切换提示，点击外部关闭', async ({ page }) => {
    await page.goto('/index.html?fixture=tooltip&theme=light')
    await waitForFixture(page)

    const tooltip = page.locator('#fixture-tooltip-click')
    const popper = tooltip.locator('.ew-tooltip__popper')

    await tooltip.click()
    await expect(popper).toHaveClass(/is-visible/)

    await page.mouse.click(860, 560)
    await expect(popper).not.toHaveClass(/is-visible/)
  })

  test('聚焦输入框应该显示提示，失焦后隐藏', async ({ page }) => {
    await page.goto('/index.html?fixture=tooltip&theme=light')
    await waitForFixture(page)

    const tooltip = page.locator('#fixture-tooltip-focus')
    const popper = tooltip.locator('.ew-tooltip__popper')

    await tooltip.locator('.ew-input__inner').click()
    await expect(popper).toHaveClass(/is-visible/)

    await page.mouse.click(860, 560)
    await expect(popper).not.toHaveClass(/is-visible/)
  })

  test('默认显示的提示应该位于触发元素上方且不超出视口', async ({ page }) => {
    await page.goto('/index.html?fixture=tooltip&theme=light')
    await waitForFixture(page)

    const tooltip = page.locator('#fixture-tooltip-visible')
    const popper = tooltip.locator('.ew-tooltip__popper')
    await expect(popper).toHaveClass(/is-visible/)

    const triggerBox = (await tooltip.boundingBox())!
    const popperBox = (await popper.boundingBox())!
    const viewport = page.viewportSize()!

    expect(popperBox.y + popperBox.height).toBeLessThanOrEqual(triggerBox.y + 1)
    expect(popperBox.x).toBeGreaterThanOrEqual(0)
    expect(popperBox.x + popperBox.width).toBeLessThanOrEqual(viewport.width)
  })
})

test.describe('Modal 交互', () => {
  test('点击确定按钮应该关闭弹窗并恢复页面滚动', async ({ page }) => {
    await page.goto('/index.html?fixture=modal&theme=light')
    await waitForFixture(page)

    const modal = page.locator('#fixture ew-modal')
    const overlay = modal.locator('.ew-modal__overlay')
    await expect(overlay).toHaveCount(1)
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')

    await modal.evaluate((element) => {
      const events: string[] = []
      ;(element as any).__events = events
      element.addEventListener('confirm', () => events.push('confirm'))
      element.addEventListener('update:model-value', () => events.push('update:model-value'))
    })

    await modal.locator('.ew-modal__btn--confirm').click()

    await expect(overlay).toHaveCount(0)
    await expect(modal).toHaveAttribute('model-value', 'false')
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')

    const events = await modal.evaluate((element) => (element as any).__events)
    expect(events).toEqual(['confirm', 'update:model-value'])
  })

  test('点击遮罩层应该关闭弹窗', async ({ page }) => {
    await page.goto('/index.html?fixture=modal&theme=light')
    await waitForFixture(page)

    const modal = page.locator('#fixture ew-modal')
    await expect(modal.locator('.ew-modal__overlay')).toHaveCount(1)

    await page.mouse.click(8, 8)

    await expect(modal.locator('.ew-modal__overlay')).toHaveCount(0)
    await expect(modal).toHaveAttribute('model-value', 'false')
  })
})

test.describe('Splitter 交互', () => {
  test('鼠标拖拽分割条应该调整面板尺寸并触发事件', async ({ page }) => {
    await page.goto('/index.html?fixture=splitter&theme=light')
    await waitForFixture(page)

    const splitter = page.locator('#fixture-splitter-horizontal')
    await page.waitForFunction(() => {
      const element = document.querySelector('#fixture-splitter-horizontal')
      return Boolean(element && /px$/.test((element.children[0] as HTMLElement)?.style.flexBasis ?? ''))
    })

    const before = await splitter.evaluate((element) =>
      Array.from(element.children).map((pane) => Math.round(pane.getBoundingClientRect().width))
    )

    await splitter.evaluate((element) => {
      const events: string[] = []
      ;(element as any).__events = events
      ;['resize-start', 'resize', 'resize-end'].forEach((name) => {
        element.addEventListener(name, () => events.push(name))
      })
    })

    const dragger = splitter.locator('.ew-splitter-bar__dragger').first()
    const box = (await dragger.boundingBox())!
    const startX = box.x + box.width / 2
    const startY = box.y + box.height / 2

    await page.mouse.move(startX, startY)
    await page.mouse.down()
    await expect(splitter.locator('.ew-splitter__mask')).toHaveCSS('display', 'block')
    await page.mouse.move(startX + 60, startY, { steps: 5 })
    await page.mouse.up()

    await expect(splitter.locator('.ew-splitter__mask')).toHaveCSS('display', 'none')

    const after = await splitter.evaluate((element) =>
      Array.from(element.children).map((pane) => Math.round(pane.getBoundingClientRect().width))
    )
    expect(Math.abs(after[0] - before[0] - 60)).toBeLessThanOrEqual(2)
    expect(Math.abs(before[1] - after[1] - 60)).toBeLessThanOrEqual(2)

    const events = await splitter.evaluate((element) => (element as any).__events)
    expect(events[0]).toBe('resize-start')
    expect(events).toContain('resize')
    expect(events[events.length - 1]).toBe('resize-end')
  })

  test('点击折叠按钮应该折叠并再次展开面板', async ({ page }) => {
    await page.goto('/index.html?fixture=splitter&theme=light')
    await waitForFixture(page)

    const splitter = page.locator('#fixture-splitter-horizontal')
    await page.waitForFunction(() => {
      const element = document.querySelector('#fixture-splitter-horizontal')
      return Boolean(element && /px$/.test((element.children[0] as HTMLElement)?.style.flexBasis ?? ''))
    })

    const firstPane = splitter.locator('ew-splitter-pane').first()
    const collapseIcon = firstPane.locator('.ew-splitter-bar__horizontal-collapse-icon-start')

    await collapseIcon.click()
    await expect
      .poll(async () => firstPane.evaluate((pane) => pane.style.flexBasis))
      .toBe('0px')

    // 折叠后该方向的按钮会隐藏，需要通过分割条另一侧的折叠按钮展开
    const expandIcon = firstPane.locator('.ew-splitter-bar__horizontal-collapse-icon-end')
    await expandIcon.click()
    await expect
      .poll(async () => firstPane.evaluate((pane) => pane.style.flexBasis))
      .not.toBe('0px')
  })
})

test.describe('Form 交互', () => {
  const submitForm = async (page: import('@playwright/test').Page) => {
    await page.locator('#fixture-form-submit').click()
  }

  test('提交时应该展示必填与格式错误', async ({ page }) => {
    await page.goto('/index.html?fixture=form&theme=light')
    await waitForFixture(page)

    const form = page.locator('#fixture-form')
    const usernameItem = form.locator('ew-form-item').first()
    const emailItem = form.locator('ew-form-item').nth(1)

    await submitForm(page)

    await expect(page.locator('#fixture-form-log')).toHaveText('表单：校验失败')
    await expect(usernameItem.locator('.ew-form-item__error')).toHaveText('用户名不能为空')
    await expect(emailItem.locator('.ew-form-item__error')).toHaveText('邮箱格式不正确')
  })

  test('修正字段后应该提交成功并同步表单模型', async ({ page }) => {
    await page.goto('/index.html?fixture=form&theme=light')
    await waitForFixture(page)

    const form = page.locator('#fixture-form')
    const usernameItem = form.locator('ew-form-item').first()
    const emailItem = form.locator('ew-form-item').nth(1)

    await usernameItem.locator('input').fill('water')
    await emailItem.locator('input').fill('a@b.com')

    const model = await form.evaluate((element) => (element as any).getModel())
    expect(model.username).toBe('water')
    expect(model.email).toBe('a@b.com')

    await submitForm(page)

    await expect(page.locator('#fixture-form-log')).toHaveText('表单：提交成功')
    await expect(usernameItem.locator('.ew-form-item__error')).toHaveText('')
  })

  test('重置按钮应该清空错误并恢复初始值', async ({ page }) => {
    await page.goto('/index.html?fixture=form&theme=light')
    await waitForFixture(page)

    const form = page.locator('#fixture-form')
    const usernameItem = form.locator('ew-form-item').first()

    await submitForm(page)
    await expect(usernameItem.locator('.ew-form-item__error')).toHaveText('用户名不能为空')

    await page.locator('#fixture-form-reset').click()

    await expect(page.locator('#fixture-form-log')).toHaveText('表单：已重置')
    await expect(usernameItem.locator('.ew-form-item__error')).toHaveText('')
    await expect(usernameItem.locator('input')).toHaveValue('')
  })
})

test.describe('Alert 交互', () => {
  test('点击关闭按钮应该隐藏提示并派发 close 事件', async ({ page }) => {
    await page.goto('/index.html?fixture=alert&theme=light')
    await waitForFixture(page)

    const alert = page.locator('#fixture-alert-closable')
    await expect(alert).toBeVisible()

    await alert.locator('.ew-alert__close-btn').click()

    await expect(alert).toBeHidden()
    await expect(page.locator('#fixture-alert-log')).toHaveText('提示：已关闭 可关闭提示')

    // 重新打开后应该恢复显示
    await alert.evaluate((element) => (element as any).open())
    await expect(alert).toBeVisible()
  })

  test('close-text 应该替换关闭图标', async ({ page }) => {
    await page.goto('/index.html?fixture=alert&theme=light')
    await waitForFixture(page)

    const alert = page.locator('#fixture-alert-close-text')
    const closeButton = alert.locator('.ew-alert__close-btn')

    await expect(closeButton).toHaveText('知道了')
    await expect(closeButton.locator('svg')).toHaveCount(0)

    await closeButton.click()
    await expect(alert).toBeHidden()
    await expect(page.locator('#fixture-alert-log')).toHaveText('提示：已关闭 自定义关闭文案')
  })
})

test.describe('Switch 交互', () => {
  test('点击应该切换状态并派发 change 事件', async ({ page }) => {
    await page.goto('/index.html?fixture=switch&theme=light')
    await waitForFixture(page)

    const switcher = page.locator('#fixture-switch-toggle')
    const button = switcher.locator('.ew-switch')

    await expect(button).toHaveAttribute('aria-checked', 'false')

    await button.click()

    await expect(button).toHaveAttribute('aria-checked', 'true')
    await expect(page.locator('#fixture-switch-log')).toHaveText('开关：打开')

    await button.click()

    await expect(button).toHaveAttribute('aria-checked', 'false')
    await expect(page.locator('#fixture-switch-log')).toHaveText('开关：关闭')
  })

  test('beforeChange 返回 false 时应该阻止切换', async ({ page }) => {
    await page.goto('/index.html?fixture=switch&theme=light')
    await waitForFixture(page)

    const button = page.locator('#fixture-switch-blocked').locator('.ew-switch')

    await expect(button).toHaveAttribute('aria-checked', 'false')
    await button.click()
    await expect(button).toHaveAttribute('aria-checked', 'false')
  })

  test('表单中的开关应该同步到表单模型', async ({ page }) => {
    await page.goto('/index.html?fixture=switch&theme=light')
    await waitForFixture(page)

    const switcher = page.locator('#fixture-switch-form-item')
    const form = page.locator('#fixture-switch-form')

    await expect
      .poll(async () => form.evaluate((element) => (element as any).getModel().enabled))
      .toBe(false)

    await switcher.locator('.ew-switch').click()

    await expect
      .poll(async () => form.evaluate((element) => (element as any).getModel().enabled))
      .toBe(true)
  })
})

test.describe('Tag 交互', () => {
  test('点击关闭按钮应该派发 close 事件并由使用方移除标签', async ({ page }) => {
    await page.goto('/index.html?fixture=tag&theme=light')
    await waitForFixture(page)

    const tag = page.locator('#fixture-tag-closable')
    await expect(tag).toBeVisible()

    await tag.locator('.ew-tag__close').click()

    await expect(page.locator('#fixture-tag-log')).toHaveText('标签：已关闭 可关闭')
    await expect(tag).toHaveCount(0)
  })

  test('禁用标签不应该展示关闭按钮', async ({ page }) => {
    await page.goto('/index.html?fixture=tag&theme=light')
    await waitForFixture(page)

    const tag = page.locator('#fixture-tag-disabled')

    await expect(tag).toBeVisible()
    await expect(tag.locator('.ew-tag__close')).toBeHidden()
  })
})

test.describe('Card 交互', () => {
  test('hover 阴影应该只在鼠标移入后出现', async ({ page }) => {
    await page.goto('/index.html?fixture=card&theme=light')
    await waitForFixture(page)

    const card = page.locator('#fixture-card-hover')
    const shadow = () =>
      card.evaluate((element) => {
        const root = element.shadowRoot?.querySelector('.ew-card')
        return root ? getComputedStyle(root).boxShadow : ''
      })

    expect(await shadow()).toBe('none')

    await card.hover()

    await expect.poll(shadow).not.toBe('none')
  })

  test('header 与 footer 插槽应该正常渲染', async ({ page }) => {
    await page.goto('/index.html?fixture=card&theme=light')
    await waitForFixture(page)

    const card = page.locator('#fixture-card-slots')

    // 插槽内容属于宿主 light DOM，因此断言在宿主上而不是 shadow 内的容器
    await expect(card.locator('.ew-card__header')).toBeVisible()
    await expect(card.locator('.ew-card__footer')).toBeVisible()
    await expect(card).toContainText('自定义头部')
    await expect(card).toContainText('查看')
    await expect(card).toContainText('正文内容使用默认插槽')
  })
})

test.describe('Divider 交互', () => {
  test('文字位置应该影响文字在分割线上的偏移', async ({ page }) => {
    await page.goto('/index.html?fixture=divider&theme=light')
    await waitForFixture(page)

    const measure = (selector: string) =>
      page.locator(selector).evaluate((element) => {
        const root = element.shadowRoot?.querySelector('.ew-divider') as HTMLElement
        const text = element.shadowRoot?.querySelector('.ew-divider__text') as HTMLElement
        const rootRect = root.getBoundingClientRect()
        const textRect = text.getBoundingClientRect()
        return { offset: textRect.left - rootRect.left, width: rootRect.width }
      })

    const left = await measure('#fixture-divider-left')
    const center = await measure('#fixture-divider-center')

    // 左侧文字应贴左，居中文字应在中间
    expect(left.offset).toBeLessThan(left.width * 0.2)
    expect(center.offset).toBeGreaterThan(center.width * 0.3)
  })

  test('垂直分割线应该保持 inline 布局且高度大于宽度', async ({ page }) => {
    await page.goto('/index.html?fixture=divider&theme=light')
    await waitForFixture(page)

    const vertical = page.locator('#fixture-divider-vertical')
    const box = (await vertical.boundingBox())!

    expect(box.height).toBeGreaterThan(box.width)
    await expect(vertical.locator('.ew-divider')).toHaveAttribute('aria-orientation', 'vertical')
  })

  test('在 align-items: flex-start 的纵向容器里也应该占满整行', async ({ page }) => {
    await page.goto('/index.html?fixture=divider&theme=light')
    await waitForFixture(page)

    const item = page.locator('#fixture-divider-flex-item')
    const container = page.locator('#fixture-divider-flex')

    const itemBox = (await item.boundingBox())!
    const containerBox = (await container.boundingBox())!

    // 没有文字的分割线不能塌缩成 0 宽
    expect(itemBox.width).toBeGreaterThan(containerBox.width * 0.9)
  })
})
test.describe('Progress 进度条', () => {
  test('修改 percentage 属性应该同步进度条宽度与文字', async ({ page }) => {
    await page.goto('/index.html?fixture=progress&theme=light')
    await waitForFixture(page)

    const progress = page.locator('#fixture-progress-basic')
    const bar = progress.locator('.ew-progress__bar')
    const text = progress.locator('.ew-progress__text')

    await expect(text).toHaveText('30%')
    const firstWidth = (await bar.boundingBox())!.width

    await progress.evaluate((element) => element.setAttribute('percentage', '80'))
    await expect(text).toHaveText('80%')

    const secondWidth = (await bar.boundingBox())!.width
    expect(secondWidth).toBeGreaterThan(firstWidth)
  })

  test('setPercentage 应该裁剪超出范围的值', async ({ page }) => {
    await page.goto('/index.html?fixture=progress&theme=light')
    await waitForFixture(page)

    const progress = page.locator('#fixture-progress-basic')

    await progress.evaluate((element) => {
      ;(element as HTMLElement & { setPercentage: (value: number) => void }).setPercentage(150)
    })

    await expect(progress.locator('.ew-progress__text')).toHaveText('100%')

    // 无障碍属性挂在 shadow DOM 内部的进度条容器上
    const ariaNow = await progress.evaluate((element) =>
      element.shadowRoot?.querySelector('.ew-progress')?.getAttribute('aria-valuenow')
    )
    expect(ariaNow).toBe('100')
  })

  test('环形进度条应该按百分比设置 dashoffset 并居中显示文字', async ({ page }) => {
    await page.goto('/index.html?fixture=progress&theme=light')
    await waitForFixture(page)

    const circle = page.locator('#fixture-progress-circle')

    await expect(circle.locator('.ew-progress__circle-text')).toHaveText('25%')

    const offset = await circle.evaluate((element) => {
      const bar = element.shadowRoot?.querySelector('.ew-progress__circle-bar') as SVGCircleElement
      return Number(bar.getAttribute('stroke-dashoffset'))
    })

    const radius = (100 - 6) / 2
    const circumference = 2 * Math.PI * radius
    expect(offset).toBeCloseTo(circumference * 0.75, 3)
  })

  test('状态进度条应该使用状态色并显示状态图标', async ({ page }) => {
    await page.goto('/index.html?fixture=progress&theme=light')
    await waitForFixture(page)

    const success = page.locator('ew-progress[status="success"]')
    await expect(success.locator('.ew-progress__text svg')).toHaveCount(1)

    const color = await success.evaluate((element) => {
      const bar = element.shadowRoot?.querySelector('.ew-progress__bar') as HTMLElement
      return getComputedStyle(bar).backgroundColor
    })

    // 状态色取自主题的成功色，不是默认的主色
    expect(color).not.toBe('rgb(14, 165, 233)')
  })

  test('条纹流动进度条应该带动画', async ({ page }) => {
    await page.goto('/index.html?fixture=progress&theme=light')
    await waitForFixture(page)

    const flow = page.locator('#fixture-progress-striped-flow')
    const animation = await flow.evaluate((element) => {
      const bar = element.shadowRoot?.querySelector('.ew-progress__bar') as HTMLElement
      return getComputedStyle(bar).animationName
    })

    expect(animation).toBe('ew-progress-striped-flow')
  })
})

test.describe('Badge 徽标', () => {
  test('修改 value 与 max 应该同步徽标文字', async ({ page }) => {
    await page.goto('/index.html?fixture=badge&theme=light')
    await waitForFixture(page)

    const badge = page.locator('#fixture-badge-dynamic')
    const content = badge.locator('.ew-badge__content')

    await expect(content).toHaveText('3')

    await badge.evaluate((element) => element.setAttribute('value', '120'))
    await expect(content).toHaveText('99+')

    await badge.evaluate((element) => element.setAttribute('max', '9'))
    await expect(content).toHaveText('9+')
  })

  test('hidden 只隐藏徽标内容，包裹的按钮仍然可见', async ({ page }) => {
    await page.goto('/index.html?fixture=badge&theme=light')
    await waitForFixture(page)

    const badge = page.locator('#fixture-badge-hidden')
    const content = badge.locator('.ew-badge__content')

    await expect(badge.locator('ew-button')).toBeVisible()
    await expect(badge).toBeVisible()
    expect(await content.evaluate((element) => getComputedStyle(element).display)).toBe('none')
  })

  test('徽标应该定位在包裹元素的右上角', async ({ page }) => {
    await page.goto('/index.html?fixture=badge&theme=light')
    await waitForFixture(page)

    const metrics = await page.locator('ew-badge[value="5"]').evaluate((element) => {
      const target = element.querySelector('ew-button') as HTMLElement
      const content = element.shadowRoot?.querySelector('.ew-badge__content') as HTMLElement
      const targetRect = target.getBoundingClientRect()
      const contentRect = content.getBoundingClientRect()
      return {
        targetRight: targetRect.right,
        targetTop: targetRect.top,
        contentRight: contentRect.right,
        contentTop: contentRect.top
      }
    })

    // 徽标向右上偏移，右边缘超出按钮右边缘、上边缘高于按钮上边缘
    expect(metrics.contentRight).toBeGreaterThan(metrics.targetRight)
    expect(metrics.contentTop).toBeLessThan(metrics.targetTop)
  })

  test('value 为 0 时默认隐藏，show-zero 后应该显示', async ({ page }) => {
    await page.goto('/index.html?fixture=badge&theme=light')
    await waitForFixture(page)

    const hiddenZero = page.locator('ew-badge[value="0"]:not([show-zero]) .ew-badge__content')
    const shownZero = page.locator('ew-badge[show-zero] .ew-badge__content')

    expect(await hiddenZero.evaluate((element) => getComputedStyle(element).display)).toBe('none')
    await expect(shownZero).toHaveText('0')
    expect(await shownZero.evaluate((element) => getComputedStyle(element).display)).toBe('flex')
  })
})

test.describe('Avatar 头像', () => {
  test('size 应该同时支持命名尺寸与自定义长度', async ({ page }) => {
    await page.goto('/index.html?fixture=avatar&theme=light')
    await waitForFixture(page)

    const measure = (selector: string) =>
      page.locator(selector).evaluate((element) => {
        const root = element.shadowRoot?.querySelector('.ew-avatar') as HTMLElement
        return root.getBoundingClientRect().width
      })

    expect(await measure('ew-avatar[size="small"]')).toBe(24)
    expect(await measure('ew-avatar[size="large"]')).toBe(40)
    expect(await measure('ew-avatar[alt="56px"]')).toBe(56)
    expect(await measure('ew-avatar[size="4rem"]')).toBe(64)
  })

  test('圆形与方形应该使用不同的圆角', async ({ page }) => {
    await page.goto('/index.html?fixture=avatar&theme=light')
    await waitForFixture(page)

    const radius = (selector: string) =>
      page.locator(selector).first().evaluate((element) => {
        const root = element.shadowRoot?.querySelector('.ew-avatar') as HTMLElement
        return getComputedStyle(root).borderRadius
      })

    expect(await radius('ew-avatar[alt="用户头像"]')).toBe('50%')
    expect(await radius('ew-avatar[alt="方形"]')).not.toBe('50%')
  })

  test('图片加载失败应该回退到插槽内容并派发 error 事件', async ({ page }) => {
    await page.goto('/index.html?fixture=avatar&theme=light')
    await waitForFixture(page)

    const avatar = page.locator('#fixture-avatar-error')
    const fallback = avatar.locator('.ew-avatar__fallback')

    // 图片请求 404 后触发 error，占位文字重新可见
    await expect.poll(() => fallback.evaluate((element) => getComputedStyle(element).display)).not.toBe('none')
    // 插槽文字属于宿主 light DOM，因此断言在宿主上
    await expect(avatar).toContainText('水')
    await expect(page.locator('#fixture-avatar-log')).toContainText('加载失败')
  })

  test('setSrc 换图应该重置失败状态并重新展示图片', async ({ page }) => {
    await page.goto('/index.html?fixture=avatar&theme=light')
    await waitForFixture(page)

    const avatar = page.locator('#fixture-avatar-dynamic')
    const source = (await page.locator('ew-avatar[alt="用户头像"]').first().getAttribute('src')) ?? ''
    const hasImage = () =>
      avatar.evaluate((element) =>
        Boolean(element.shadowRoot?.querySelector('.ew-avatar--with-image'))
      )

    await avatar.evaluate((element) => {
      ;(element as HTMLElement & { setSrc: (src: string) => void }).setSrc('missing.png')
    })

    // 先加载失败回退到占位
    await expect.poll(hasImage).toBe(false)
    await expect(avatar.locator('.ew-avatar__fallback svg')).toHaveCount(1)

    // 再换回可用图片，失败状态被重置
    await avatar.evaluate((element, src) => {
      ;(element as HTMLElement & { setSrc: (src: string) => void }).setSrc(src)
    }, source)
    await expect.poll(hasImage).toBe(true)
  })
})

test.describe('Empty 空状态', () => {
  test('description 属性与 setDescription 应该同步描述文字', async ({ page }) => {
    await page.goto('/index.html?fixture=empty&theme=light')
    await waitForFixture(page)

    const empty = page.locator('#fixture-empty-basic')
    const description = empty.locator('.ew-empty__description')

    await expect(description).toHaveText('暂无数据')

    await empty.evaluate((element) => element.setAttribute('description', '暂无搜索结果'))
    await expect(description).toHaveText('暂无搜索结果')

    await empty.evaluate((element) => {
      ;(element as HTMLElement & { setDescription: (value: string) => void }).setDescription(
        '还没有创建任何项目'
      )
    })
    await expect(description).toHaveText('还没有创建任何项目')
  })

  test('底部操作区只在默认插槽有内容时展示', async ({ page }) => {
    await page.goto('/index.html?fixture=empty&theme=light')
    await waitForFixture(page)

    const basicBottom = page.locator('#fixture-empty-basic .ew-empty__bottom')
    const slotBottom = page.locator('#fixture-empty-slots .ew-empty__bottom')

    expect(await basicBottom.evaluate((element) => getComputedStyle(element).display)).toBe('none')
    expect(await slotBottom.evaluate((element) => getComputedStyle(element).display)).toBe('block')
    await expect(page.locator('#fixture-empty-slots ew-button')).toBeVisible()
  })

  test('image 与 image-size 应该控制图片与尺寸', async ({ page }) => {
    await page.goto('/index.html?fixture=empty&theme=light')
    await waitForFixture(page)

    const empty = page.locator('#fixture-empty-image')
    const image = empty.locator('.ew-empty__image')

    await expect(image).toHaveCSS('width', '120px')
    await expect(empty.locator('.ew-empty__img')).toBeVisible()
    // 内置插画在有自定义图片时隐藏
    const illustrationDisplay = await empty
      .locator('.ew-empty__illustration')
      .evaluate((element) => getComputedStyle(element).display)
    expect(illustrationDisplay).toBe('none')
  })

  test('image 插槽优先于 image 属性', async ({ page }) => {
    await page.goto('/index.html?fixture=empty&theme=light')
    await waitForFixture(page)

    const empty = page.locator('#fixture-empty-slots')
    const imageDisplay = await empty
      .locator('.ew-empty__img')
      .evaluate((element) => getComputedStyle(element).display)
    const illustrationDisplay = await empty
      .locator('.ew-empty__illustration')
      .evaluate((element) => getComputedStyle(element).display)

    // 插槽图片可见，image 属性对应的 img 与内置插画都隐藏
    await expect(empty.locator('img[slot="image"]')).toBeVisible()
    expect(imageDisplay).toBe('none')
    expect(illustrationDisplay).toBe('none')
  })
})

test.describe('Skeleton 骨架屏', () => {
  test('rows 属性应该同步段落占位行数', async ({ page }) => {
    await page.goto('/index.html?fixture=skeleton&theme=light')
    await waitForFixture(page)

    const skeleton = page.locator('#fixture-skeleton-dynamic')
    const rows = skeleton.locator('.ew-skeleton__row')

    await expect(rows).toHaveCount(2)

    await skeleton.evaluate((element) => element.setAttribute('rows', '4'))
    await expect(rows).toHaveCount(4)
  })

  test('setLoading 应该在占位与真实内容之间切换', async ({ page }) => {
    await page.goto('/index.html?fixture=skeleton&theme=light')
    await waitForFixture(page)

    const skeleton = page.locator('#fixture-skeleton-dynamic')

    await skeleton.evaluate((element) => {
      ;(element as HTMLElement & { setLoading: (loading: boolean) => void }).setLoading(true)
    })

    const placeholder = skeleton.locator('.ew-skeleton__placeholder')
    const content = skeleton.locator('.ew-skeleton__content')

    await expect(placeholder).toBeVisible()
    expect(await content.evaluate((element) => getComputedStyle(element).display)).toBe('none')

    await skeleton.evaluate((element) => {
      ;(element as HTMLElement & { setLoading: (loading: boolean) => void }).setLoading(false)
    })

    await expect(placeholder).toBeHidden()
    // 没有插槽内容时内容区高度为 0，改为断言展示状态与 loaded 类
    expect(await content.evaluate((element) => getComputedStyle(element).display)).toBe('block')
    const loaded = await skeleton.evaluate((element) =>
      Boolean(element.shadowRoot?.querySelector('.ew-skeleton--loaded'))
    )
    expect(loaded).toBe(true)

    const busy = await skeleton.evaluate((element) =>
      element.shadowRoot?.querySelector('.ew-skeleton')?.getAttribute('aria-busy')
    )
    expect(busy).toBe('false')
  })

  test('animated 与 avatar 应该生效', async ({ page }) => {
    await page.goto('/index.html?fixture=skeleton&theme=light')
    await waitForFixture(page)

    const skeleton = page.locator('#fixture-skeleton-avatar')
    const avatar = skeleton.locator('.ew-skeleton__avatar')

    await expect(avatar).toHaveCSS('width', '56px')

    const animation = await skeleton
      .locator('.ew-skeleton__row')
      .first()
      .evaluate((element) => getComputedStyle(element).animationName)
    expect(animation).toBe('ew-skeleton-loading')
  })

  test('loading="false" 时直接展示真实内容', async ({ page }) => {
    await page.goto('/index.html?fixture=skeleton&theme=light')
    await waitForFixture(page)

    const skeleton = page.locator('#fixture-skeleton-loaded')

    await expect(skeleton).toContainText('真实内容已加载完成')
    await expect(skeleton.locator('.ew-skeleton__placeholder')).toBeHidden()
  })
})

test.describe('Result 结果页', () => {
  test('icon 属性应该切换图标、图标颜色与语义角色', async ({ page }) => {
    await page.goto('/index.html?fixture=result&theme=light')
    await waitForFixture(page)

    const result = page.locator('#fixture-result-success')
    const icon = result.locator('.ew-result__icon')

    const getRole = () =>
      result.evaluate((element) =>
        element.shadowRoot?.querySelector('.ew-result')?.getAttribute('role')
      )
    const getColor = () => icon.evaluate((element) => getComputedStyle(element).color)

    expect(await getRole()).toBe('status')
    const successColor = await getColor()

    await result.evaluate((element) => element.setAttribute('icon', 'error'))

    expect(await getRole()).toBe('alert')
    // 图标颜色从成功色切换为错误色
    expect(await getColor()).not.toBe(successColor)
    // 错误图标由圆环与两条交叉线组成
    const lineCount = await result.evaluate(
      (element) => element.shadowRoot?.querySelectorAll('.ew-result__icon svg line').length
    )
    expect(lineCount).toBe(2)
  })

  test('title 与 sub-title 插槽应该优先于属性并支持富文本', async ({ page }) => {
    await page.goto('/index.html?fixture=result&theme=light')
    await waitForFixture(page)

    const result = page.locator('#fixture-result-slots')

    await expect(result.locator('[slot="title"]')).toBeVisible()
    await expect(result.locator('[slot="title"]')).toHaveText('自定义标题插槽')
    await expect(result.locator('[slot="sub-title"]')).toContainText('富文本')
    // 有插槽标题时标题区域不应该被隐藏
    expect(
      await result.locator('.ew-result__title').evaluate((element) => getComputedStyle(element).display)
    ).not.toBe('none')
  })

  test('icon 插槽存在时隐藏内置图标', async ({ page }) => {
    await page.goto('/index.html?fixture=result&theme=light')
    await waitForFixture(page)

    const result = page.locator('#fixture-result-slots')

    await expect(result.locator('[slot="icon"]')).toBeVisible()
    const innerDisplay = await result
      .locator('.ew-result__icon-inner')
      .evaluate((element) => getComputedStyle(element).display)
    expect(innerDisplay).toBe('none')
  })

  test('extra 插槽存在时才展示操作区，点击按钮写入日志', async ({ page }) => {
    await page.goto('/index.html?fixture=result&theme=light')
    await waitForFixture(page)

    const basicExtra = page.locator('#fixture-result-info .ew-result__extra')
    const slotExtra = page.locator('#fixture-result-slots .ew-result__extra')

    expect(await basicExtra.evaluate((element) => getComputedStyle(element).display)).toBe('none')
    expect(await slotExtra.evaluate((element) => getComputedStyle(element).display)).toBe('block')

    await page.locator('#fixture-result-action').click()
    await expect(page.locator('#fixture-result-log')).toHaveText('结果页：已点击查看详情')
  })

  test('title 置空应该隐藏标题，sub-title 更新应该同步文字', async ({ page }) => {
    await page.goto('/index.html?fixture=result&theme=light')
    await waitForFixture(page)

    const result = page.locator('#fixture-result-warning')
    const title = result.locator('.ew-result__title')

    await expect(title).toHaveText('有风险操作')

    await result.evaluate((element) => element.setAttribute('title', ''))
    expect(await title.evaluate((element) => getComputedStyle(element).display)).toBe('none')

    await result.evaluate((element) => element.setAttribute('sub-title', '网络已恢复，请继续操作。'))
    await expect(result.locator('.ew-result__sub-title')).toHaveText('网络已恢复，请继续操作。')
  })
})

test.describe('Loading 加载', () => {
  test('默认展示遮罩，hide / show 应该切换状态并同步 aria', async ({ page }) => {
    await page.goto('/index.html?fixture=loading&theme=light')
    await waitForFixture(page)

    const loading = page.locator('#fixture-loading-basic')
    const mask = loading.locator('.ew-loading__mask')

    await expect(mask).toHaveCSS('display', 'flex')
    await expect(loading).toHaveAttribute('aria-busy', 'true')
    await expect(mask).toHaveAttribute('aria-hidden', 'false')

    await loading.evaluate((element) => {
      ;(element as HTMLElement & { hide: () => void }).hide()
    })

    await expect(mask).toHaveCSS('display', 'none')
    await expect(loading).toHaveAttribute('aria-busy', 'false')
    await expect(mask).toHaveAttribute('aria-hidden', 'true')
    // 结束加载后内容仍然可见
    await expect(loading).toContainText('订单概览内容区域')

    await loading.evaluate((element) => {
      ;(element as HTMLElement & { show: () => void }).show()
    })
    await expect(mask).toHaveCSS('display', 'flex')
  })

  test('size 与 background 属性应该生效', async ({ page }) => {
    await page.goto('/index.html?fixture=loading&theme=light')
    await waitForFixture(page)

    const spinnerWidth = (selector: string) =>
      page
        .locator(`${selector} .ew-loading__spinner`)
        .evaluate((element) => getComputedStyle(element).width)

    expect(await spinnerWidth('#fixture-loading-small')).toBe('18px')
    expect(await spinnerWidth('#fixture-loading-basic')).toBe('24px')
    expect(await spinnerWidth('#fixture-loading-large')).toBe('32px')

    await expect(page.locator('#fixture-loading-background .ew-loading__mask')).toHaveCSS(
      'background-color',
      'rgba(14, 165, 233, 0.12)'
    )
  })

  test('spinner 插槽应该替换内置旋转图标', async ({ page }) => {
    await page.goto('/index.html?fixture=loading&theme=light')
    await waitForFixture(page)

    const loading = page.locator('#fixture-loading-custom')

    await expect(page.locator('#fixture-loading-spinner')).toBeVisible()
    // 插槽内容存在时内置图标不参与布局
    const fallbackHeight = await loading.evaluate((element) => {
      const svg = element.shadowRoot?.querySelector('.ew-loading__spinner svg')
      return svg ? svg.getBoundingClientRect().height : -1
    })
    expect(fallbackHeight).toBe(0)
  })

  test('loading="false" 时不展示遮罩，fullscreen 应该固定定位', async ({ page }) => {
    await page.goto('/index.html?fixture=loading&theme=light')
    await waitForFixture(page)

    const hidden = page.locator('#fixture-loading-hidden')
    await expect(hidden.locator('.ew-loading__mask')).toHaveCSS('display', 'none')
    await expect(hidden).toContainText('真实内容已加载完成')

    const basic = page.locator('#fixture-loading-basic')
    await basic.evaluate((element) => element.setAttribute('fullscreen', 'true'))
    await expect(basic.locator('.ew-loading__mask')).toHaveCSS('position', 'fixed')

    await basic.evaluate((element) => element.removeAttribute('fullscreen'))
    await expect(basic.locator('.ew-loading__mask')).toHaveCSS('position', 'absolute')
  })
})

test.describe('Pagination 分页', () => {
  test('点击页码与上下页应该更新高亮并写入日志', async ({ page }) => {
    await page.goto('/index.html?fixture=pagination&theme=light')
    await waitForFixture(page)

    const pagination = page.locator('#fixture-pagination-basic')
    const active = pagination.locator('.ew-pagination__item--active')

    await pagination.locator('.ew-pagination__item').nth(2).click()
    await expect(active).toHaveText('3')
    await expect(page.locator('#fixture-pagination-log')).toHaveText('分页：第 3 页')

    await pagination.locator('.ew-pagination__btn--next').click()
    await expect(active).toHaveText('4')

    await pagination.locator('.ew-pagination__btn--prev').click()
    await expect(active).toHaveText('3')

    // 默认 10 页超出 pager-count，首尾页码固定并用省略号占位
    await expect(pagination.locator('.ew-pagination__item')).toHaveCount(7)
    await expect(pagination.locator('.ew-pagination__ellipsis')).toHaveCount(1)
  })

  test('完整布局应该支持切换每页条数与跳页', async ({ page }) => {
    await page.goto('/index.html?fixture=pagination&theme=light')
    await waitForFixture(page)

    const pagination = page.locator('#fixture-pagination-full')

    await expect(pagination.locator('.ew-pagination__total')).toHaveText('共 200 条')

    const sizes = pagination.locator('.ew-pagination__sizes')
    await sizes.locator('.ew-select__wrapper').click()
    await sizes.locator('.ew-select__option').filter({ hasText: '20 条/页' }).click()
    await expect(pagination.locator('.ew-pagination__item').last()).toHaveText('10')
    await expect(page.locator('#fixture-pagination-log')).toHaveText('分页：第 1 页 / 每页 20 条')

    const input = pagination.locator('.ew-pagination__jumper-input')
    await input.fill('4')
    await input.press('Enter')
    await expect(pagination.locator('.ew-pagination__item--active')).toHaveText('4')
    await expect(page.locator('#fixture-pagination-log')).toHaveText('分页：第 4 页 / 每页 20 条')
  })

  test('background / small / disabled 应该生效', async ({ page }) => {
    await page.goto('/index.html?fixture=pagination&theme=light')
    await waitForFixture(page)

    await expect(
      page.locator('#fixture-pagination-background .ew-pagination__item--active')
    ).toHaveCSS('color', 'rgb(255, 255, 255)')

    await expect(
      page.locator('#fixture-pagination-small .ew-pagination__item').first()
    ).toHaveCSS('height', '24px')

    const disabled = page.locator('#fixture-pagination-disabled')
    await expect(disabled.locator('.ew-pagination__btn--next')).toBeDisabled()
    await expect(disabled.locator('.ew-pagination__item').first()).toBeDisabled()
  })

  test('hide-on-single-page 应该随页数变化显示隐藏', async ({ page }) => {
    await page.goto('/index.html?fixture=pagination&theme=light')
    await waitForFixture(page)

    const pagination = page.locator('#fixture-pagination-single')
    await expect(pagination).toBeHidden()

    await pagination.evaluate((element) => element.setAttribute('total', '50'))
    await expect(pagination).toBeVisible()
  })
})

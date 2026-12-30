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
})
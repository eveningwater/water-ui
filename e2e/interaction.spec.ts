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
import { test, expect } from '@playwright/test'

const fixtures = [
  'button',
  'link',
  'icon',
  'text',
  'input',
  'input-number',
  'checkbox',
  'radio',
  'select',
  'table',
  'scrollbar',
  'modal',
  'tooltip',
  'container',
  'grid',
  'space',
  'splitter',
  'form',
  'alert',
  'switch',
  'tag',
  'badge',
  'avatar',
  'empty',
  'skeleton',
  'card',
  'divider',
  'progress',
  'result',
  'loading',
  'pagination'
] as const
const themes = ['light', 'dark'] as const

// 弹窗以 fixed 定位覆盖整个视口，需要截取整页而不是夹具区域
const pageFixtures = new Set<string>(['modal'])

for (const fixture of fixtures) {
  for (const theme of themes) {
    test(`${fixture} 在 ${theme} 主题下的视觉表现`, async ({ page }) => {
      await page.goto(`/index.html?fixture=${fixture}&theme=${theme}`)

      await page.waitForFunction(() => document.body.dataset.fixtureReady === 'true')
      await page.waitForFunction(() => Boolean(customElements.get('ew-button')))

      const target = pageFixtures.has(fixture) ? page : page.locator('#fixture')
      await expect(target).toHaveScreenshot(`${fixture}-${theme}.png`)
    })
  }
}
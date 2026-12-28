import { test, expect } from '@playwright/test'

const fixtures = ['button', 'link', 'icon', 'text', 'input', 'input-number', 'checkbox', 'radio'] as const
const themes = ['light', 'dark'] as const

for (const fixture of fixtures) {
  for (const theme of themes) {
    test(`${fixture} 在 ${theme} 主题下的视觉表现`, async ({ page }) => {
      await page.goto(`/index.html?fixture=${fixture}&theme=${theme}`)

      await page.waitForFunction(() => document.body.dataset.fixtureReady === 'true')
      await page.waitForFunction(() => Boolean(customElements.get('ew-button')))

      await expect(page.locator('#fixture')).toHaveScreenshot(`${fixture}-${theme}.png`)
    })
  }
}
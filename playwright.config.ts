import { defineConfig, devices } from '@playwright/test'

const port = process.env.E2E_PORT ?? '5174'

export default defineConfig({
  testDir: './e2e',
  testIgnore: ['**/fixtures/**'],
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    deviceScaleFactor: 1,
    colorScheme: 'light',
    trace: 'off'
  },
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.01,
      animations: 'disabled',
      caret: 'hide'
    }
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 900, height: 600 }
      }
    }
  ],
  webServer: {
    command: `npx vite --config e2e/vite.config.ts --port ${port} --strictPort`,
    url: `http://localhost:${port}/index.html`,
    reuseExistingServer: !process.env.CI,
    timeout: 120000
  }
})
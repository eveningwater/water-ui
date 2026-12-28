import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  testIgnore: ['**/fixtures/**'],
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5174',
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
    command: 'npx vite --config e2e/vite.config.ts --port 5174 --strictPort',
    url: 'http://localhost:5174/index.html',
    reuseExistingServer: !process.env.CI,
    timeout: 120000
  }
})
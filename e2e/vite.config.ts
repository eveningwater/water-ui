import path from 'node:path'
import { defineConfig } from 'vite'

const repoRoot = path.resolve(__dirname, '..')

/**
 * 视觉回归测试专用 Vite 服务：
 * 以 e2e/fixtures 作为站点根目录，允许读取仓库源码中的组件与主题样式。
 */
export default defineConfig({
  root: path.resolve(__dirname, 'fixtures'),
  server: {
    fs: {
      allow: [repoRoot]
    }
  }
})
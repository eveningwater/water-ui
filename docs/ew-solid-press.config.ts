import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'
import { defineDocsConfig } from 'ew-solid-press'

const docsRoot = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(docsRoot, '..')

/**
 * 组件源码在 docs 根目录之外，Vite 默认不会监听这些文件，
 * 导致改了 packages/core 之后开发服务器仍然返回旧模块（刷新也一样）。
 * 这里补上监听，并在变化时清空模块缓存后整页刷新（自定义元素无法热替换）。
 */
function watchWorkspaceSources(): Plugin {
  const watchRoots = ['packages/core/src', 'packages/icons/src'].map((dir) =>
    path.resolve(repoRoot, dir)
  )

  return {
    name: 'water-ui:watch-workspace-sources',
    apply: 'serve',
    configureServer(server) {
      server.watcher.add(watchRoots)

      let timer: NodeJS.Timeout | null = null

      const reload = (file: string) => {
        if (!watchRoots.some((dir) => file.startsWith(dir))) return

        // 一次保存可能触发多个文件事件，合并成一次刷新
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
          timer = null
          server.moduleGraph.invalidateAll()
          server.ws.send({ type: 'full-reload' })
        }, 30)
      }

      server.watcher.on('change', reload)
      server.watcher.on('add', reload)
      server.watcher.on('unlink', reload)
    }
  }
}

export default defineDocsConfig({
  title: 'Water UI',
  description: '基于原生 Web Components 的现代化 UI 组件库',
  base: process.env.DOCS_BASE || '/',
  outDir: process.env.DOCS_OUT || 'dist',
  theme: { entry: './theme.tsx' },
  ssr: { noExternal: ['ew-solid-ui'], conditions: ['ssr'] },
  locales: {
    root: { label: '简体中文', lang: 'zh-CN', dir: '' }
  },
  markdown: {
    containers: ['tip', 'info', 'warning', 'danger', 'details']
  },
  componentDocs: {
    dataDir: 'data',
    demosDir: 'demos',
    routePrefix: '/components/',
    propsTable: true,
    codeFromSource: false,
    versionBadge: false
  },
  vite: {
    plugins: [watchWorkspaceSources()],
    optimizeDeps: {
      // press 运行时以源码形式发布且包含虚拟模块，预构建时 esbuild 无法解析这些虚拟模块
      exclude: [
        'ew-solid-press',
        'ew-solid-press/runtime',
        'ew-solid-press/runtime/search',
        'ew-solid-press-theme-ew-solid-ui'
      ]
    },
    resolve: {
      alias: {
        '@water-ui/core': path.resolve(repoRoot, 'packages/core/src/index.ts'),
        '@water-ui/icons': path.resolve(repoRoot, 'packages/icons/src/index.ts'),
        '@water-ui/utils': path.resolve(repoRoot, 'packages/utils/src/index.ts')
      }
    },
    server: {
      fs: {
        allow: [repoRoot, docsRoot]
      }
    }
  },
  themeConfig: {
    darkTheme: 'ink',
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      { text: '组件', link: '/components/button' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始',
          items: [
            { text: '快速开始', link: '/guide/' },
            { text: '主题定制', link: '/guide/theme' }
          ]
        },
        {
          text: '组件',
          items: [{ text: '组件总览', link: '/components/button' }]
        }
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Link 链接', link: '/components/link' },
            { text: 'Text 文本', link: '/components/text' }
          ]
        },
        {
          text: '表单组件',
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'InputNumber 数字输入框', link: '/components/input-number' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
            { text: 'Select 选择器', link: '/components/select' },
            { text: 'Switch 开关', link: '/components/switch' },
            { text: 'Form 表单', link: '/components/form' }
          ]
        },
        {
          text: '数据展示',
          items: [
            { text: 'Tag 标签', link: '/components/tag' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Divider 分割线', link: '/components/divider' },
            { text: 'Table 表格', link: '/components/table' },
            { text: 'Scrollbar 滚动条', link: '/components/scrollbar' }
          ]
        },
        {
          text: '反馈组件',
          items: [
            { text: 'Modal 弹窗', link: '/components/modal' },
            { text: 'Tooltip 文字提示', link: '/components/tooltip' },
            { text: 'Alert 提示', link: '/components/alert' }
          ]
        },
        {
          text: '布局组件',
          items: [
            { text: 'Container 布局容器', link: '/components/container' },
            { text: 'Grid 栅格', link: '/components/grid' },
            { text: 'Space 间距', link: '/components/space' },
            { text: 'Splitter 分割面板', link: '/components/splitter' }
          ]
        }
      ]
    },
    outline: { level: [2, 3], label: '本页目录' },
    search: { maxResults: 12 },
    socialLinks: [{ icon: 'github', link: 'https://github.com/eveningwater/water-ui' }],
    footer: {
      message: '基于 ew-solid-press 构建 · 使用原生 Web Components 打造的 UI 组件库',
      copyright: 'MIT Licensed · Water UI'
    }
  }
})

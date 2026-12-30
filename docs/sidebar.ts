import { readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { SidebarItem } from 'ew-solid-press'

/**
 * 组件文档侧边栏在构建期从 docs/data/*.tsx 的条目中自动汇总：
 * 新增组件时只要在 data 文件里写好 id / group / name，并加入 defineEntries 即可，
 * 不需要再手动维护侧边栏导航。
 *
 * 侧边栏在文档站启动 / 构建时计算，新增或调整组件后重启 dev server 即可看到最新导航。
 */

// 分组展示顺序与标题，新增分组时在这里补一条
const GROUP_ORDER = ['basic', 'form', 'data', 'feedback', 'layout'] as const

const GROUP_LABELS: Record<string, string> = {
  basic: '基础组件',
  form: '表单组件',
  data: '数据展示',
  feedback: '反馈组件',
  layout: '布局组件'
}

interface EntryMeta {
  id: string
  group: string
  title: string
}

const dataDir = resolve(dirname(fileURLToPath(import.meta.url)), 'data')

// 条目对象定义到文件顶格的 "}" 为止，与现有 data 文件的写法保持一致
const ENTRY_RE = /^const (\w+): WaterDocEntry = \{[\s\S]*?^\}/gm
const EXPORT_RE = /defineEntries\(\[([\s\S]*?)\]\)/

const readFileEntries = (file: string): Map<string, EntryMeta> => {
  const source = readFileSync(resolve(dataDir, file), 'utf-8')
  const metas = new Map<string, EntryMeta>()

  for (const match of source.matchAll(ENTRY_RE)) {
    const [definition, variable] = match
    const id = definition.match(/id: ['"]([^'"]+)['"]/)?.[1]
    const group = definition.match(/group: ['"]([^'"]+)['"]/)?.[1]
    const title = definition.match(/name: \{[^}]*zh: ['"]([^'"]+)['"]/)?.[1]

    if (!id || !group || !title) {
      throw new Error(`[docs/sidebar] 无法解析 ${file} 中的条目 ${variable}，请检查 id / group / name 字段`)
    }

    metas.set(variable, { id, group, title })
  }

  return metas
}

const readFileOrder = (file: string, metas: Map<string, EntryMeta>): EntryMeta[] => {
  const source = readFileSync(resolve(dataDir, file), 'utf-8')
  const exported = source.match(EXPORT_RE)?.[1]

  if (!exported) {
    throw new Error(`[docs/sidebar] ${file} 缺少 defineEntries([...]) 导出，无法确定侧边栏顺序`)
  }

  return exported
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((variable) => {
      const meta = metas.get(variable)
      if (!meta) {
        throw new Error(`[docs/sidebar] ${file} 中 defineEntries 引用了不存在的条目 ${variable}`)
      }
      return meta
    })
}

const collectEntries = (): EntryMeta[] => {
  const files = readdirSync(dataDir)
    .filter((file) => file.endsWith('.tsx'))
    .sort()
  const entries: EntryMeta[] = []
  const seen = new Set<string>()

  for (const file of files) {
    const metas = readFileEntries(file)
    for (const meta of readFileOrder(file, metas)) {
      if (seen.has(meta.id)) {
        throw new Error(`[docs/sidebar] 组件 id "${meta.id}" 重复，请检查 ${file}`)
      }
      if (!GROUP_LABELS[meta.group]) {
        throw new Error(
          `[docs/sidebar] 组件 ${meta.id} 使用了未登记的分组 "${meta.group}"，请在 GROUP_LABELS 中补充`
        )
      }
      seen.add(meta.id)
      entries.push(meta)
    }
  }

  return entries
}

const entries = collectEntries()

export const componentSidebar: SidebarItem[] = GROUP_ORDER.map((group) => ({
  text: GROUP_LABELS[group],
  items: entries
    .filter((entry) => entry.group === group)
    .map((entry) => ({ text: entry.title, link: `/components/${entry.id}` }))
})).filter((group) => group.items!.length > 0)

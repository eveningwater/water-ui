import type { DocEntry } from 'ew-solid-press'
import type { JSX } from 'solid-js'

export interface DocLocalized {
  zh: string
  en?: string
}

export interface DocPropRow {
  name: string
  type: string
  default?: string
  desc: DocLocalized
}

export interface DocDemo {
  title: DocLocalized
  desc?: DocLocalized
  since?: string
  demo: () => JSX.Element
  code: string
}

export interface WaterDocEntry {
  id: string
  group?: string
  name: DocLocalized | string
  desc?: DocLocalized | string
  badge?: DocLocalized | string
  demos?: DocDemo[]
  props?: DocPropRow[]
  events?: { name: string; detail?: string; desc: DocLocalized }[]
  methods?: { name: string; desc: DocLocalized }[]
  slots?: { name: string; desc: DocLocalized }[]
}

const normalizeLocalized = (value?: DocLocalized | string) => {
  if (value === undefined) return undefined
  if (typeof value === 'string') return { zh: value, en: value }
  return { zh: value.zh, en: value.en ?? value.zh }
}

/** 将事件、方法、插槽统一整理进 API 表格，并补齐本地化字段 */
export function defineEntries(entries: WaterDocEntry[]): DocEntry[] {
  return entries.map((entry) => {
    const props: DocPropRow[] = [...(entry.props ?? [])]

    entry.events?.forEach((event) => {
      props.push({
        name: `事件 ${event.name}`,
        type: event.detail ?? 'CustomEvent',
        desc: event.desc
      })
    })

    entry.methods?.forEach((method) => {
      props.push({
        name: `方法 ${method.name}`,
        type: '方法',
        desc: method.desc
      })
    })

    entry.slots?.forEach((slot) => {
      props.push({
        name: `插槽 ${slot.name}`,
        type: 'Slot',
        desc: slot.desc
      })
    })

    return {
      id: entry.id,
      group: entry.group,
      name: normalizeLocalized(entry.name)!,
      desc: normalizeLocalized(entry.desc),
      badge: normalizeLocalized(entry.badge),
      demos: entry.demos?.map((demo) => ({
        title: normalizeLocalized(demo.title)!,
        desc: normalizeLocalized(demo.desc),
        since: demo.since,
        demo: demo.demo,
        code: demo.code
      })),
      props: props.map((prop) => ({
        name: prop.name,
        type: prop.type,
        default: prop.default,
        desc: normalizeLocalized(prop.desc)!
      }))
    }
  })
}

import { createSignal, onCleanup, onMount, type JSX } from 'solid-js'
import { ensureWaterUI } from './water-ui-client'

export interface WaterDemoProps {
  html: string
  setup?: (root: HTMLElement) => void | (() => void)
  class?: string
  style?: JSX.CSSProperties
}

/** 组件示例容器：等待 water-ui 自定义元素注册完成后渲染 HTML 片段 */
export function WaterDemo(props: WaterDemoProps) {
  let container!: HTMLDivElement
  const [ready, setReady] = createSignal(false)

  onMount(() => {
    let disposed = false
    let cleanup: void | (() => void)

    ensureWaterUI().then(() => {
      if (disposed) return
      container.innerHTML = props.html
      cleanup = props.setup?.(container)
      setReady(true)
    })

    onCleanup(() => {
      disposed = true
      cleanup?.()
    })
  })

  return (
    <div
      ref={container}
      class={`water-demo ${props.class ?? ''}`.trim()}
      data-ready={ready() ? 'true' : 'false'}
      style={props.style}
    />
  )
}

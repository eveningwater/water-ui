let loading: Promise<unknown> | null = null

/** 仅在浏览器端按需加载并注册 water-ui 自定义元素，避免 SSR 阶段访问 DOM API */
export function ensureWaterUI(): Promise<unknown> {
  if (typeof window === 'undefined') return Promise.resolve()

  if (!loading) {
    loading = import('@water-ui/core')
  }

  return loading
}

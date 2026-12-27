/// <reference types="vite/client" />

declare module 'virtual:ew-solid-press/demos' {
  import type { Component } from 'solid-js'
  export const demoSource: (name: string) => string | undefined
  export const demoHighlighted: (name: string) => string
  export const loadDemoModule: (
    name: string
  ) => (() => Promise<{ default: Component }>) | undefined
}

declare module 'virtual:ew-solid-press/config' {
  const config: any
  export default config
}

declare module 'virtual:ew-solid-press/routes' {
  const routes: any[]
  export default routes
}

declare module 'virtual:ew-solid-press/theme' {
  export const Layout: any
  export const Home: any
  export const DocPage: any
  export const ComponentPage: any
  export const Nav: any
  export const Sidebar: any
  export const Aside: any
  export const Footer: any
  export const Search: any
  export const PageLayout: any
  export const NotFound: any
}

const DARK_THEME_VALUES = ['dark', 'ink'];

const themeElements = new Set<HTMLElement>();
let themeObserver: MutationObserver | null = null;

function isDarkTheme(): boolean {
  if (typeof document === 'undefined' || !document.documentElement) return false;
  const root = document.documentElement;
  const theme = root.getAttribute('data-theme');
  return (theme !== null && DARK_THEME_VALUES.includes(theme)) || root.classList.contains('dark');
}

function syncThemeAttribute(element: HTMLElement): void {
  if (isDarkTheme()) {
    if (element.getAttribute('data-ew-theme') !== 'dark') {
      element.setAttribute('data-ew-theme', 'dark');
    }
  } else if (element.hasAttribute('data-ew-theme')) {
    element.removeAttribute('data-ew-theme');
  }
}

function ensureThemeObserver(): void {
  if (themeObserver || typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;
  themeObserver = new MutationObserver(() => {
    themeElements.forEach((element) => {
      if (!element.isConnected) {
        themeElements.delete(element);
        return;
      }
      syncThemeAttribute(element);
    });
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme', 'class']
  });
}

function registerThemeElement(element: HTMLElement): void {
  themeElements.add(element);
  syncThemeAttribute(element);
  ensureThemeObserver();
}

export abstract class BaseComponent extends HTMLElement {
  protected shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  // 注入组件样式
  protected injectStyles(styles: string): void {
    // 移除已存在的样式
    const existingStyle = this.shadow.querySelector('style');
    if (existingStyle) {
      existingStyle.remove();
    }

    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    this.shadow.appendChild(styleElement);
  }

  protected createElement(tag: string, attributes: Record<string, string> = {}): HTMLElement {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        element.setAttribute(key, value);
      }
    });
    return element;
  }

  protected dispatchCustomEvent(
    name: string,
    detail?: any,
    options?: { bubbles?: boolean; composed?: boolean }
  ): void {
    const event = new CustomEvent(name, {
      detail,
      bubbles: options?.bubbles ?? true,
      composed: options?.composed ?? true
    });
    this.dispatchEvent(event);
  }

  protected initProps(): void {
    // 子类可以重写此方法
  }

  protected abstract render(): void;

  connectedCallback(): void {
    registerThemeElement(this);
    this.initProps();
    this.render();
  }

  attributeChangedCallback(_name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue !== newValue) {
      this.initProps();
      this.render();
    }
  }
} 
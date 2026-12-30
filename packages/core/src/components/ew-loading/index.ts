import { BaseComponent } from '../../utils/base-component';
import { LoadingProps } from '../../types';
import { loadingStyles } from './style';

const DEFAULT_SPINNER = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" opacity="0.25"></circle>
    <path d="M21 12a9 9 0 0 0-9-9"></path>
  </svg>
`;

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

const LOADING_SIZES = ['small', 'medium', 'large'];

const normalizeSize = (value: string | null): LoadingProps['size'] =>
  value && LOADING_SIZES.includes(value)
    ? (value as LoadingProps['size'])
    : 'medium';

export class EwLoading extends BaseComponent {
  private loadingProps: LoadingProps = {};
  private rootElement: HTMLElement | null = null;
  private maskElement: HTMLElement | null = null;
  private textElement: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    this.loadingProps = {
      // 默认处于加载中，写 loading="false" 时只展示内容
      loading: this.getAttribute('loading') === null ? true : readBooleanAttr(this.getAttribute('loading')),
      text: this.getAttribute('text') || '',
      size: normalizeSize(this.getAttribute('size')),
      fullscreen: readBooleanAttr(this.getAttribute('fullscreen')),
      background: this.getAttribute('background') || ''
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(loadingStyles);

    this.rootElement = this.createElement('div', { class: 'ew-loading' });

    const contentSlot = this.createElement('slot') as HTMLSlotElement;
    this.rootElement.appendChild(contentSlot);

    this.maskElement = this.createElement('div', { class: 'ew-loading__mask' });
    this.maskElement.setAttribute('role', 'status');
    this.maskElement.setAttribute('aria-live', 'polite');

    const spinnerElement = this.createElement('span', { class: 'ew-loading__spinner' });
    const spinnerSlot = this.createElement('slot') as HTMLSlotElement;
    spinnerSlot.setAttribute('name', 'spinner');
    // 默认插槽内容即内置旋转图标，用户提供 spinner 插槽时自动替换
    spinnerSlot.innerHTML = DEFAULT_SPINNER;
    spinnerElement.appendChild(spinnerSlot);

    this.textElement = this.createElement('p', { class: 'ew-loading__text' });

    this.maskElement.appendChild(spinnerElement);
    this.maskElement.appendChild(this.textElement);

    this.rootElement.appendChild(this.maskElement);
    this.shadow.appendChild(this.rootElement);
  }

  private updateView = (): void => {
    if (!this.rootElement || !this.maskElement || !this.textElement) return;

    const { loading = true, text = '', size = 'medium', fullscreen, background = '' } = this.loadingProps;

    const classes = ['ew-loading'];
    if (loading) classes.push('ew-loading--loading');
    if (fullscreen) classes.push('ew-loading--fullscreen');
    if (!text) classes.push('ew-loading--no-text');
    this.rootElement.className = classes.join(' ');

    // 尺寸通过宿主属性驱动，同时同步给外部可读的状态
    if (this.getAttribute('size') !== size) {
      this.setAttribute('size', size);
    }

    // 文案只在内容变化时写入，避免无谓的 DOM 操作
    if (this.textElement.textContent !== text) {
      this.textElement.textContent = text;
    }

    if (background) {
      this.maskElement.style.setProperty('background', background);
    } else {
      this.maskElement.style.removeProperty('background');
    }

    this.maskElement.setAttribute('aria-hidden', String(!loading));
    this.setAttribute('aria-busy', String(Boolean(loading)));
  };

  // ========== 公共方法 ==========

  /** 当前是否处于加载中 */
  public getLoading(): boolean {
    return this.loadingProps.loading ?? true;
  }

  /** 设置加载状态，等价于修改 loading 属性 */
  public setLoading(loading: boolean): void {
    this.setAttribute('loading', String(Boolean(loading)));
  }

  /** 开始加载 */
  public show(): void {
    this.setLoading(true);
  }

  /** 结束加载 */
  public hide(): void {
    this.setLoading(false);
  }

  static get observedAttributes(): string[] {
    return ['loading', 'text', 'size', 'fullscreen', 'background'];
  }
}

// 注册组件
if (!customElements.get('ew-loading')) {
  customElements.define('ew-loading', EwLoading);
}

import { BaseComponent } from '../../utils/base-component';
import { DividerProps } from '../../types';
import { dividerStyles } from './style';

const POSITIONS: NonNullable<DividerProps['contentPosition']>[] = ['left', 'center', 'right'];

const normalizePosition = (value: string | null): NonNullable<DividerProps['contentPosition']> =>
  value && POSITIONS.includes(value as NonNullable<DividerProps['contentPosition']>)
    ? (value as NonNullable<DividerProps['contentPosition']>)
    : 'center';

export class EwDivider extends BaseComponent {
  private dividerProps: DividerProps = {};
  private rootElement: HTMLElement | null = null;
  private startLine: HTMLElement | null = null;
  private textElement: HTMLElement | null = null;
  private endLine: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    this.dividerProps = {
      direction: this.getAttribute('direction') === 'vertical' ? 'vertical' : 'horizontal',
      borderStyle: this.getAttribute('border-style') || 'solid',
      contentPosition: normalizePosition(this.getAttribute('content-position'))
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(dividerStyles);

    this.rootElement = this.createElement('div', { class: 'ew-divider', role: 'separator' });

    this.startLine = this.createElement('span', { class: 'ew-divider__line ew-divider__line--start' });

    this.textElement = this.createElement('span', { class: 'ew-divider__text' });
    this.textElement.appendChild(this.createElement('slot'));

    this.endLine = this.createElement('span', { class: 'ew-divider__line ew-divider__line--end' });

    this.rootElement.appendChild(this.startLine);
    this.rootElement.appendChild(this.textElement);
    this.rootElement.appendChild(this.endLine);

    this.shadow.appendChild(this.rootElement);

    // 插槽文本变化后需要重新判断是否为「带文字」分割线
    this.textElement.querySelector('slot')?.addEventListener('slotchange', () => this.render());
  }

  /** 是否有文字内容（来自默认插槽） */
  private hasText(): boolean {
    return Boolean((this.textContent || '').trim());
  }

  private updateView(): void {
    if (!this.rootElement) return;

    const { direction = 'horizontal', borderStyle = 'solid', contentPosition = 'center' } =
      this.dividerProps;

    const isVertical = direction === 'vertical';
    const withText = !isVertical && this.hasText();

    const classes = ['ew-divider', `ew-divider--${direction}`];
    if (!isVertical) classes.push(`ew-divider--${contentPosition}`);
    if (withText) classes.push('ew-divider--with-text');

    this.rootElement.className = classes.join(' ');
    this.rootElement.setAttribute('aria-orientation', isVertical ? 'vertical' : 'horizontal');
    this.rootElement.style.setProperty('--ew-divider-style', borderStyle);

    // 垂直分割线需要宿主保持 inline 布局，才能夹在文字中间
    this.classList.toggle('ew-divider-vertical-host', isVertical);
  }

  static get observedAttributes(): string[] {
    return ['direction', 'border-style', 'content-position'];
  }
}

// 注册组件
if (!customElements.get('ew-divider')) {
  customElements.define('ew-divider', EwDivider);
}

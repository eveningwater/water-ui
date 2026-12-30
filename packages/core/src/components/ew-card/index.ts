import { BaseComponent } from '../../utils/base-component';
import { CardProps } from '../../types';
import { cardStyles } from './style';

const SHADOWS: CardProps['shadow'][] = ['always', 'hover', 'never'];

const normalizeShadow = (value: string | null): CardProps['shadow'] =>
  value && SHADOWS.includes(value as CardProps['shadow']) ? (value as CardProps['shadow']) : 'always';

export class EwCard extends BaseComponent {
  private cardProps: CardProps = {};
  private cardElement: HTMLElement | null = null;
  private headerElement: HTMLElement | null = null;
  private headerSlot: HTMLSlotElement | null = null;
  private bodyElement: HTMLElement | null = null;
  private footerElement: HTMLElement | null = null;
  private footerSlot: HTMLSlotElement | null = null;

  protected initProps(): void {
    super.initProps();

    this.cardProps = {
      header: this.getAttribute('header') || '',
      footer: this.getAttribute('footer') || '',
      shadow: normalizeShadow(this.getAttribute('shadow')),
      bodyStyle: this.getAttribute('body-style') || ''
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.cardElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(cardStyles);

    this.cardElement = this.createElement('div', { class: 'ew-card' });

    this.headerElement = this.createElement('div', { class: 'ew-card__header' });
    this.headerSlot = this.createElement('slot') as HTMLSlotElement;
    this.headerSlot.setAttribute('name', 'header');
    this.headerElement.appendChild(this.headerSlot);

    this.bodyElement = this.createElement('div', { class: 'ew-card__body' });
    this.bodyElement.appendChild(this.createElement('slot'));

    this.footerElement = this.createElement('div', { class: 'ew-card__footer' });
    this.footerSlot = this.createElement('slot') as HTMLSlotElement;
    this.footerSlot.setAttribute('name', 'footer');
    this.footerElement.appendChild(this.footerSlot);

    this.cardElement.appendChild(this.headerElement);
    this.cardElement.appendChild(this.bodyElement);
    this.cardElement.appendChild(this.footerElement);

    this.shadow.appendChild(this.cardElement);

    // 插槽内容变化后需要重新判断头部 / 底部是否展示
    this.headerSlot.addEventListener('slotchange', () => this.render());
    this.footerSlot.addEventListener('slotchange', () => this.render());
  }

  /** 是否存在指定名字的插槽内容（元素或非空文本） */
  private hasSlotContent(name: string): boolean {
    return Array.from(this.childNodes).some((node) => {
      // 3 为文本节点，元素节点才可能声明 slot
      if (node.nodeType === 3) return false;
      if (node.nodeType !== 1) return false;

      return (node as Element).getAttribute('slot') === name;
    });
  }

  private updateView(): void {
    if (!this.cardElement || !this.headerElement || !this.footerElement || !this.bodyElement) {
      return;
    }

    const { header = '', footer = '', shadow, bodyStyle } = this.cardProps;

    const hasHeader = Boolean(header) || this.hasSlotContent('header');
    const hasFooter = Boolean(footer) || this.hasSlotContent('footer');

    if (this.headerSlot && this.headerSlot.textContent !== header) {
      this.headerSlot.textContent = header;
    }
    if (this.footerSlot && this.footerSlot.textContent !== footer) {
      this.footerSlot.textContent = footer;
    }

    const classes = ['ew-card', `ew-card--shadow-${shadow || 'always'}`];
    if (hasHeader) classes.push('ew-card--with-header');
    if (hasFooter) classes.push('ew-card--with-footer');

    this.cardElement.className = classes.join(' ');

    // 内容区样式以 body-style 为准，为空时回到默认内边距
    this.bodyElement.style.cssText = bodyStyle || '';
  }

  static get observedAttributes(): string[] {
    return ['header', 'footer', 'shadow', 'body-style'];
  }
}

// 注册组件
if (!customElements.get('ew-card')) {
  customElements.define('ew-card', EwCard);
}

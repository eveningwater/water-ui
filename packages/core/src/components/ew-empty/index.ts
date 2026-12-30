import { BaseComponent } from '../../utils/base-component';
import { EmptyProps } from '../../types';
import { emptyStyles } from './style';

const DEFAULT_DESCRIPTION = '暂无数据';
const DEFAULT_IMAGE_SIZE = 100;

/** 内置空状态插画，颜色跟随 currentColor 适配主题 */
const EMPTY_ILLUSTRATION = `
  <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <ellipse cx="32" cy="41" rx="24" ry="4" fill="currentColor" stroke="none" opacity="0.12"></ellipse>
    <path d="M9 20h46v18H9z"></path>
    <path d="M9 20l5-8h36l5 8"></path>
    <path d="M25 28h14"></path>
  </svg>
`;

const readNumberAttr = (value: string | null, fallback: number): number => {
  if (value === null || value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export class EwEmpty extends BaseComponent {
  private emptyProps: EmptyProps = {};
  private rootElement: HTMLElement | null = null;
  private imageElement: HTMLElement | null = null;
  private imgElement: HTMLImageElement | null = null;
  private illustrationElement: HTMLElement | null = null;
  private descriptionElement: HTMLElement | null = null;
  private bottomElement: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    const description = this.getAttribute('description');

    this.emptyProps = {
      // 未设置时使用默认文案，显式传空字符串则隐藏描述
      description: description === null ? DEFAULT_DESCRIPTION : description,
      image: this.getAttribute('image') || '',
      imageSize: readNumberAttr(this.getAttribute('image-size'), DEFAULT_IMAGE_SIZE)
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(emptyStyles);

    this.rootElement = this.createElement('div', { class: 'ew-empty' });

    this.imageElement = this.createElement('div', { class: 'ew-empty__image' });

    this.imgElement = this.createElement('img', { class: 'ew-empty__img', alt: '' }) as HTMLImageElement;

    this.illustrationElement = this.createElement('span', { class: 'ew-empty__illustration' });
    this.illustrationElement.innerHTML = EMPTY_ILLUSTRATION;

    const imageSlot = this.createElement('slot') as HTMLSlotElement;
    imageSlot.setAttribute('name', 'image');
    imageSlot.addEventListener('slotchange', this.updateView);

    this.imageElement.appendChild(this.imgElement);
    this.imageElement.appendChild(imageSlot);
    this.imageElement.appendChild(this.illustrationElement);

    this.descriptionElement = this.createElement('p', { class: 'ew-empty__description' });

    this.bottomElement = this.createElement('div', { class: 'ew-empty__bottom' });
    const bottomSlot = this.createElement('slot') as HTMLSlotElement;
    bottomSlot.addEventListener('slotchange', this.updateView);
    this.bottomElement.appendChild(bottomSlot);

    this.rootElement.appendChild(this.imageElement);
    this.rootElement.appendChild(this.descriptionElement);
    this.rootElement.appendChild(this.bottomElement);

    this.shadow.appendChild(this.rootElement);
  }

  private updateView = (): void => {
    if (
      !this.rootElement ||
      !this.imgElement ||
      !this.illustrationElement ||
      !this.descriptionElement ||
      !this.bottomElement
    ) {
      return;
    }

    const { description = '', image = '', imageSize = DEFAULT_IMAGE_SIZE } = this.emptyProps;

    const hasImageSlot = this.hasSlotContent('image');
    const hasImage = Boolean(image) && !hasImageSlot;
    const hasDescription = Boolean(description);
    const hasBottom = this.hasDefaultSlotContent();

    const classes = ['ew-empty'];
    if (hasImage) classes.push('ew-empty--with-image');
    if (hasImageSlot) classes.push('ew-empty--with-image-slot');
    if (!hasDescription) classes.push('ew-empty--no-description');
    if (hasBottom) classes.push('ew-empty--with-bottom');
    this.rootElement.className = classes.join(' ');

    this.imageElement?.style.setProperty('--ew-empty-image-size', `${imageSize}px`);

    // 自定义图片地址只在没有 image 插槽时使用
    if (hasImage) {
      if (this.imgElement.getAttribute('src') !== image) this.imgElement.setAttribute('src', image);
    } else if (this.imgElement.hasAttribute('src')) {
      this.imgElement.removeAttribute('src');
    }

    // 描述文字只在内容变化时写入，避免无谓的 DOM 操作
    if (this.descriptionElement.textContent !== description) {
      this.descriptionElement.textContent = description;
    }
  };

  /** 是否存在指定名字的插槽内容（元素节点才可能声明 slot） */
  private hasSlotContent(name: string): boolean {
    return Array.from(this.childNodes).some(
      (node) => node.nodeType === Node.ELEMENT_NODE && (node as Element).getAttribute('slot') === name
    );
  }

  /** 默认插槽是否有可见内容 */
  private hasDefaultSlotContent(): boolean {
    return Array.from(this.childNodes).some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE ||
        (node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== '')
    );
  }

  // ========== 公共方法 ==========

  /** 当前描述文字 */
  public getDescription(): string {
    return this.emptyProps.description ?? '';
  }

  /** 设置描述文字，传空字符串可隐藏描述 */
  public setDescription(description: string): void {
    this.setAttribute('description', description ?? '');
  }

  static get observedAttributes(): string[] {
    return ['description', 'image', 'image-size'];
  }
}

// 注册组件
if (!customElements.get('ew-empty')) {
  customElements.define('ew-empty', EwEmpty);
}

import { BaseComponent } from '../../utils/base-component';
import { TagProps, TagType } from '../../types';
import { CloseIcon } from '@water-ui/icons';
import { tagStyles } from './style';

const TAG_TYPES: TagType[] = ['primary', 'success', 'info', 'warning', 'danger', 'error'];

const normalizeType = (value: string | null): 'primary' | 'success' | 'info' | 'warning' | 'danger' => {
  if (value && TAG_TYPES.includes(value as TagType)) {
    return value === 'error' ? 'danger' : (value as 'primary' | 'success' | 'info' | 'warning' | 'danger');
  }
  return 'primary';
};

const normalizeEffect = (value: string | null): TagProps['effect'] =>
  value === 'dark' || value === 'plain' ? value : 'light';

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

export class EwTag extends BaseComponent {
  private tagProps: TagProps = {};
  private rootElement: HTMLElement | null = null;
  private contentElement: HTMLElement | null = null;
  private closeButton: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    const size = this.getAttribute('size') as TagProps['size'];

    this.tagProps = {
      type: normalizeType(this.getAttribute('type')),
      effect: normalizeEffect(this.getAttribute('effect')),
      size: size === 'small' || size === 'large' ? size : 'medium',
      closable: readBooleanAttr(this.getAttribute('closable')),
      round: readBooleanAttr(this.getAttribute('round')),
      color: this.getAttribute('color') || '',
      disabled: readBooleanAttr(this.getAttribute('disabled'))
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(tagStyles);

    this.rootElement = this.createElement('span', { class: 'ew-tag' });

    this.contentElement = this.createElement('span', { class: 'ew-tag__content' });
    this.contentElement.appendChild(this.createElement('slot'));

    this.closeButton = this.createElement('button', {
      class: 'ew-tag__close',
      type: 'button',
      'aria-label': '关闭'
    });
    this.closeButton.innerHTML = CloseIcon({ size: '12px' });
    this.closeButton.addEventListener('click', this.handleCloseClick);

    this.rootElement.appendChild(this.contentElement);
    this.rootElement.appendChild(this.closeButton);

    this.shadow.appendChild(this.rootElement);
  }

  private updateView(): void {
    if (!this.rootElement) return;

    const { type = 'primary', effect = 'light', size, closable, round, color, disabled } =
      this.tagProps;

    const classes = ['ew-tag', `ew-tag--${type}`, `ew-tag--${effect}`];
    if (size && size !== 'medium') classes.push(`ew-tag--${size}`);
    if (closable && !disabled) classes.push('ew-tag--closable');
    if (round) classes.push('ew-tag--round');
    if (disabled) classes.push('ew-tag--disabled');

    this.rootElement.className = classes.join(' ');

    // 自定义颜色直接写在行内样式上，优先级高于主题类
    if (color) {
      this.rootElement.style.backgroundColor = color;
      this.rootElement.style.borderColor = color;
      this.rootElement.style.color = '#ffffff';
    } else {
      this.rootElement.style.backgroundColor = '';
      this.rootElement.style.borderColor = '';
      this.rootElement.style.color = '';
    }
  }

  private handleCloseClick = (event: Event): void => {
    // 避免触发外层可点击元素
    event.stopPropagation();
    this.close();
  };

  // ========== 公共方法 ==========

  /** 文本内容（来自默认插槽） */
  public getText(): string {
    return (this.textContent || '').trim();
  }

  /** 关闭标签，派发 close 事件，由使用方决定是否移除节点 */
  public close(): void {
    if (this.tagProps.disabled) return;

    this.dispatchCustomEvent('close', { text: this.getText() });
  }

  static get observedAttributes(): string[] {
    return ['type', 'effect', 'size', 'closable', 'round', 'color', 'disabled'];
  }
}

// 注册组件
if (!customElements.get('ew-tag')) {
  customElements.define('ew-tag', EwTag);
}

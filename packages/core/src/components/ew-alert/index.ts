import { BaseComponent } from '../../utils/base-component';
import { AlertProps, AlertType } from '../../types';
import { CloseIcon, ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from '@water-ui/icons';
import { alertStyles } from './style';

/** 支持的类型，danger 作为 error 的别名 */
const ALERT_TYPES: AlertType[] = ['success', 'info', 'warning', 'error', 'danger'];

/** 各类型对应的图标 */
const TYPE_ICONS: Record<string, (props: { size?: string }) => string> = {
  success: SuccessIcon,
  info: InfoIcon,
  warning: WarningIcon,
  error: ErrorIcon
};

const normalizeType = (value: string | null): AlertType => {
  if (value && ALERT_TYPES.includes(value as AlertType)) {
    return value === 'danger' ? 'error' : (value as AlertType);
  }
  return 'info';
};

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

export class EwAlert extends BaseComponent {
  private alertProps: AlertProps = {};
  private visible = true;
  private rootElement: HTMLElement | null = null;
  private iconElement: HTMLElement | null = null;
  private titleElement: HTMLElement | null = null;
  private titleSlot: HTMLSlotElement | null = null;
  private descriptionElement: HTMLElement | null = null;
  private descriptionSlot: HTMLSlotElement | null = null;
  private closeButton: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    this.alertProps = {
      title: this.getAttribute('title') || '',
      description: this.getAttribute('description') || '',
      type: normalizeType(this.getAttribute('type')),
      effect: this.getAttribute('effect') === 'dark' ? 'dark' : 'light',
      closable: readBooleanAttr(this.getAttribute('closable')),
      closeText: this.getAttribute('close-text') || '',
      showIcon: readBooleanAttr(this.getAttribute('show-icon')),
      center: readBooleanAttr(this.getAttribute('center'))
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateContent();
    this.updateClasses();
    this.updateVisible();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(alertStyles);

    this.rootElement = this.createElement('div', { class: 'ew-alert', role: 'alert' });

    this.iconElement = this.createElement('span', { class: 'ew-alert__icon' });

    const contentElement = this.createElement('div', { class: 'ew-alert__content' });

    this.titleElement = this.createElement('span', { class: 'ew-alert__title' });
    this.titleSlot = this.createElement('slot') as HTMLSlotElement;
    this.titleSlot.setAttribute('name', 'title');
    this.titleElement.appendChild(this.titleSlot);

    this.descriptionElement = this.createElement('p', { class: 'ew-alert__description' });
    this.descriptionSlot = this.createElement('slot') as HTMLSlotElement;
    this.descriptionElement.appendChild(this.descriptionSlot);

    contentElement.appendChild(this.titleElement);
    contentElement.appendChild(this.descriptionElement);

    this.closeButton = this.createElement('button', {
      class: 'ew-alert__close-btn',
      type: 'button',
      'aria-label': '关闭'
    });
    this.closeButton.addEventListener('click', this.handleCloseClick);

    this.rootElement.appendChild(this.iconElement);
    this.rootElement.appendChild(contentElement);
    this.rootElement.appendChild(this.closeButton);

    this.shadow.appendChild(this.rootElement);

    // 插槽内容变化后需要重新判断标题与描述是否可见
    this.titleSlot.addEventListener('slotchange', () => this.render());
    this.descriptionSlot.addEventListener('slotchange', () => this.render());
  }

  /** 是否存在指定名字的插槽内容（元素或非空文本） */
  private hasSlotContent(name?: string): boolean {
    return Array.from(this.childNodes).some((node) => {
      // 3 为文本节点，元素节点才可能声明 slot
      if (node.nodeType === 3) {
        return name === undefined && Boolean(node.textContent?.trim());
      }
      if (node.nodeType !== 1) return false;

      const element = node as Element;
      return name ? element.getAttribute('slot') === name : !element.hasAttribute('slot');
    });
  }

  private updateContent(): void {
    const {
      title = '',
      description = '',
      type = 'info',
      closeText = '',
      showIcon
    } = this.alertProps;
    if (!this.iconElement || !this.titleElement || !this.descriptionElement || !this.closeButton) {
      return;
    }

    // 插槽的 fallback 文本即属性值，有插槽内容时浏览器会自动使用插槽内容
    // 只在内容变化时写入，避免 slotchange -> render -> 写入 的循环
    if (this.titleSlot && this.titleSlot.textContent !== title) {
      this.titleSlot.textContent = title;
    }
    if (this.descriptionSlot && this.descriptionSlot.textContent !== description) {
      this.descriptionSlot.textContent = description;
    }

    const hasTitle = Boolean(title) || this.hasSlotContent('title');
    const hasDescription = Boolean(description) || this.hasSlotContent();

    this.titleElement.style.display = hasTitle ? '' : 'none';
    this.descriptionElement.style.display = hasDescription ? '' : 'none';

    const iconHtml = showIcon ? (TYPE_ICONS[type] || TYPE_ICONS.info)({ size: '20px' }) : '';
    if (this.iconElement.innerHTML !== iconHtml) this.iconElement.innerHTML = iconHtml;

    const closeHtml = closeText || CloseIcon({ size: '14px' });
    if (this.closeButton.innerHTML !== closeHtml) this.closeButton.innerHTML = closeHtml;

    this.rootElement?.classList.toggle('ew-alert--with-description', hasDescription);
  }

  private updateClasses(): void {
    if (!this.rootElement) return;

    const { type, effect, closable, showIcon, center } = this.alertProps;
    const classes = ['ew-alert', `ew-alert--${type}`, `ew-alert--${effect}`];

    if (closable) classes.push('ew-alert--closable');
    if (showIcon) classes.push('ew-alert--with-icon');
    if (center) classes.push('ew-alert--center');
    if (this.rootElement.classList.contains('ew-alert--with-description')) {
      classes.push('ew-alert--with-description');
    }

    this.rootElement.className = classes.join(' ');
  }

  private updateVisible(): void {
    this.hidden = !this.visible;
  }

  private handleCloseClick = (): void => {
    this.close();
  };

  // ========== 公共方法 ==========

  /** 关闭提示，派发 close 事件 */
  public close(): void {
    if (!this.visible) return;

    this.visible = false;
    this.updateVisible();
    this.dispatchCustomEvent('close', {
      type: this.alertProps.type,
      title: this.alertProps.title
    });
  }

  /** 重新显示提示，派发 open 事件 */
  public open(): void {
    if (this.visible) return;

    this.visible = true;
    this.updateVisible();
    this.dispatchCustomEvent('open', { type: this.alertProps.type });
  }

  public getVisible(): boolean {
    return this.visible;
  }

  public setVisible(visible: boolean): void {
    if (visible) {
      this.open();
    } else {
      this.close();
    }
  }

  static get observedAttributes(): string[] {
    return [
      'title',
      'description',
      'type',
      'effect',
      'closable',
      'close-text',
      'show-icon',
      'center'
    ];
  }
}

// 注册组件
if (!customElements.get('ew-alert')) {
  customElements.define('ew-alert', EwAlert);
}

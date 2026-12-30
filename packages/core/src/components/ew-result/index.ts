import { BaseComponent } from '../../utils/base-component';
import { ResultIconType, ResultProps } from '../../types';
import { ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from '@water-ui/icons';
import { resultStyles } from './style';

/** 支持的图标类型 */
const RESULT_ICON_TYPES: ResultIconType[] = ['success', 'warning', 'info', 'error'];

/** 各类型对应的内置图标 */
const ICON_RENDERERS: Record<ResultIconType, (props: { size?: string }) => string> = {
  success: SuccessIcon,
  warning: WarningIcon,
  info: InfoIcon,
  error: ErrorIcon
};

/** 警告与错误属于需要立即关注的反馈，使用 alert 角色，其余使用 status */
const STATUS_ROLES: Record<ResultIconType, string> = {
  success: 'status',
  info: 'status',
  warning: 'alert',
  error: 'alert'
};

const normalizeIcon = (value: string | null): ResultIconType => {
  if (value && RESULT_ICON_TYPES.includes(value as ResultIconType)) {
    return value as ResultIconType;
  }
  return 'info';
};

export class EwResult extends BaseComponent {
  private resultProps: ResultProps = {};
  private rootElement: HTMLElement | null = null;
  private iconElement: HTMLElement | null = null;
  private iconInnerElement: HTMLElement | null = null;
  private titleElement: HTMLElement | null = null;
  private titleSlot: HTMLSlotElement | null = null;
  private subTitleElement: HTMLElement | null = null;
  private subTitleSlot: HTMLSlotElement | null = null;
  private extraElement: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    this.resultProps = {
      icon: normalizeIcon(this.getAttribute('icon')),
      title: this.getAttribute('title') || '',
      subTitle: this.getAttribute('sub-title') || ''
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(resultStyles);

    this.rootElement = this.createElement('div', { class: 'ew-result' });

    this.iconElement = this.createElement('div', { class: 'ew-result__icon' });
    this.iconInnerElement = this.createElement('span', { class: 'ew-result__icon-inner' });

    const iconSlot = this.createElement('slot') as HTMLSlotElement;
    iconSlot.setAttribute('name', 'icon');
    iconSlot.addEventListener('slotchange', this.updateView);

    this.iconElement.appendChild(this.iconInnerElement);
    this.iconElement.appendChild(iconSlot);

    this.titleElement = this.createElement('h2', { class: 'ew-result__title' });
    this.titleSlot = this.createElement('slot') as HTMLSlotElement;
    this.titleSlot.setAttribute('name', 'title');
    this.titleSlot.addEventListener('slotchange', this.updateView);
    this.titleElement.appendChild(this.titleSlot);

    this.subTitleElement = this.createElement('p', { class: 'ew-result__sub-title' });
    this.subTitleSlot = this.createElement('slot') as HTMLSlotElement;
    this.subTitleSlot.setAttribute('name', 'sub-title');
    this.subTitleSlot.addEventListener('slotchange', this.updateView);
    this.subTitleElement.appendChild(this.subTitleSlot);

    this.extraElement = this.createElement('div', { class: 'ew-result__extra' });
    const extraSlot = this.createElement('slot') as HTMLSlotElement;
    extraSlot.setAttribute('name', 'extra');
    extraSlot.addEventListener('slotchange', this.updateView);
    this.extraElement.appendChild(extraSlot);

    this.rootElement.appendChild(this.iconElement);
    this.rootElement.appendChild(this.titleElement);
    this.rootElement.appendChild(this.subTitleElement);
    this.rootElement.appendChild(this.extraElement);

    this.shadow.appendChild(this.rootElement);
  }

  private updateView = (): void => {
    if (
      !this.rootElement ||
      !this.iconInnerElement ||
      !this.titleSlot ||
      !this.subTitleSlot
    ) {
      return;
    }

    const { icon = 'info', title = '', subTitle = '' } = this.resultProps;

    const hasIconSlot = this.hasSlotContent('icon');
    const hasTitle = Boolean(title) || this.hasSlotContent('title');
    const hasSubTitle = Boolean(subTitle) || this.hasSlotContent('sub-title');
    const hasExtra = this.hasSlotContent('extra');

    const classes = ['ew-result', `ew-result--${icon}`];
    if (hasIconSlot) classes.push('ew-result--with-icon-slot');
    if (!hasTitle) classes.push('ew-result--no-title');
    if (!hasSubTitle) classes.push('ew-result--no-sub-title');
    if (hasExtra) classes.push('ew-result--with-extra');
    this.rootElement.className = classes.join(' ');

    // 类型变化时同步无障碍角色
    this.rootElement.setAttribute('role', STATUS_ROLES[icon]);

    // 内置图标的尺寸交给 CSS 变量控制，方便外部统一调整
    const iconHtml = ICON_RENDERERS[icon]({ size: 'var(--ew-result-icon-size)' });
    if (this.iconInnerElement.innerHTML !== iconHtml) {
      this.iconInnerElement.innerHTML = iconHtml;
    }

    // 插槽的 fallback 内容即属性值，有插槽内容时浏览器会自动使用插槽内容
    // 只在内容变化时写入，避免 slotchange -> updateView -> 写入 的循环
    if (this.titleSlot.textContent !== title) {
      this.titleSlot.textContent = title;
    }
    if (this.subTitleSlot.textContent !== subTitle) {
      this.subTitleSlot.textContent = subTitle;
    }
  };

  /** 是否存在指定名字的插槽内容（元素节点才可能声明 slot） */
  private hasSlotContent(name: string): boolean {
    return Array.from(this.childNodes).some(
      (node) => node.nodeType === Node.ELEMENT_NODE && (node as Element).getAttribute('slot') === name
    );
  }

  static get observedAttributes(): string[] {
    return ['icon', 'title', 'sub-title'];
  }
}

// 注册组件
if (!customElements.get('ew-result')) {
  customElements.define('ew-result', EwResult);
}

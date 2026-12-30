import { BaseComponent } from '../../utils/base-component';
import { BadgeProps, BadgeType } from '../../types';
import { badgeStyles } from './style';

const BADGE_TYPES: BadgeType[] = ['primary', 'success', 'warning', 'danger', 'info'];

const readNumberAttr = (value: string | null, fallback: number): number => {
  if (value === null || value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

export class EwBadge extends BaseComponent {
  private badgeProps: BadgeProps = {};
  private rootElement: HTMLElement | null = null;
  private contentElement: HTMLElement | null = null;
  private slotElement: HTMLSlotElement | null = null;

  protected initProps(): void {
    super.initProps();

    const type = this.getAttribute('type') as BadgeType | null;

    this.badgeProps = {
      value: this.getAttribute('value') ?? '',
      max: readNumberAttr(this.getAttribute('max'), 99),
      isDot: readBooleanAttr(this.getAttribute('is-dot')),
      hidden: readBooleanAttr(this.getAttribute('hidden')),
      type: type && BADGE_TYPES.includes(type) ? type : 'danger',
      showZero: readBooleanAttr(this.getAttribute('show-zero'))
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(badgeStyles);

    this.rootElement = this.createElement('span', { class: 'ew-badge' });

    this.slotElement = this.createElement('slot') as HTMLSlotElement;
    // 插槽内容由使用方后续动态修改时，需要同步切换独立/包裹布局
    this.slotElement.addEventListener('slotchange', this.handleSlotChange);

    this.contentElement = this.createElement('sup', { class: 'ew-badge__content' });

    this.rootElement.appendChild(this.slotElement);
    this.rootElement.appendChild(this.contentElement);

    this.shadow.appendChild(this.rootElement);
  }

  private updateView(): void {
    if (!this.rootElement || !this.contentElement) return;

    const { value, max = 99, isDot, hidden, type = 'danger', showZero } = this.badgeProps;
    const { text, visible } = this.resolveValue(value, max, showZero, isDot);

    const classes = ['ew-badge'];
    if (isDot) classes.push('ew-badge--dot');
    // 没有默认插槽内容时徽标独立展示，不做右上角偏移
    if (!this.hasSlotContent()) classes.push('ew-badge--standalone');
    this.rootElement.className = classes.join(' ');

    const contentClasses = ['ew-badge__content', `ew-badge__content--${type}`];
    if (hidden || !visible) contentClasses.push('ew-badge__content--hidden');
    this.contentElement.className = contentClasses.join(' ');
    this.contentElement.textContent = isDot ? '' : text;
  }

  /** 计算徽标显示的文字与是否可见 */
  private resolveValue(
    value: BadgeProps['value'],
    max: number,
    showZero: boolean | undefined,
    isDot: boolean | undefined
  ): { text: string; visible: boolean } {
    if (isDot) return { text: '', visible: true };

    const raw = String(value ?? '').trim();
    if (raw === '') return { text: '', visible: false };

    const numeric = Number(raw);
    // 非数字内容（例如「new」）原样展示
    if (!Number.isFinite(numeric)) return { text: raw, visible: true };

    // 值为 0 时默认隐藏，show-zero 打开后显示
    if (numeric === 0 && !showZero) return { text: '0', visible: false };

    const limit = Math.max(0, Math.floor(max));
    return { text: numeric > limit ? `${limit}+` : String(numeric), visible: true };
  }

  /** 默认插槽是否有可见内容 */
  private hasSlotContent(): boolean {
    return Array.from(this.childNodes).some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE ||
        (node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== '')
    );
  }

  private handleSlotChange = (): void => {
    if (!this.rootElement) return;
    this.rootElement.classList.toggle('ew-badge--standalone', !this.hasSlotContent());
  };

  // ========== 公共方法 ==========

  /** 徽标当前展示的文字，隐藏或小圆点模式下为空字符串 */
  public getValue(): string {
    if (this.contentElement?.classList.contains('ew-badge__content--hidden')) return '';
    return this.contentElement?.textContent ?? '';
  }

  /** 设置徽标内容，等价于修改 value 属性 */
  public setValue(value: BadgeProps['value']): void {
    this.setAttribute('value', String(value ?? ''));
  }

  static get observedAttributes(): string[] {
    return ['value', 'max', 'is-dot', 'hidden', 'type', 'show-zero'];
  }
}

// 注册组件
if (!customElements.get('ew-badge')) {
  customElements.define('ew-badge', EwBadge);
}

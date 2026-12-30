import { BaseComponent } from '../../utils/base-component';
import { SwitchProps, SwitchValue } from '../../types';
import { LoadingIcon } from '@water-ui/icons';
import { switchStyles } from './style';

/** 属性值转成布尔 / 数字 / 字符串 */
const parseValue = (value: string | null): SwitchValue | undefined => {
  if (value === null) return undefined;
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value.trim() !== '' && !Number.isNaN(Number(value))) return Number(value);
  return value;
};

/** 开关值比较：字符串化后比较，兼容 'true' 与 true 混用 */
const isSameValue = (a: SwitchValue | undefined, b: SwitchValue | undefined): boolean =>
  String(a) === String(b);

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

export class EwSwitch extends BaseComponent {
  private switchProps: SwitchProps = {};
  private isChecked = false;
  private beforeChangeHook?: (value: SwitchValue) => boolean | Promise<boolean>;
  private rootElement: HTMLButtonElement | null = null;
  private coreElement: HTMLElement | null = null;
  private actionElement: HTMLElement | null = null;
  private activeInnerLabel: HTMLElement | null = null;
  private inactiveInnerLabel: HTMLElement | null = null;
  private activeOuterLabel: HTMLElement | null = null;
  private inactiveOuterLabel: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    const width = this.getAttribute('width');
    const size = this.getAttribute('size') as SwitchProps['size'];

    this.switchProps = {
      activeValue: parseValue(this.getAttribute('active-value')) ?? true,
      inactiveValue: parseValue(this.getAttribute('inactive-value')) ?? false,
      activeText: this.getAttribute('active-text') || '',
      inactiveText: this.getAttribute('inactive-text') || '',
      activeColor: this.getAttribute('active-color') || '',
      inactiveColor: this.getAttribute('inactive-color') || '',
      inlinePrompt: readBooleanAttr(this.getAttribute('inline-prompt')),
      width: width ? parseInt(width, 10) : undefined,
      loading: readBooleanAttr(this.getAttribute('loading')),
      disabled: readBooleanAttr(this.getAttribute('disabled')),
      size: size === 'small' || size === 'large' ? size : 'medium',
      name: this.getAttribute('name') || '',
      id: this.getAttribute('id') || ''
    };

    this.initCheckedState();
  }

  /** 根据 model-value / checked 计算当前状态 */
  private initCheckedState(): void {
    const modelAttr = this.getAttribute('model-value') ?? this.getAttribute('value');

    if (modelAttr === null) {
      this.isChecked = this.hasAttribute('checked');
      return;
    }

    this.isChecked = isSameValue(parseValue(modelAttr), this.getActiveValue());
  }

  protected render(): void {
    this.ensureStructure();
    this.updateView();
  }

  private ensureStructure(): void {
    if (this.rootElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(switchStyles);

    this.rootElement = this.createElement('button', {
      class: 'ew-switch',
      type: 'button',
      role: 'switch'
    }) as HTMLButtonElement;
    this.rootElement.addEventListener('click', this.handleClick);

    this.inactiveOuterLabel = this.createElement('span', {
      class: 'ew-switch__label ew-switch__label--outer'
    });

    this.coreElement = this.createElement('span', { class: 'ew-switch__core' });

    this.activeInnerLabel = this.createElement('span', {
      class: 'ew-switch__label ew-switch__label--inner ew-switch__label--inner-checked'
    });
    this.inactiveInnerLabel = this.createElement('span', {
      class: 'ew-switch__label ew-switch__label--inner ew-switch__label--inner-unchecked'
    });
    this.actionElement = this.createElement('span', { class: 'ew-switch__action' });

    this.coreElement.appendChild(this.activeInnerLabel);
    this.coreElement.appendChild(this.inactiveInnerLabel);
    this.coreElement.appendChild(this.actionElement);

    this.activeOuterLabel = this.createElement('span', {
      class: 'ew-switch__label ew-switch__label--outer'
    });

    this.rootElement.appendChild(this.inactiveOuterLabel);
    this.rootElement.appendChild(this.coreElement);
    this.rootElement.appendChild(this.activeOuterLabel);

    this.shadow.appendChild(this.rootElement);
  }

  private updateView(): void {
    if (
      !this.rootElement ||
      !this.actionElement ||
      !this.activeInnerLabel ||
      !this.inactiveInnerLabel ||
      !this.activeOuterLabel ||
      !this.inactiveOuterLabel
    ) {
      return;
    }

    const {
      activeText = '',
      inactiveText = '',
      activeColor,
      inactiveColor,
      inlinePrompt,
      width,
      loading,
      disabled,
      size,
      name
    } = this.switchProps;

    const classes = ['ew-switch'];
    if (size && size !== 'medium') classes.push(`ew-switch--${size}`);
    if (disabled) classes.push('ew-switch--disabled');
    if (loading) classes.push('ew-switch--loading');
    if (this.isChecked) classes.push('ew-switch--checked');

    this.rootElement.className = classes.join(' ');
    this.rootElement.setAttribute('aria-checked', String(this.isChecked));
    this.rootElement.disabled = Boolean(disabled);

    if (name) {
      this.rootElement.setAttribute('name', name);
    } else {
      this.rootElement.removeAttribute('name');
    }

    if (activeColor) {
      this.rootElement.style.setProperty('--ew-switch-active-color', activeColor);
    } else {
      this.rootElement.style.removeProperty('--ew-switch-active-color');
    }

    if (inactiveColor) {
      this.rootElement.style.setProperty('--ew-switch-inactive-color', inactiveColor);
    } else {
      this.rootElement.style.removeProperty('--ew-switch-inactive-color');
    }

    if (width) {
      this.rootElement.style.setProperty('--ew-switch-width', `${width}px`);
    } else {
      this.rootElement.style.removeProperty('--ew-switch-width');
    }

    // 文案：行内模式显示在轨道内，否则显示在两侧
    this.activeInnerLabel.textContent = activeText;
    this.inactiveInnerLabel.textContent = inactiveText;
    this.activeOuterLabel.textContent = activeText;
    this.inactiveOuterLabel.textContent = inactiveText;

    const showInner = Boolean(inlinePrompt);
    const showActiveInner = showInner && Boolean(activeText) && this.isChecked;
    const showInactiveInner = showInner && Boolean(inactiveText) && !this.isChecked;
    const showActiveOuter = !showInner && Boolean(activeText);
    const showInactiveOuter = !showInner && Boolean(inactiveText);

    this.activeInnerLabel.classList.toggle('ew-switch__label--hidden', !showActiveInner);
    this.inactiveInnerLabel.classList.toggle('ew-switch__label--hidden', !showInactiveInner);
    this.activeOuterLabel.classList.toggle('ew-switch__label--hidden', !showActiveOuter);
    this.inactiveOuterLabel.classList.toggle('ew-switch__label--hidden', !showInactiveOuter);

    const actionHtml = loading ? LoadingIcon({ size: '10px' }) : '';
    if (this.actionElement.innerHTML !== actionHtml) this.actionElement.innerHTML = actionHtml;
  }

  private getActiveValue(): SwitchValue {
    return this.switchProps.activeValue ?? true;
  }

  private getInactiveValue(): SwitchValue {
    return this.switchProps.inactiveValue ?? false;
  }

  private emitChange(): void {
    const value = this.getValue();
    this.dispatchCustomEvent('change', value);
    this.dispatchCustomEvent('input', value);
  }

  private handleClick = async (): Promise<void> => {
    if (this.switchProps.disabled || this.switchProps.loading) return;

    const nextValue = this.isChecked ? this.getInactiveValue() : this.getActiveValue();

    if (this.beforeChangeHook) {
      try {
        const allowed = await this.beforeChangeHook(nextValue);
        if (allowed === false) return;
      } catch {
        return;
      }
    }

    this.setValue(nextValue, true);
  };

  // ========== 公共方法 ==========

  public getChecked(): boolean {
    return this.isChecked;
  }

  public getValue(): SwitchValue {
    return this.isChecked ? this.getActiveValue() : this.getInactiveValue();
  }

  public setValue(value: SwitchValue, emit = false): void {
    this.isChecked = isSameValue(value, this.getActiveValue());
    this.setAttribute('model-value', String(value));
    this.updateView();
    if (emit) this.emitChange();
  }

  public toggle(): void {
    this.setValue(this.isChecked ? this.getInactiveValue() : this.getActiveValue(), true);
  }

  public focus(): void {
    this.rootElement?.focus();
  }

  /** 切换前的钩子，返回 false 或 resolve(false) 可以阻止切换 */
  public set beforeChange(fn: ((value: SwitchValue) => boolean | Promise<boolean>) | undefined) {
    this.beforeChangeHook = fn;
  }

  public get beforeChange(): ((value: SwitchValue) => boolean | Promise<boolean>) | undefined {
    return this.beforeChangeHook;
  }

  static get observedAttributes(): string[] {
    return [
      'model-value',
      'value',
      'checked',
      'active-value',
      'inactive-value',
      'active-text',
      'inactive-text',
      'active-color',
      'inactive-color',
      'inline-prompt',
      'width',
      'loading',
      'disabled',
      'size',
      'name',
      'id'
    ];
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue === newValue) return;

    // 状态类属性只更新视图，避免重建按钮导致焦点丢失
    if (name === 'model-value' || name === 'value' || name === 'checked') {
      this.initCheckedState();
      this.updateView();
      return;
    }

    this.initProps();
    this.render();
  }
}

// 注册组件
if (!customElements.get('ew-switch')) {
  customElements.define('ew-switch', EwSwitch);
}

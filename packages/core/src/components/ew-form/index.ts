import { BaseComponent } from '../../utils/base-component';
import {
  FormLabelPosition,
  FormProps,
  FormRule,
  FormRules,
  FormValidateError
} from '../../types';
import { getByPath, hasByPath, setByPath } from '../../utils/model-path';
import { formStyles } from './style';
import type { EwFormItem } from './ew-form-item';
import './ew-form-item';

/** 会被表单统一接管尺寸与禁用状态的子控件 */
const CONTROL_SELECTOR = [
  'ew-input',
  'ew-input-number',
  'ew-select',
  'ew-checkbox',
  'ew-checkbox-group',
  'ew-checkbox-button',
  'ew-radio',
  'ew-radio-group',
  'ew-radio-button',
  'ew-switch'
].join(', ');

const LABEL_POSITIONS: FormLabelPosition[] = ['left', 'right', 'top'];

const parseJSON = (value: string | null): any => {
  if (!value) return undefined;

  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
};

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

export class EwForm extends BaseComponent {
  private formProps: FormProps = {};
  private model: Record<string, any> = {};
  private attrRules: FormRules | undefined;
  private objectRules: FormRules | undefined;
  private lastModelAttr: string | null = null;
  private formElement: HTMLElement | null = null;
  private disabledStates = new WeakMap<Element, string | null>();
  private sizeStates = new WeakMap<Element, string | null>();
  private childObserver: MutationObserver | null = null;

  protected initProps(): void {
    super.initProps();

    // model 属性仅作为初始数据源，运行期以内部对象为准
    const modelAttr = this.getAttribute('model');
    if (modelAttr !== this.lastModelAttr) {
      this.lastModelAttr = modelAttr;
      const parsed = parseJSON(modelAttr);
      this.model = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    }

    this.attrRules = parseJSON(this.getAttribute('rules')) || undefined;

    const labelPosition = this.getAttribute('label-position') as FormLabelPosition | null;

    this.formProps = {
      model: this.model,
      rules: this.getRules(),
      labelWidth: this.getAttribute('label-width') || '',
      labelPosition:
        labelPosition && LABEL_POSITIONS.includes(labelPosition) ? labelPosition : 'right',
      inline: readBooleanAttr(this.getAttribute('inline')),
      size: (this.getAttribute('size') as FormProps['size']) || undefined,
      disabled: readBooleanAttr(this.getAttribute('disabled')),
      showMessage: this.getAttribute('show-message') !== 'false',
      validateOnRuleChange: this.getAttribute('validate-on-rule-change') !== 'false'
    };
  }

  protected render(): void {
    if (!this.formElement) {
      this.shadow.innerHTML = '';
      this.injectStyles(formStyles);

      this.formElement = this.createElement('div', { class: 'ew-form' });
      this.formElement.appendChild(this.createElement('slot'));
      this.shadow.appendChild(this.formElement);
    }

    this.updateClasses();
    this.syncControlHeight();
    this.applyControlState();
    this.syncItems();
  }

  /** 控件行高随表单尺寸变化，保证标签与控件垂直居中 */
  private syncControlHeight(): void {
    const heights: Record<string, string> = { small: '28px', medium: '36px', large: '44px' };
    const height = this.formProps.size ? heights[this.formProps.size] : '';

    if (height) {
      this.style.setProperty('--ew-form-control-height', height);
    } else {
      this.style.removeProperty('--ew-form-control-height');
    }
  }

  private updateClasses(): void {
    if (!this.formElement) return;

    const position = this.formProps.labelPosition || 'right';
    const classes = ['ew-form', `ew-form--${position}`];
    if (this.formProps.inline) classes.push('ew-form--inline');

    this.formElement.className = classes.join(' ');
  }

  /** 把表单的 size / disabled 下发给子控件，取消时恢复子控件原有属性 */
  private applyControlState(): void {
    const controls = Array.from(this.querySelectorAll(CONTROL_SELECTOR)) as HTMLElement[];

    controls.forEach((control) => {
      this.applyDisabled(control);
      this.applySize(control);
    });
  }

  private applyDisabled(control: HTMLElement): void {
    if (this.formProps.disabled) {
      if (!this.disabledStates.has(control)) {
        this.disabledStates.set(control, control.getAttribute('disabled'));
      }
      if (!control.hasAttribute('disabled')) control.setAttribute('disabled', '');
      return;
    }

    if (!this.disabledStates.has(control)) return;

    const original = this.disabledStates.get(control) ?? null;
    this.disabledStates.delete(control);
    if (original === null) {
      control.removeAttribute('disabled');
    } else {
      control.setAttribute('disabled', original);
    }
  }

  private applySize(control: HTMLElement): void {
    const size = this.formProps.size;

    if (size) {
      if (!this.sizeStates.has(control)) {
        this.sizeStates.set(control, control.getAttribute('size'));
      }
      if (control.getAttribute('size') !== size) control.setAttribute('size', size);
      return;
    }

    if (!this.sizeStates.has(control)) return;

    const original = this.sizeStates.get(control) ?? null;
    this.sizeStates.delete(control);
    if (original === null) {
      control.removeAttribute('size');
    } else {
      control.setAttribute('size', original);
    }
  }

  /** 表单配置变化后同步给每个表单项 */
  private syncItems(): void {
    this.getFormItems().forEach((item) => {
      if (typeof item.syncFromForm === 'function') item.syncFromForm();
    });
  }

  private getFormItems(): EwFormItem[] {
    const items = Array.from(this.querySelectorAll('ew-form-item')) as EwFormItem[];

    // 通过 innerHTML 解析时子元素可能尚未完成升级，主动升级确保实例方法可用
    items.forEach((item) => {
      if (
        typeof item.validate !== 'function' &&
        typeof customElements !== 'undefined' &&
        typeof customElements.upgrade === 'function'
      ) {
        customElements.upgrade(item);
      }
    });

    return items;
  }

  private observeChildren(): void {
    if (this.childObserver || typeof MutationObserver === 'undefined') return;

    this.childObserver = new MutationObserver((mutations) => {
      if (!mutations.some((mutation) => mutation.type === 'childList')) return;
      this.applyControlState();
      this.syncItems();
    });

    this.childObserver.observe(this, { childList: true, subtree: true });
  }

  // ========== 公共方法 ==========

  public getModel(): Record<string, any> {
    return this.model;
  }

  public setModel(model: Record<string, any>): void {
    this.model = model || {};
    this.setAttribute('model', JSON.stringify(this.model));
    this.syncItems();
  }

  public getFieldValue(prop: string): any {
    return getByPath(this.model, prop);
  }

  public hasFieldValue(prop: string): boolean {
    return hasByPath(this.model, prop);
  }

  public setFieldValue(prop: string, value: any): void {
    if (!prop) return;
    setByPath(this.model, prop, value);
  }

  public getRules(): FormRules | undefined {
    if (!this.attrRules && !this.objectRules) return undefined;
    return { ...(this.attrRules || {}), ...(this.objectRules || {}) };
  }

  public getRulesFor(prop: string): FormRule[] {
    if (!prop) return [];

    const rules = this.getRules();
    const rule = rules ? rules[prop] : undefined;
    if (!rule) return [];

    return Array.isArray(rule) ? rule : [rule];
  }

  public getFormOptions(): {
    labelPosition: FormLabelPosition;
    labelWidth: string | number;
    inline: boolean;
    size?: FormProps['size'];
    disabled: boolean;
    showMessage: boolean;
  } {
    return {
      labelPosition: this.formProps.labelPosition || 'right',
      labelWidth: this.formProps.labelWidth || '',
      inline: Boolean(this.formProps.inline),
      size: this.formProps.size,
      disabled: Boolean(this.formProps.disabled),
      showMessage: this.formProps.showMessage !== false
    };
  }

  /** 校验整个表单 */
  public async validate(): Promise<boolean> {
    const items = this.getFormItems();
    const results = await Promise.all(items.map((item) => item.validate()));
    const errors: FormValidateError[] = items
      .filter((item) => Boolean(item.getError()))
      .map((item) => ({ prop: item.getProp(), message: item.getError() }));

    const valid = results.every(Boolean);
    this.dispatchCustomEvent('validate', { valid, errors });

    return valid;
  }

  /** 校验指定字段，未传参数时校验全部字段 */
  public async validateField(props?: string | string[]): Promise<boolean> {
    const list = this.getFilteredItems(props);
    const results = await Promise.all(list.map((item) => item.validate()));

    return results.every(Boolean);
  }

  /** 重置指定字段的值与校验状态 */
  public resetFields(props?: string | string[]): void {
    this.getFilteredItems(props).forEach((item) => item.resetField());
  }

  /** 清空指定字段的校验信息 */
  public clearValidate(props?: string | string[]): void {
    this.getFilteredItems(props).forEach((item) => item.clearValidate());
  }

  /** 校验通过后派发 submit 事件 */
  public async submit(): Promise<boolean> {
    const valid = await this.validate();
    if (valid) this.dispatchCustomEvent('submit', this.getModel());

    return valid;
  }

  private getFilteredItems(props?: string | string[]): EwFormItem[] {
    if (props === undefined) return this.getFormItems();

    const targets = Array.isArray(props) ? props : [props];

    return this.getFormItems().filter((item) => targets.includes(item.getProp()));
  }

  /** 规则对象，用于设置包含 validator 函数的规则 */
  public set rules(rules: FormRules | undefined) {
    this.objectRules = rules;
    if (this.formProps.validateOnRuleChange !== false) this.clearValidate();
    this.syncItems();
  }

  public get rules(): FormRules | undefined {
    return this.getRules();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.observeChildren();
  }

  disconnectedCallback(): void {
    this.childObserver?.disconnect();
    this.childObserver = null;
  }

  static get observedAttributes(): string[] {
    return [
      'model',
      'rules',
      'label-width',
      'label-position',
      'inline',
      'size',
      'disabled',
      'show-message',
      'validate-on-rule-change'
    ];
  }
}

// 注册组件
if (!customElements.get('ew-form')) {
  customElements.define('ew-form', EwForm);
}

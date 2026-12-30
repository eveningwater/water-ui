import { BaseComponent } from '../../../utils/base-component';
import {
  FormItemProps,
  FormLabelPosition,
  FormRule,
  FormRuleInput,
  FormRuleTrigger
} from '../../../types';
import { formItemStyles } from './style';
import type { EwForm } from '../index';

/** 表单项内可作为数据源的控件 */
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

/** 以「选中状态」作为值的控件 */
const CHECKED_TAGS = new Set(['EW-CHECKBOX', 'EW-CHECKBOX-BUTTON', 'EW-RADIO', 'EW-RADIO-BUTTON']);

/** 原生控件直接读取 value */
const NATIVE_VALUE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/\S+$/i;
const PHONE_RE = /^1[3-9]\d{9}$/;

interface RuleContext {
  label: string;
  prop: string;
  model: Record<string, any>;
}

const normalizeRules = (input?: FormRuleInput): FormRule[] => {
  if (!input) return [];
  return Array.isArray(input) ? input : [input];
};

const isEmptyValue = (value: unknown): boolean => {
  if (value === undefined || value === null || value === '') return true;
  if (Array.isArray(value)) return value.length === 0;
  return false;
};

const isNumeric = (value: unknown): boolean => {
  if (typeof value === 'number') return !Number.isNaN(value);
  if (typeof value === 'string') return value.trim() !== '' && !Number.isNaN(Number(value));
  return false;
};

const lengthOf = (value: unknown): number | undefined => {
  if (typeof value === 'string' || Array.isArray(value)) return value.length;
  return undefined;
};

const TYPE_VALIDATORS: Record<string, (value: any) => boolean> = {
  string: (value) => typeof value === 'string',
  number: (value) => isNumeric(value),
  email: (value) => EMAIL_RE.test(String(value)),
  url: (value) => URL_RE.test(String(value)),
  phone: (value) => PHONE_RE.test(String(value)),
  array: (value) => Array.isArray(value)
};

/** 依次执行规则，返回第一条错误信息，全部通过时返回 null */
async function checkRules(value: any, rules: FormRule[], context: RuleContext): Promise<string | null> {
  const label = context.label || context.prop || '';

  for (const rule of rules) {
    const message = await checkRule(rule, value, label, context);
    if (message) return message;
  }

  return null;
}

async function checkRule(
  rule: FormRule,
  value: any,
  label: string,
  context: RuleContext
): Promise<string | null> {
  if (rule.required && isEmptyValue(value)) {
    return rule.message || `${label || '该项'}不能为空`;
  }

  if (isEmptyValue(value)) return null;

  if (rule.whitespace && typeof value === 'string' && value.trim() === '') {
    return rule.message || `${label}不能只包含空格`;
  }

  if (rule.type) {
    const validator = TYPE_VALIDATORS[rule.type];
    if (validator && !validator(value)) {
      return rule.message || `${label}格式不正确`;
    }
  }

  const length = lengthOf(value);
  const size = isNumeric(value) ? Number(value) : undefined;
  // type 为 number 时按数值比较，否则按长度比较
  const compareByNumber = rule.type === 'number' || typeof value === 'number';

  if (rule.len !== undefined && length !== undefined && !compareByNumber && length !== rule.len) {
    return rule.message || `${label}长度必须为 ${rule.len}`;
  }

  if (rule.min !== undefined) {
    if (compareByNumber && size !== undefined && size < rule.min) {
      return rule.message || `${label}不能小于 ${rule.min}`;
    }
    if (!compareByNumber && length !== undefined && length < rule.min) {
      return rule.message || `${label}长度不能少于 ${rule.min}`;
    }
  }

  if (rule.max !== undefined) {
    if (compareByNumber && size !== undefined && size > rule.max) {
      return rule.message || `${label}不能大于 ${rule.max}`;
    }
    if (!compareByNumber && length !== undefined && length > rule.max) {
      return rule.message || `${label}长度不能超过 ${rule.max}`;
    }
  }

  if (rule.pattern) {
    let pattern: RegExp | null = null;
    try {
      pattern = rule.pattern instanceof RegExp ? rule.pattern : new RegExp(rule.pattern);
    } catch {
      pattern = null;
    }
    if (pattern && !pattern.test(String(value))) {
      return rule.message || `${label}格式不正确`;
    }
  }

  if (rule.validator) {
    try {
      const result = await rule.validator(value, context.model);
      if (typeof result === 'string') return result || null;
      if (result === false) return rule.message || `${label}校验未通过`;
    } catch (error) {
      const reason = error instanceof Error ? error.message : '';
      return reason || rule.message || `${label}校验未通过`;
    }
  }

  return null;
}

const toCssSize = (value: string | number): string =>
  typeof value === 'number' ? `${value}px` : value;

export class EwFormItem extends BaseComponent {
  private itemProps: FormItemProps = {};
  private objectRules: FormRuleInput | undefined;
  private error = '';
  private initialValue: any;
  private initialCaptured = false;
  private listenersBound = false;
  private itemElement: HTMLElement | null = null;
  private labelElement: HTMLElement | null = null;
  private labelTextElement: HTMLElement | null = null;
  private requiredElement: HTMLElement | null = null;
  private contentElement: HTMLElement | null = null;
  private controlElement: HTMLElement | null = null;
  private errorElement: HTMLElement | null = null;

  protected initProps(): void {
    super.initProps();

    this.itemProps = {
      prop: this.getAttribute('prop') || '',
      label: this.getAttribute('label') || '',
      required: this.hasAttribute('required') && this.getAttribute('required') !== 'false',
      rules: this.parseRulesAttr(),
      showMessage: this.getAttribute('show-message') !== 'false',
      labelWidth: this.getAttribute('label-width') || '',
      error: this.getAttribute('error') || '',
      for: this.getAttribute('for') || ''
    };
  }

  protected render(): void {
    this.ensureStructure();
    this.updateLayout();
    this.captureInitialValue();
  }

  private parseRulesAttr(): FormRuleInput | undefined {
    const value = this.getAttribute('rules');
    if (!value) return undefined;

    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === 'object' ? (parsed as FormRuleInput) : undefined;
    } catch {
      return undefined;
    }
  }

  private ensureStructure(): void {
    if (this.itemElement) return;

    this.shadow.innerHTML = '';
    this.injectStyles(formItemStyles);

    this.itemElement = this.createElement('div', { class: 'ew-form-item' });

    this.labelElement = this.createElement('label', { class: 'ew-form-item__label' });
    this.requiredElement = this.createElement('span', {
      class: 'ew-form-item__required',
      'aria-hidden': 'true'
    });
    this.requiredElement.textContent = '*';
    this.labelTextElement = this.createElement('span', { class: 'ew-form-item__label-text' });
    this.labelElement.appendChild(this.requiredElement);
    this.labelElement.appendChild(this.labelTextElement);
    this.labelElement.addEventListener('click', this.handleLabelClick);

    this.contentElement = this.createElement('div', { class: 'ew-form-item__content' });

    // 控件单独包一层：与标签保持同一行高并垂直居中，
    // 避免开关、勾选框等矮控件贴着顶部与标签错位
    this.controlElement = this.createElement('div', { class: 'ew-form-item__control' });
    this.controlElement.appendChild(this.createElement('slot'));
    this.contentElement.appendChild(this.controlElement);

    this.errorElement = this.createElement('div', {
      class: 'ew-form-item__error',
      role: 'alert'
    });
    this.errorElement.style.display = 'none';
    this.contentElement.appendChild(this.errorElement);

    this.itemElement.appendChild(this.labelElement);
    this.itemElement.appendChild(this.contentElement);
    this.shadow.appendChild(this.itemElement);
  }

  private updateLayout(): void {
    if (!this.itemElement || !this.labelElement || !this.labelTextElement || !this.errorElement) {
      return;
    }

    const options = this.getFormOptions();
    const labelPosition: FormLabelPosition = options.labelPosition;
    const labelWidth = this.itemProps.labelWidth || options.labelWidth || '';
    const label = this.itemProps.label || '';
    const message = this.getError();
    const showMessage = this.isShowMessage();

    this.itemElement.className = `ew-form-item ew-form-item--${labelPosition}`;

    this.classList.toggle('ew-form-item--inline', options.inline);
    this.classList.toggle('ew-form-item--left', labelPosition === 'left');
    this.classList.toggle('ew-form-item--right', labelPosition === 'right');
    this.classList.toggle('ew-form-item--top', labelPosition === 'top');
    this.classList.toggle('ew-form-item--required', this.isRequired());
    this.classList.toggle('ew-form-item--error', Boolean(message));

    this.labelTextElement.textContent = label;
    this.labelElement.classList.toggle('ew-form-item__label--hidden', !label);

    if (this.itemProps.for) {
      this.labelElement.setAttribute('for', String(this.itemProps.for));
    } else {
      this.labelElement.removeAttribute('for');
    }

    this.labelElement.style.width =
      label && labelPosition !== 'top' && labelWidth ? toCssSize(labelWidth) : '';

    this.errorElement.textContent = message;
    this.errorElement.style.display = showMessage && message ? 'block' : 'none';
  }

  private captureInitialValue(): void {
    if (this.initialCaptured) return;

    const prop = this.getProp();
    const form = this.getForm();
    const hasModelValue = Boolean(prop && form && form.hasFieldValue(prop));

    // 既没有模型值也还没有控件时先不记录，等控件挂载后再取初始值
    if (!hasModelValue && this.getControlElements().length === 0) return;

    this.initialCaptured = true;
    this.initialValue = this.readValue();
  }

  private getForm(): EwForm | null {
    return this.closest('ew-form') as EwForm | null;
  }

  private getFormOptions(): {
    labelPosition: FormLabelPosition;
    labelWidth: string | number;
    inline: boolean;
    showMessage: boolean;
  } {
    const form = this.getForm();
    if (form && typeof form.getFormOptions === 'function') {
      const options = form.getFormOptions();
      return {
        labelPosition: options.labelPosition,
        labelWidth: options.labelWidth,
        inline: options.inline,
        showMessage: options.showMessage
      };
    }

    return { labelPosition: 'right', labelWidth: '', inline: false, showMessage: true };
  }

  private getControlElements(): HTMLElement[] {
    return Array.from(this.querySelectorAll(CONTROL_SELECTOR)) as HTMLElement[];
  }

  private readControlValue(): any {
    const control = this.getControlElements()[0] as any;
    if (!control) return undefined;

    if (CHECKED_TAGS.has(control.tagName) && typeof control.getChecked === 'function') {
      return control.getChecked();
    }
    if (typeof control.getValue === 'function') {
      return control.getValue();
    }
    if (NATIVE_VALUE_TAGS.has(control.tagName)) {
      return control.value;
    }

    return control.getAttribute('model-value') ?? control.getAttribute('value') ?? undefined;
  }

  private readValue(): any {
    const prop = this.getProp();
    const form = this.getForm();

    if (prop && form && form.hasFieldValue(prop)) {
      return form.getFieldValue(prop);
    }

    return this.readControlValue();
  }

  private collectRules(trigger?: FormRuleTrigger): FormRule[] {
    const prop = this.getProp();
    const form = this.getForm();
    const formRules = prop && form ? form.getRulesFor(prop) : [];
    const ownRules = normalizeRules(this.objectRules ?? this.itemProps.rules);
    const rules = [...formRules, ...ownRules];

    // required 属性对应的必填规则，已有必填规则时以规则中的提示文案为准
    if (this.itemProps.required && !rules.some((rule) => rule.required)) {
      rules.unshift({ required: true });
    }

    if (!trigger) return rules;

    return rules.filter((rule) => !rule.trigger || rule.trigger === trigger);
  }

  private isRequired(): boolean {
    if (this.itemProps.required) return true;
    return this.collectRules().some((rule) => Boolean(rule.required));
  }

  private isShowMessage(): boolean {
    return this.itemProps.showMessage !== false && this.getFormOptions().showMessage;
  }

  private focusControl(): void {
    const id = this.itemProps.for;
    const controls = this.getControlElements();

    const target = id
      ? (Array.from(this.querySelectorAll('[id]')) as HTMLElement[]).find(
          (element) => element.id === id
        )
      : undefined;

    const control = (target || controls[0]) as any;
    if (control && typeof control.focus === 'function') control.focus();
  }

  private handleLabelClick = (event: Event): void => {
    event.preventDefault();
    this.focusControl();
  };

  private syncModel(event: Event): void {
    const prop = this.getProp();
    if (!prop) return;

    const form = this.getForm();
    if (!form) return;

    const detail = event instanceof CustomEvent ? event.detail : undefined;
    form.setFieldValue(prop, detail !== undefined ? detail : this.readControlValue());
  }

  private handleControlInput = (event: Event): void => {
    this.syncModel(event);
  };

  private handleControlChange = (event: Event): void => {
    this.syncModel(event);
    void this.validate('change');
  };

  private handleControlBlur = (): void => {
    void this.validate('blur');
  };

  private bindControlEvents(): void {
    if (this.listenersBound) return;
    this.listenersBound = true;

    this.addEventListener('input', this.handleControlInput);
    this.addEventListener('change', this.handleControlChange);
    this.addEventListener('focusout', this.handleControlBlur);
    // ew-input 等组件在 Shadow DOM 内派发自定义 blur 事件
    this.addEventListener('blur', this.handleControlBlur);
  }

  // ========== 公共方法 ==========

  public getProp(): string {
    return this.itemProps.prop || '';
  }

  public getValue(): any {
    this.captureInitialValue();
    return this.readValue();
  }

  public setValue(value: any): void {
    const prop = this.getProp();
    const form = this.getForm();
    if (prop && form) form.setFieldValue(prop, value);

    const control = this.getControlElements()[0] as any;
    if (!control) return;

    if (CHECKED_TAGS.has(control.tagName) && typeof control.setChecked === 'function') {
      control.setChecked(Boolean(value));
      return;
    }
    if (typeof control.setValue === 'function') {
      control.setValue(value);
      return;
    }
    if (NATIVE_VALUE_TAGS.has(control.tagName)) {
      control.value = value === undefined || value === null ? '' : String(value);
      return;
    }
    if (value === undefined || value === null) {
      control.removeAttribute('value');
    } else {
      control.setAttribute('value', String(value));
    }
  }

  public getError(): string {
    return this.error || this.itemProps.error || '';
  }

  public setError(message: string): void {
    const next = message || '';
    if (this.error === next) return;

    this.error = next;
    this.updateLayout();
  }

  /** 校验当前表单项，trigger 用于筛选规则 */
  public async validate(trigger?: FormRuleTrigger): Promise<boolean> {
    this.captureInitialValue();

    const rules = this.collectRules(trigger);
    const message = await checkRules(this.readValue(), rules, {
      label: this.itemProps.label || '',
      prop: this.getProp(),
      model: this.getForm()?.getModel() || {}
    });

    this.setError(message || '');
    this.dispatchCustomEvent(
      'validate',
      { prop: this.getProp(), valid: !message, message: message || '' },
      { bubbles: false }
    );

    return !message;
  }

  public resetField(): void {
    this.captureInitialValue();
    this.setValue(this.initialValue);
    this.clearValidate();
  }

  public clearValidate(): void {
    this.error = '';
    if (this.hasAttribute('error')) this.removeAttribute('error');
    this.updateLayout();
  }

  /** 表单项自身的 rules 属性，用于设置包含 validator 函数的规则 */
  public set rules(rules: FormRuleInput | undefined) {
    this.objectRules = rules;
    this.updateLayout();
  }

  public get rules(): FormRuleInput | undefined {
    return this.objectRules ?? this.itemProps.rules;
  }

  /** 表单配置变化时同步布局 */
  public syncFromForm(): void {
    this.updateLayout();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.bindControlEvents();
  }

  static get observedAttributes(): string[] {
    return [
      'prop',
      'label',
      'required',
      'rules',
      'show-message',
      'label-width',
      'error',
      'for'
    ];
  }
}

// 注册组件
if (!customElements.get('ew-form-item')) {
  customElements.define('ew-form-item', EwFormItem);
}

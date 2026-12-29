import { BaseComponent } from '../../utils/base-component';
import { PlusIcon, MinusIcon, ClearIcon } from '@water-ui/icons';
import { InputNumberProps } from '../../types';
import { inputNumberStyles } from './style';

export class EwInputNumber extends BaseComponent {
  private inputNumberProps: InputNumberProps = {};
  private inputElement: HTMLInputElement | null = null;
  private currentValue: number | null = null;
  private clearButton: HTMLElement | null = null;
  private increaseButton: HTMLElement | null = null;
  private decreaseButton: HTMLElement | null = null;
  private debounceTimer: number | null = null;
  private lastCommittedValue: number | null = null;

  protected initProps(): void {
    super.initProps();
    this.inputNumberProps = {
      modelValue: this.getAttribute('model-value') ? parseFloat(this.getAttribute('model-value')!) : undefined,
      min: this.getAttribute('min') ? parseFloat(this.getAttribute('min')!) : -Infinity,
      max: this.getAttribute('max') ? parseFloat(this.getAttribute('max')!) : Infinity,
      step: this.getAttribute('step') ? parseFloat(this.getAttribute('step')!) : 1,
      stepStrictly: this.hasAttribute('step-strictly'),
      precision: this.getAttribute('precision') ? parseInt(this.getAttribute('precision')!) : undefined,
      size: (this.getAttribute('size') as InputNumberProps['size']) || 'medium',
      disabled: this.hasAttribute('disabled'),
      controls: this.getAttribute('controls') !== 'false',
      controlsPosition: (this.getAttribute('controls-position') as InputNumberProps['controlsPosition']) || 'right',
      name: this.getAttribute('name') || '',
      label: this.getAttribute('label') || '',
      placeholder: this.getAttribute('placeholder') || '',
      readonly: this.hasAttribute('readonly'),
      clearable: this.hasAttribute('clearable'),
      autofocus: this.hasAttribute('autofocus'),
      form: this.getAttribute('form') || '',
      required: this.hasAttribute('required'),
      validateEvent: this.getAttribute('validate-event') !== 'false',
      debounce: this.getAttribute('debounce') ? parseInt(this.getAttribute('debounce')!) : 300
    };

    // 初始化当前值
    this.currentValue = this.inputNumberProps.modelValue ?? null;
    if (this.currentValue !== null) {
      this.currentValue = this.validateValue(this.currentValue);
    }
  }

  protected render(): void {
    // 重新初始化属性以确保获取最新值
    this.initProps();
    
    const {
      min, max, step, disabled,
      controlsPosition, placeholder, readonly, clearable,
      name, label, form, required, autofocus
    } = this.inputNumberProps;

    // 创建输入框容器
    const inputContainer = this.createElement('div', { class: this.getInputClasses() });

    // 创建输入框包装器
    const inputWrapper = this.createElement('div', { class: 'ew-input-number__wrapper' });

    // 创建输入框
    const inputAttrs: Record<string, string> = {
      type: 'number',
      placeholder: placeholder || '',
      value: this.formatValue(this.currentValue),
      class: 'ew-input-number__inner'
    };

    if (min !== undefined) inputAttrs.min = min.toString();
    if (max !== undefined) inputAttrs.max = max.toString();
    if (step !== undefined) inputAttrs.step = step.toString();
    if (disabled) inputAttrs.disabled = '';
    if (readonly) inputAttrs.readonly = '';
    if (name) inputAttrs.name = name;
    if (form) inputAttrs.form = form;
    if (required) inputAttrs.required = '';
    if (label) inputAttrs['aria-label'] = label;
    if (autofocus) inputAttrs.autofocus = '';

    const input = this.createElement('input', inputAttrs);

    // 保存输入框引用
    this.inputElement = input as HTMLInputElement;

    // 添加事件监听器
    input.addEventListener('input', this.handleInput.bind(this));
    input.addEventListener('focus', this.handleFocus.bind(this));
    input.addEventListener('blur', this.handleBlur.bind(this));
    input.addEventListener('keydown', this.handleKeydown.bind(this));

    inputWrapper.appendChild(input);

    // 添加清除按钮
    if (clearable && !disabled && !readonly) {
      this.clearButton = this.createElement('span', { 
        class: 'ew-input-number__clear',
        style: this.currentValue !== null ? 'display: flex' : 'display: none'
      });
      this.clearButton.innerHTML = ClearIcon({ size: '16px' });
      this.clearButton.addEventListener('click', (e) => this.handleClear(e));
      inputWrapper.appendChild(this.clearButton);
    }

    // 添加控制按钮
    if (this.inputNumberProps.controls) {
      const createControls = (classes: string) => {
        const container = this.createElement('div', { class: classes });

        // 减少按钮
        this.decreaseButton = this.createElement('span', { class: 'ew-input-number__decrease' });
        this.decreaseButton.innerHTML = MinusIcon({ size: '14px' });
        this.decreaseButton.addEventListener('click', (e) => this.handleDecrease(e));
        container.appendChild(this.decreaseButton);

        // 增加按钮
        this.increaseButton = this.createElement('span', { class: 'ew-input-number__increase' });
        this.increaseButton.innerHTML = PlusIcon({ size: '14px' });
        this.increaseButton.addEventListener('click', (e) => this.handleIncrease(e));
        container.appendChild(this.increaseButton);

        return container;
      };

      if (controlsPosition === 'both') {
        // 左侧减少、右侧增加的对称布局
        const decreaseOnly = this.createElement('div', {
          class: 'ew-input-number__controls ew-input-number__controls--left'
        });
        const leftDecrease = this.createElement('span', { class: 'ew-input-number__decrease' });
        leftDecrease.innerHTML = MinusIcon({ size: '14px' });
        leftDecrease.addEventListener('click', (e) => this.handleDecrease(e));
        decreaseOnly.appendChild(leftDecrease);

        const rightControls = this.createElement('div', {
          class: 'ew-input-number__controls ew-input-number__controls--right'
        });
        const rightIncrease = this.createElement('span', { class: 'ew-input-number__increase' });
        rightIncrease.innerHTML = PlusIcon({ size: '14px' });
        rightIncrease.addEventListener('click', (e) => this.handleIncrease(e));
        rightControls.appendChild(rightIncrease);

        inputWrapper.insertBefore(decreaseOnly, input);
        inputWrapper.appendChild(rightControls);

        this.decreaseButton = leftDecrease;
        this.increaseButton = rightIncrease;
      } else {
        // 默认右侧堆叠控制按钮
        inputWrapper.appendChild(createControls('ew-input-number__controls'));
      }
    }

    inputContainer.appendChild(inputWrapper);

    // 添加插槽内容
    const slot = this.createElement('slot');
    inputContainer.appendChild(slot);

    // 清空并重新渲染
    this.shadow.innerHTML = '';
    
    // 注入样式
    this.injectStyles(inputNumberStyles);
    
    // 添加容器元素
    this.shadow.appendChild(inputContainer);

    // 更新按钮状态
    this.updateControlsState();

    // 自动聚焦
    if (autofocus) {
      this.inputElement?.focus();
    }
  }

  private getInputClasses(): string {
    const { size, disabled, readonly } = this.inputNumberProps;
    
    const classes = ['ew-input-number'];
    
    if (size && size !== 'medium') {
      classes.push(`ew-input-number--${size}`);
    }
    if (disabled) classes.push('ew-input-number--disabled');
    if (readonly) classes.push('ew-input-number--readonly');

    return classes.join(' ');
  }

  private formatValue(value: number | null): string {
    if (value === null || value === undefined) return '';
    
    const { precision } = this.inputNumberProps;
    if (precision !== undefined) {
      return value.toFixed(precision);
    }
    return value.toString();
  }

  private parseValue(value: string): number | null {
    if (!value || value.trim() === '') return null;
    
    const num = parseFloat(value);
    if (isNaN(num)) return null;
    
    const { precision } = this.inputNumberProps;
    if (precision !== undefined) {
      return parseFloat(num.toFixed(precision));
    }
    return num;
  }

  private validateValue(value: number): number {
    const { min, max, step, stepStrictly } = this.inputNumberProps;
    
    // 范围验证
    if (min !== -Infinity && min !== undefined && value < min) value = min;
    if (max !== Infinity && max !== undefined && value > max) value = max;
    
    // 步长验证
    if (stepStrictly && step !== undefined && step > 0) {
      // 如果没有设置最小值，使用0作为基准
      const baseValue = (min !== -Infinity && min !== undefined) ? min : 0;
      const steps = Math.round((value - baseValue) / step);
      value = baseValue + steps * step;
      
      // 确保值在有效范围内
      if (min !== -Infinity && min !== undefined && value < min) value = min;
      if (max !== Infinity && max !== undefined && value > max) value = max;
    }
    
    return value;
  }

  private handleInput(event: Event): void {
    // 阻止原生 input 事件穿透 Shadow DOM，只由组件派发带 detail 的自定义事件
    event.stopPropagation();
    const target = event.target as HTMLInputElement;
    const newValue = this.parseValue(target.value);
    
    if (newValue !== this.currentValue) {
      this.currentValue = newValue;
      this.updateControlsState();
      this.updateClearButton();
      
      // 防抖处理：输入阶段只触发 input，change 在失焦或按钮操作时触发
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }
      
      this.debounceTimer = window.setTimeout(() => {
        this.dispatchCustomEvent('input', newValue);
      }, this.inputNumberProps.debounce ?? 300);
    }
  }

  private handleFocus(event: Event): void {
    event.stopPropagation();
    this.dispatchCustomEvent('focus', event);
  }

  private handleBlur(event: Event): void {
    event.stopPropagation();
    // 失焦时验证并格式化值
    if (this.currentValue !== null) {
      const validatedValue = this.validateValue(this.currentValue);
      if (validatedValue !== this.currentValue) {
        this.currentValue = validatedValue;
        if (this.inputElement) {
          this.inputElement.value = this.formatValue(validatedValue);
        }
      }
    }

    // 输入过程中未提交的值，在失焦时提交 change
    if (this.currentValue !== this.lastCommittedValue) {
      this.lastCommittedValue = this.currentValue;
      this.dispatchCustomEvent('change', this.currentValue);
    }

    this.dispatchCustomEvent('blur', event);
  }

  private handleKeydown(event: KeyboardEvent): void {
    event.stopPropagation();
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.handleIncrease();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.handleDecrease();
    }
    
    this.dispatchCustomEvent('keydown', event);
  }

  private handleIncrease(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    
    if (this.inputNumberProps.disabled || this.inputNumberProps.readonly) return;
    
    const { step = 1 } = this.inputNumberProps;
    const currentVal = this.currentValue ?? 0;
    const newValue = this.validateValue(currentVal + step);
    
    if (newValue !== this.currentValue) {
      this.currentValue = newValue;
      if (this.inputElement) {
        this.inputElement.value = this.formatValue(newValue);
      }
      this.updateControlsState();
      this.updateClearButton();
      this.lastCommittedValue = newValue;
      this.dispatchCustomEvent('input', newValue);
      this.dispatchCustomEvent('change', newValue);
    }
  }

  private handleDecrease(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    
    if (this.inputNumberProps.disabled || this.inputNumberProps.readonly) return;
    
    const { step = 1 } = this.inputNumberProps;
    const currentVal = this.currentValue ?? 0;
    const newValue = this.validateValue(currentVal - step);
    
    if (newValue !== this.currentValue) {
      this.currentValue = newValue;
      if (this.inputElement) {
        this.inputElement.value = this.formatValue(newValue);
      }
      this.updateControlsState();
      this.updateClearButton();
      this.lastCommittedValue = newValue;
      this.dispatchCustomEvent('input', newValue);
      this.dispatchCustomEvent('change', newValue);
    }
  }

  private handleClear(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    
    if (this.inputElement) {
      this.inputElement.value = '';
      this.currentValue = null;
      this.updateControlsState();
      this.updateClearButton();
      this.lastCommittedValue = null;
      this.dispatchCustomEvent('input', null);
      this.dispatchCustomEvent('change', null);
      this.inputElement.focus();
    }
  }

  private updateControlsState(): void {
    const { min, max, disabled, readonly } = this.inputNumberProps;
    
    if (this.decreaseButton) {
      const canDecrease = !disabled && !readonly && (this.currentValue === null || this.currentValue > (min ?? -Infinity));
      this.decreaseButton.classList.toggle('ew-input-number__decrease--disabled', !canDecrease);
    }
    
    if (this.increaseButton) {
      const canIncrease = !disabled && !readonly && (this.currentValue === null || this.currentValue < (max ?? Infinity));
      this.increaseButton.classList.toggle('ew-input-number__increase--disabled', !canIncrease);
    }
  }

  private updateClearButton(): void {
    if (this.clearButton) {
      this.clearButton.style.display = this.currentValue !== null ? 'flex' : 'none';
    }
  }

  // 公共方法
  public setValue(value: number | null): void {
    if (value !== null) {
      // 先应用精度，再验证
      const { precision } = this.inputNumberProps;
      if (precision !== undefined) {
        value = parseFloat(value.toFixed(precision));
      }
      this.currentValue = this.validateValue(value);
    } else {
      this.currentValue = null;
    }
    
    if (this.inputElement) {
      this.inputElement.value = this.formatValue(this.currentValue);
    }
    this.updateControlsState();
    this.updateClearButton();

    // 触发事件
    this.lastCommittedValue = this.currentValue;
    this.dispatchCustomEvent('input', this.currentValue);
    this.dispatchCustomEvent('change', this.currentValue);
  }

  public getValue(): number | null {
    return this.currentValue;
  }

  public focus(): void {
    if (this.inputElement) {
      this.inputElement.focus();
    }
  }

  public blur(): void {
    if (!this.inputElement) return;

    const wasFocused = this.shadowRoot?.activeElement === this.inputElement;
    this.inputElement.blur();

    // 未处于聚焦状态时不会触发原生 blur，这里补发一次事件
    if (!wasFocused) {
      this.dispatchCustomEvent('blur', new Event('blur'));
    }
  }

  public select(): void {
    if (this.inputElement) {
      this.inputElement.select();
    }
  }

  static get observedAttributes(): string[] {
    return [
      'model-value',
      'min',
      'max',
      'step',
      'step-strictly',
      'precision',
      'size',
      'disabled',
      'controls',
      'controls-position',
      'name',
      'label',
      'placeholder',
      'readonly',
      'clearable',
      'autofocus',
      'form',
      'required',
      'validate-event',
      'debounce'
    ];
  }
}

// 注册组件
customElements.define('ew-input-number', EwInputNumber); 
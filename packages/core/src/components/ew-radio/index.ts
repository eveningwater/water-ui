import { BaseComponent } from '../../utils/base-component';
import { RadioProps } from '../../types';
import { radioStyles } from './style';

export class EwRadio extends BaseComponent {
  private radioProps: RadioProps = {};
  private inputElement: HTMLInputElement | null = null;
  private isChecked: boolean = false;

  protected initProps(): void {
    super.initProps();
    this.radioProps = {
      modelValue: this.getAttribute('model-value') || '',
      label: this.getAttribute('label') || '',
      value: this.getAttribute('value') || '',
      name: this.getAttribute('name') || '',
      border: this.hasAttribute('border'),
      button: this.hasAttribute('button'),
      checked: this.hasAttribute('checked'),
      defaultChecked: this.hasAttribute('default-checked'),
      id: this.getAttribute('id') || '',
      controls: this.getAttribute('controls') || '',
      disabled: this.hasAttribute('disabled'),
      size: (this.getAttribute('size') as 'small' | 'medium' | 'large') || 'medium'
    };

    // 初始化状态：checked / default-checked 或 model-value 与 value 匹配时选中
    this.isChecked =
      this.radioProps.checked ||
      this.radioProps.defaultChecked ||
      (this.radioProps.modelValue !== '' &&
        this.radioProps.modelValue?.toString() === this.radioProps.value?.toString()) ||
      false;
  }

  protected render(): void {
    // 创建radio容器
    const radioContainer = this.createElement('label', { class: this.getRadioClasses() });

    // 创建隐藏的input元素
    const input = this.createElement('input', {
      type: 'radio',
      class: 'ew-radio__input',
      ...(this.isChecked ? { checked: '' } : {}),
      ...(this.radioProps.disabled ? { disabled: '' } : {}),
      ...(this.radioProps.name ? { name: this.radioProps.name } : {}),
      ...(this.radioProps.value ? { value: this.radioProps.value.toString() } : {}),
      ...(this.radioProps.id ? { id: this.radioProps.id } : {}),
      ...(this.radioProps.controls ? { 'aria-controls': this.radioProps.controls } : {})
    });

    this.inputElement = input as HTMLInputElement;

    // 创建radio内部元素
    const radioInner = this.createElement('span', { class: 'ew-radio__inner' });

    // 创建标签
    const label = this.createElement('span', { class: 'ew-radio__label' });
    label.textContent = this.radioProps.label || '';

    // 添加事件监听器
    input.addEventListener('change', this.handleChange.bind(this));
    input.addEventListener('focus', this.handleFocus.bind(this));
    input.addEventListener('blur', this.handleBlur.bind(this));
    input.addEventListener('click', this.handleClick.bind(this));
    
    // 为禁用状态添加额外的事件阻止
    if (this.radioProps.disabled) {
      input.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
      });
    }

    // 组装组件
    radioContainer.appendChild(input);
    radioContainer.appendChild(radioInner);
    radioContainer.appendChild(label);

    // 清空并重新渲染
    this.shadow.innerHTML = '';
    
    // 注入样式
    this.injectStyles(radioStyles);
    
    // 添加radio容器
    this.shadow.appendChild(radioContainer);
  }

  private getRadioClasses(): string {
    const classes = ['ew-radio'];
    
    if (this.radioProps.disabled) {
      classes.push('ew-radio--disabled');
    }
    if (this.radioProps.size && this.radioProps.size !== 'medium') {
      classes.push(`ew-radio--${this.radioProps.size}`);
    }
    if (this.radioProps.button) {
      classes.push('ew-radio--button');
    }
    if (this.radioProps.border) {
      classes.push('ew-radio--border');
    }
    
    return classes.join(' ');
  }

  private handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    
    if (this.radioProps.disabled) {
      // 阻止事件传播和默认行为
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.isChecked = target.checked;
    
    // 更新modelValue
    this.radioProps.modelValue = this.radioProps.value;
    
    // 触发事件；在分组内时不冒泡，避免与分组的 change / input 重复
    const inGroup = Boolean(this.closest('ew-radio-group'));
    this.dispatchCustomEvent('change', this.radioProps.value, { bubbles: !inGroup });
    this.dispatchCustomEvent('input', this.radioProps.value, { bubbles: !inGroup });
    
    // 更新DOM属性
    this.setAttribute('model-value', this.radioProps.value?.toString() || '');
    
    // 通知父组件（radio-group）
    this.notifyParent();
  }

  private handleFocus(event: Event): void {
    this.dispatchCustomEvent('focus', event);
  }

  private handleBlur(event: Event): void {
    this.dispatchCustomEvent('blur', event);
  }

  private handleClick(event: Event): void {
    // 阻止事件冒泡
    event.stopPropagation();
    
    if (this.radioProps.disabled) {
      event.preventDefault();
      return;
    }
    
    this.dispatchCustomEvent('click', event);
  }

  private notifyParent(): void {
    // 查找父级radio-group
    const parent = this.closest('ew-radio-group');
    if (parent && (parent as any).handleRadioChange) {
      (parent as any).handleRadioChange(this);
    }
  }

  // 公共方法
  public setChecked(checked: boolean): void {
    this.isChecked = checked;

    if (this.inputElement) {
      this.inputElement.checked = checked;
    }

    if (checked) {
      this.setAttribute('model-value', this.radioProps.value?.toString() || '');
    } else {
      this.removeAttribute('model-value');
    }
  }

  public getChecked(): boolean {
    return this.isChecked;
  }

  public getValue(): string | number | boolean {
    return this.radioProps.value || '';
  }

  static get observedAttributes(): string[] {
    return [
      'model-value',
      'label',
      'value',
      'name',
      'border',
      'button',
      'checked',
      'default-checked',
      'id',
      'controls',
      'disabled',
      'size'
    ];
  }

  attributeChangedCallback(_name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue !== newValue) {
      this.initProps();
      this.render();
    }
  }
}

// 注册组件
customElements.define('ew-radio', EwRadio); 
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwCheckbox } from '../index';

describe('EwCheckbox', () => {
  let checkbox: EwCheckbox;

  beforeEach(() => {
    checkbox = document.createElement('ew-checkbox') as EwCheckbox;
    document.body.appendChild(checkbox);
  });

  afterEach(() => {
    if (checkbox && checkbox.parentNode) {
      checkbox.parentNode.removeChild(checkbox);
    }
  });

  it('应该正确渲染checkbox组件', async () => {
    // 等待组件初始化
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(checkbox.shadowRoot).toBeTruthy();
    const checkboxElement = checkbox.shadowRoot?.querySelector('label');
    expect(checkboxElement).toBeTruthy();
    expect(checkboxElement?.classList.contains('ew-checkbox')).toBe(true);
  });

  it('应该应用正确的标签', async () => {
    checkbox.setAttribute('label', '测试选项');
    
    // 等待属性变化处理
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const labelElement = checkbox.shadowRoot?.querySelector('.ew-checkbox__label');
    expect(labelElement?.textContent).toBe('测试选项');
  });

  it('应该在选中状态下正确渲染', async () => {
    checkbox.setAttribute('checked', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(inputElement?.checked).toBe(true);
  });

  it('应该在禁用状态下正确渲染', async () => {
    checkbox.setAttribute('disabled', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const checkboxElement = checkbox.shadowRoot?.querySelector('label');
    expect(checkboxElement?.classList.contains('ew-checkbox--disabled')).toBe(true);
    
    const inputElement = checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(inputElement?.disabled).toBe(true);
  });

  it('应该处理change事件', async () => {
    let changeEvent = false;
    checkbox.addEventListener('change', () => {
      changeEvent = true;
    });
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;
    inputElement.checked = true;
    inputElement.dispatchEvent(new Event('change'));
    
    expect(changeEvent).toBe(true);
  });

  it('应该在禁用状态下阻止change事件', async () => {
    checkbox.setAttribute('disabled', '');
    let changeEvent = false;
    checkbox.addEventListener('change', () => {
      changeEvent = true;
    });
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;
    inputElement.checked = true;
    inputElement.dispatchEvent(new Event('change'));
    
    expect(changeEvent).toBe(false);
  });

  it('应该应用正确的尺寸样式', async () => {
    checkbox.setAttribute('size', 'large');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const checkboxElement = checkbox.shadowRoot?.querySelector('label');
    expect(checkboxElement?.classList.contains('ew-checkbox--large')).toBe(true);
  });

  it('应该应用边框样式', async () => {
    checkbox.setAttribute('border', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const checkboxElement = checkbox.shadowRoot?.querySelector('label');
    expect(checkboxElement?.classList.contains('ew-checkbox--border')).toBe(true);
  });

  it('应该应用按钮样式', async () => {
    checkbox.setAttribute('button', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const checkboxElement = checkbox.shadowRoot?.querySelector('label');
    expect(checkboxElement?.classList.contains('ew-checkbox--button')).toBe(true);
  });

  it('应该处理indeterminate状态', async () => {
    checkbox.setAttribute('indeterminate', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(inputElement?.indeterminate).toBe(true);
  });

  it('应该正确设置和获取值', async () => {
    checkbox.setAttribute('value', 'test-value');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(checkbox.getValue()).toBe('test-value');
  });

  it('应该正确切换状态', async () => {
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const initialChecked = checkbox.getChecked();
    checkbox.toggle();
    
    expect(checkbox.getChecked()).toBe(!initialChecked);
  });

  describe('渲染结构', () => {
    const getInner = () =>
      checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;
    const getLabel = () =>
      checkbox.shadowRoot?.querySelector('label') as HTMLElement;

    it('应渲染隐藏输入框、图形与文本', async () => {
      checkbox.setAttribute('label', '选项');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner()?.type).toBe('checkbox');
      expect(checkbox.shadowRoot?.querySelector('.ew-checkbox__inner')).toBeTruthy();
      expect(checkbox.shadowRoot?.querySelector('.ew-checkbox__label')?.textContent).toBe('选项');
    });

    it('应透传 name / value / id / controls', async () => {
      checkbox.setAttribute('name', 'fruits');
      checkbox.setAttribute('value', 'apple');
      checkbox.setAttribute('id', 'apple-box');
      checkbox.setAttribute('controls', 'panel-1');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().getAttribute('name')).toBe('fruits');
      expect(getInner().getAttribute('value')).toBe('apple');
      expect(getInner().getAttribute('id')).toBe('apple-box');
      expect(getInner().getAttribute('aria-controls')).toBe('panel-1');
    });

    it('size=small / large 应添加对应样式类', async () => {
      checkbox.setAttribute('size', 'small');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().classList.contains('ew-checkbox--small')).toBe(true);

      checkbox.setAttribute('size', 'large');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().classList.contains('ew-checkbox--large')).toBe(true);
      expect(getLabel().classList.contains('ew-checkbox--small')).toBe(false);
    });

    it('size=medium 不应添加尺寸类', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().className).toBe('ew-checkbox');
    });
  });

  describe('选中状态', () => {
    const getInner = () =>
      checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('model-value="true" 应初始选中', async () => {
      checkbox.setAttribute('model-value', 'true');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().checked).toBe(true);
      expect(checkbox.getChecked()).toBe(true);
    });

    it('model-value 变化应同步选中状态', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      checkbox.setAttribute('model-value', 'true');
      expect(getInner().checked).toBe(true);

      checkbox.setAttribute('model-value', 'false');
      expect(getInner().checked).toBe(false);
    });

    it('default-checked 应作为初始选中状态', async () => {
      const defaultChecked = document.createElement('ew-checkbox') as EwCheckbox;
      defaultChecked.setAttribute('default-checked', '');
      document.body.appendChild(defaultChecked);

      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(defaultChecked.getChecked()).toBe(true);
      document.body.removeChild(defaultChecked);
    });

    it('change 后应回写 model-value 属性', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const inner = getInner();
      inner.checked = true;
      inner.dispatchEvent(new Event('change'));

      expect(checkbox.getAttribute('model-value')).toBe('true');
    });
  });

  describe('事件', () => {
    const getInner = () =>
      checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('change 与 input 应携带选中状态', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onChange = vi.fn();
      const onInput = vi.fn();
      checkbox.addEventListener('change', onChange);
      checkbox.addEventListener('input', onInput);

      const inner = getInner();
      inner.checked = true;
      inner.dispatchEvent(new Event('change'));

      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toBe(true);
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toBe(true);
    });

    it('click 应透传原始事件', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onClick = vi.fn();
      checkbox.addEventListener('click', onClick);
      const event = new MouseEvent('click', { bubbles: true });
      getInner().dispatchEvent(event);

      expect(onClick).toHaveBeenCalledTimes(1);
      expect((onClick.mock.calls[0][0] as CustomEvent).detail).toBe(event);
    });

    it('禁用时不应触发 click', async () => {
      checkbox.setAttribute('disabled', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onClick = vi.fn();
      checkbox.addEventListener('click', onClick);
      getInner().dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(onClick).not.toHaveBeenCalled();
    });

    it('应转发 focus 与 blur', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onFocus = vi.fn();
      const onBlur = vi.fn();
      checkbox.addEventListener('focus', onFocus);
      checkbox.addEventListener('blur', onBlur);

      getInner().dispatchEvent(new FocusEvent('focus'));
      getInner().dispatchEvent(new FocusEvent('blur'));

      expect(onFocus).toHaveBeenCalledTimes(1);
      expect(onBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe('半选与方法', () => {
    const getInner = () =>
      checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('setIndeterminate 应同步原生 indeterminate', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      checkbox.setIndeterminate(true);
      expect(getInner().indeterminate).toBe(true);

      checkbox.setIndeterminate(false);
      expect(getInner().indeterminate).toBe(false);
    });

    it('setChecked 应同步状态并清除半选', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      checkbox.setIndeterminate(true);

      checkbox.setChecked(true);
      expect(getInner().checked).toBe(true);
      expect(getInner().indeterminate).toBe(false);
      expect(checkbox.getAttribute('model-value')).toBe('true');
    });

    it('toggle 应触发 change 事件', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onChange = vi.fn();
      checkbox.addEventListener('change', onChange);

      checkbox.toggle();
      expect(checkbox.getChecked()).toBe(true);
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('getValue 未设置 value 时返回布尔值', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(checkbox.getValue()).toBe(false);

      checkbox.setChecked(true);
      expect(checkbox.getValue()).toBe(true);
    });

    it('getValue 应优先返回 value 属性', async () => {
      checkbox.setAttribute('value', 'apple');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(checkbox.getValue()).toBe('apple');
    });

    it('未设置 value 时 getValue 应支持 true-label / false-label', async () => {
      checkbox.setAttribute('true-label', 'yes');
      checkbox.setAttribute('false-label', 'no');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(checkbox.getValue()).toBe('no');
      checkbox.setChecked(true);
      expect(checkbox.getValue()).toBe('yes');
    });
  });

  describe('属性声明', () => {
    it('应声明完整的 observedAttributes', () => {
      expect(EwCheckbox.observedAttributes).toEqual([
        'model-value',
        'label',
        'value',
        'name',
        'indeterminate',
        'border',
        'button',
        'checked',
        'default-checked',
        'true-label',
        'false-label',
        'id',
        'controls',
        'disabled',
        'size'
      ]);
    });
  });
}); 
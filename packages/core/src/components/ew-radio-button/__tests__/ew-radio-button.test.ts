import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwRadioButton } from '../index';

describe('EwRadioButton', () => {
  let radioButton: EwRadioButton;

  beforeEach(() => {
    radioButton = document.createElement('ew-radio-button') as EwRadioButton;
    document.body.appendChild(radioButton);
  });

  afterEach(() => {
    if (radioButton && radioButton.parentNode) {
      radioButton.parentNode.removeChild(radioButton);
    }
  });

  it('应该正确渲染radio-button组件', async () => {
    // 等待组件初始化
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(radioButton.shadowRoot).toBeTruthy();
    const radioElement = radioButton.shadowRoot?.querySelector('label');
    expect(radioElement).toBeTruthy();
    expect(radioElement?.classList.contains('ew-radio-button')).toBe(true);
  });

  it('应该应用正确的标签', async () => {
    radioButton.setAttribute('label', '测试按钮');
    
    // 等待属性变化处理
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const labelElement = radioButton.shadowRoot?.querySelector('.ew-radio-button__inner');
    expect(labelElement?.textContent).toBe('测试按钮');
  });

  it('应该在选中状态下正确渲染', async () => {
    radioButton.setAttribute('checked', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = radioButton.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(inputElement?.checked).toBe(true);
  });

  it('应该在禁用状态下正确渲染', async () => {
    radioButton.setAttribute('disabled', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const radioElement = radioButton.shadowRoot?.querySelector('label');
    expect(radioElement?.classList.contains('ew-radio-button--disabled')).toBe(true);
    
    const inputElement = radioButton.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(inputElement?.disabled).toBe(true);
  });

  it('应该处理change事件', async () => {
    let changeEvent = false;
    radioButton.addEventListener('change', () => {
      changeEvent = true;
    });
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = radioButton.shadowRoot?.querySelector('input') as HTMLInputElement;
    inputElement.checked = true;
    inputElement.dispatchEvent(new Event('change'));
    
    expect(changeEvent).toBe(true);
  });

  it('应该在禁用状态下阻止change事件', async () => {
    radioButton.setAttribute('disabled', '');
    let changeEvent = false;
    radioButton.addEventListener('change', () => {
      changeEvent = true;
    });
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = radioButton.shadowRoot?.querySelector('input') as HTMLInputElement;
    inputElement.checked = true;
    inputElement.dispatchEvent(new Event('change'));
    
    expect(changeEvent).toBe(false);
  });

  it('应该应用正确的尺寸样式', async () => {
    radioButton.setAttribute('size', 'large');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const radioElement = radioButton.shadowRoot?.querySelector('label');
    expect(radioElement?.classList.contains('ew-radio-button--large')).toBe(true);
  });

  it('应该正确设置和获取值', async () => {
    radioButton.setAttribute('value', 'button-value');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(radioButton.getValue()).toBe('button-value');
  });

  describe('渲染结构与状态', () => {
    const getInner = () =>
      radioButton.shadowRoot?.querySelector('input') as HTMLInputElement;
    const getLabel = () =>
      radioButton.shadowRoot?.querySelector('label') as HTMLElement;

    it('应渲染按钮式单选框与文本', async () => {
      radioButton.setAttribute('label', '小');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().type).toBe('radio');
      expect(
        radioButton.shadowRoot?.querySelector('.ew-radio-button__inner')?.textContent
      ).toBe('小');
    });

    it('checked 应作为初始选中状态', async () => {
      radioButton.setAttribute('checked', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().checked).toBe(true);
      expect(radioButton.getChecked()).toBe(true);
    });

    it('size=small / large 应添加样式类', async () => {
      radioButton.setAttribute('size', 'small');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().classList.contains('ew-radio-button--small')).toBe(true);

      radioButton.setAttribute('size', 'large');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().classList.contains('ew-radio-button--large')).toBe(true);
    });

    it('border 应添加边框样式类', async () => {
      radioButton.setAttribute('border', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getLabel().classList.contains('ew-radio-button--border')).toBe(true);
    });

    it('应透传 name / value / id / controls', async () => {
      radioButton.setAttribute('name', 'size');
      radioButton.setAttribute('value', 'small');
      radioButton.setAttribute('id', 'btn-small');
      radioButton.setAttribute('controls', 'panel-3');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().getAttribute('name')).toBe('size');
      expect(getInner().getAttribute('value')).toBe('small');
      expect(getInner().getAttribute('id')).toBe('btn-small');
      expect(getInner().getAttribute('aria-controls')).toBe('panel-3');
    });
  });

  describe('事件与方法', () => {
    const getInner = () =>
      radioButton.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('change 与 input 应携带选中值', async () => {
      radioButton.setAttribute('value', 'medium');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onChange = vi.fn();
      const onInput = vi.fn();
      radioButton.addEventListener('change', onChange);
      radioButton.addEventListener('input', onInput);

      const inner = getInner();
      inner.checked = true;
      inner.dispatchEvent(new Event('change'));

      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toBe('medium');
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toBe('medium');
    });

    it('click 应透传原始事件，禁用时不触发', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onClick = vi.fn();
      radioButton.addEventListener('click', onClick);
      const event = new MouseEvent('click', { bubbles: true });
      getInner().dispatchEvent(event);
      expect(onClick).toHaveBeenCalledTimes(1);

      radioButton.setAttribute('disabled', '');
      await new Promise((resolve) => setTimeout(resolve, 10));
      const disabledClick = vi.fn();
      radioButton.addEventListener('click', disabledClick);
      getInner().dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(disabledClick).not.toHaveBeenCalled();
    });

    it('应转发 focus 与 blur', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onFocus = vi.fn();
      const onBlur = vi.fn();
      radioButton.addEventListener('focus', onFocus);
      radioButton.addEventListener('blur', onBlur);

      getInner().dispatchEvent(new FocusEvent('focus'));
      getInner().dispatchEvent(new FocusEvent('blur'));

      expect(onFocus).toHaveBeenCalledTimes(1);
      expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('setChecked 应同步选中状态与 model-value', async () => {
      radioButton.setAttribute('value', 'large');
      await new Promise((resolve) => setTimeout(resolve, 10));

      radioButton.setChecked(true);
      expect(getInner().checked).toBe(true);
      expect(radioButton.getChecked()).toBe(true);
      expect(radioButton.getAttribute('model-value')).toBe('large');
    });

    it('应声明完整的 observedAttributes', () => {
      expect(EwRadioButton.observedAttributes).toEqual([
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
      ]);
    });
  });
}); 
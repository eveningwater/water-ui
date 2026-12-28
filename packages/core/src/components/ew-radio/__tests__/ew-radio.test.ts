import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwRadio } from '../index';

describe('EwRadio', () => {
  let radio: EwRadio;

  beforeEach(() => {
    radio = document.createElement('ew-radio') as EwRadio;
    document.body.appendChild(radio);
  });

  afterEach(() => {
    if (radio && radio.parentNode) {
      radio.parentNode.removeChild(radio);
    }
  });

  it('应该正确渲染radio组件', async () => {
    // 等待组件初始化
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(radio.shadowRoot).toBeTruthy();
    const radioElement = radio.shadowRoot?.querySelector('label');
    expect(radioElement).toBeTruthy();
    expect(radioElement?.classList.contains('ew-radio')).toBe(true);
  });

  it('应该应用正确的标签', async () => {
    radio.setAttribute('label', '测试选项');
    
    // 等待属性变化处理
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const labelElement = radio.shadowRoot?.querySelector('.ew-radio__label');
    expect(labelElement?.textContent).toBe('测试选项');
  });

  it('应该在选中状态下正确渲染', async () => {
    radio.setAttribute('checked', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = radio.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(inputElement?.checked).toBe(true);
  });

  it('应该在禁用状态下正确渲染', async () => {
    radio.setAttribute('disabled', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const radioElement = radio.shadowRoot?.querySelector('label');
    expect(radioElement?.classList.contains('ew-radio--disabled')).toBe(true);
    
    const inputElement = radio.shadowRoot?.querySelector('input') as HTMLInputElement;
    expect(inputElement?.disabled).toBe(true);
  });

  it('应该处理change事件', async () => {
    let changeEvent = false;
    radio.addEventListener('change', () => {
      changeEvent = true;
    });
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = radio.shadowRoot?.querySelector('input') as HTMLInputElement;
    inputElement.checked = true;
    inputElement.dispatchEvent(new Event('change'));
    
    expect(changeEvent).toBe(true);
  });

  it('应该在禁用状态下阻止change事件', async () => {
    radio.setAttribute('disabled', '');
    let changeEvent = false;
    radio.addEventListener('change', () => {
      changeEvent = true;
    });
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const inputElement = radio.shadowRoot?.querySelector('input') as HTMLInputElement;
    inputElement.checked = true;
    inputElement.dispatchEvent(new Event('change'));
    
    expect(changeEvent).toBe(false);
  });

  it('应该应用正确的尺寸样式', async () => {
    radio.setAttribute('size', 'large');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const radioElement = radio.shadowRoot?.querySelector('label');
    expect(radioElement?.classList.contains('ew-radio--large')).toBe(true);
  });

  it('应该应用边框样式', async () => {
    radio.setAttribute('border', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const radioElement = radio.shadowRoot?.querySelector('label');
    expect(radioElement?.classList.contains('ew-radio--border')).toBe(true);
  });

  it('应该应用按钮样式', async () => {
    radio.setAttribute('button', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const radioElement = radio.shadowRoot?.querySelector('label');
    expect(radioElement?.classList.contains('ew-radio--button')).toBe(true);
  });

  describe('渲染结构', () => {
    const getInner = () =>
      radio.shadowRoot?.querySelector('input') as HTMLInputElement;
    const getLabel = () =>
      radio.shadowRoot?.querySelector('label') as HTMLElement;

    it('应渲染单选框输入、图形与文本', async () => {
      radio.setAttribute('label', '选项 A');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().type).toBe('radio');
      expect(radio.shadowRoot?.querySelector('.ew-radio__inner')).toBeTruthy();
      expect(radio.shadowRoot?.querySelector('.ew-radio__label')?.textContent).toBe('选项 A');
    });

    it('应透传 name / value / id / controls', async () => {
      radio.setAttribute('name', 'size');
      radio.setAttribute('value', 'large');
      radio.setAttribute('id', 'size-large');
      radio.setAttribute('controls', 'panel-2');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().getAttribute('name')).toBe('size');
      expect(getInner().getAttribute('value')).toBe('large');
      expect(getInner().getAttribute('id')).toBe('size-large');
      expect(getInner().getAttribute('aria-controls')).toBe('panel-2');
    });

    it('size=small / large 应添加样式类', async () => {
      radio.setAttribute('size', 'small');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().classList.contains('ew-radio--small')).toBe(true);

      radio.setAttribute('size', 'large');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().classList.contains('ew-radio--large')).toBe(true);
      expect(getLabel().classList.contains('ew-radio--small')).toBe(false);
    });

    it('size=medium 不应添加尺寸类', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(getLabel().className).toBe('ew-radio');
    });
  });

  describe('选中状态', () => {
    const getInner = () =>
      radio.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('checked 应作为初始选中状态', async () => {
      radio.setAttribute('checked', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().checked).toBe(true);
      expect(radio.getChecked()).toBe(true);
    });

    it('default-checked 应作为初始选中状态', async () => {
      const defaultChecked = document.createElement('ew-radio') as EwRadio;
      defaultChecked.setAttribute('default-checked', '');
      document.body.appendChild(defaultChecked);

      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(defaultChecked.getChecked()).toBe(true);
      document.body.removeChild(defaultChecked);
    });

    it('change 后应回写 model-value 属性', async () => {
      radio.setAttribute('value', '1');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const inner = getInner();
      inner.checked = true;
      inner.dispatchEvent(new Event('change'));

      expect(radio.getAttribute('model-value')).toBe('1');
    });
  });

  describe('事件', () => {
    const getInner = () =>
      radio.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('change 与 input 应携带选中值', async () => {
      radio.setAttribute('value', '2');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onChange = vi.fn();
      const onInput = vi.fn();
      radio.addEventListener('change', onChange);
      radio.addEventListener('input', onInput);

      const inner = getInner();
      inner.checked = true;
      inner.dispatchEvent(new Event('change'));

      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toBe('2');
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toBe('2');
    });

    it('click 应透传原始事件', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onClick = vi.fn();
      radio.addEventListener('click', onClick);
      const event = new MouseEvent('click', { bubbles: true });
      getInner().dispatchEvent(event);

      expect(onClick).toHaveBeenCalledTimes(1);
      expect((onClick.mock.calls[0][0] as CustomEvent).detail).toBe(event);
    });

    it('禁用时不应触发 click', async () => {
      radio.setAttribute('disabled', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onClick = vi.fn();
      radio.addEventListener('click', onClick);
      getInner().dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(onClick).not.toHaveBeenCalled();
    });

    it('应转发 focus 与 blur', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onFocus = vi.fn();
      const onBlur = vi.fn();
      radio.addEventListener('focus', onFocus);
      radio.addEventListener('blur', onBlur);

      getInner().dispatchEvent(new FocusEvent('focus'));
      getInner().dispatchEvent(new FocusEvent('blur'));

      expect(onFocus).toHaveBeenCalledTimes(1);
      expect(onBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe('公共方法与属性声明', () => {
    const getInner = () =>
      radio.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('setChecked 应同步选中状态与 model-value', async () => {
      radio.setAttribute('value', '3');
      await new Promise((resolve) => setTimeout(resolve, 10));

      radio.setChecked(true);
      expect(getInner().checked).toBe(true);
      expect(radio.getChecked()).toBe(true);
      expect(radio.getAttribute('model-value')).toBe('3');

      radio.setChecked(false);
      expect(getInner().checked).toBe(false);
      expect(radio.getChecked()).toBe(false);
    });

    it('getValue 应返回 value 属性', async () => {
      radio.setAttribute('value', 'apple');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(radio.getValue()).toBe('apple');
    });

    it('应声明完整的 observedAttributes', () => {
      expect(EwRadio.observedAttributes).toEqual([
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
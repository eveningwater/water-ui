import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwRadioGroup } from '../index';

describe('EwRadioGroup', () => {
  let radioGroup: EwRadioGroup;

  beforeEach(() => {
    radioGroup = document.createElement('ew-radio-group') as EwRadioGroup;
    document.body.appendChild(radioGroup);
  });

  afterEach(() => {
    if (radioGroup && radioGroup.parentNode) {
      radioGroup.parentNode.removeChild(radioGroup);
    }
  });

  it('应该正确渲染radio-group组件', async () => {
    // 等待组件初始化
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(radioGroup.shadowRoot).toBeTruthy();
    const containerElement = radioGroup.shadowRoot?.querySelector('.ew-radio-group');
    expect(containerElement).toBeTruthy();
  });

  it('应该应用正确的modelValue', async () => {
    radioGroup.setAttribute('model-value', 'option1');
    
    // 等待属性变化处理
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(radioGroup.getValue()).toBe('option1');
  });

  it('应该处理子radio的变化', async () => {
    await new Promise(resolve => setTimeout(resolve, 10));
    
    // 创建子radio元素
    const radio1 = document.createElement('ew-radio');
    radio1.setAttribute('value', 'option1');
    radio1.setAttribute('label', '选项1');
    
    const radio2 = document.createElement('ew-radio');
    radio2.setAttribute('value', 'option2');
    radio2.setAttribute('label', '选项2');
    
    radioGroup.appendChild(radio1);
    radioGroup.appendChild(radio2);
    
    // 等待子元素初始化
    await new Promise(resolve => setTimeout(resolve, 10));
    
    // 模拟选择第二个选项
    let changeEvent = false;
    radioGroup.addEventListener('change', () => {
      changeEvent = true;
    });
    
    (radio2 as any).setChecked(true);
    (radio2 as any).handleChange({ target: { checked: true } });
    
    expect(changeEvent).toBe(true);
    expect(radioGroup.getValue()).toBe('option2');
  });

  it('应该在禁用状态下正确渲染', async () => {
    radioGroup.setAttribute('disabled', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = radioGroup.shadowRoot?.querySelector('.ew-radio-group');
    expect(containerElement?.classList.contains('ew-radio-group--disabled')).toBe(true);
  });

  it('应该应用正确的尺寸样式', async () => {
    radioGroup.setAttribute('size', 'large');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = radioGroup.shadowRoot?.querySelector('.ew-radio-group');
    expect(containerElement?.classList.contains('ew-radio-group--large')).toBe(true);
  });

  it('应该应用按钮样式', async () => {
    radioGroup.setAttribute('button', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = radioGroup.shadowRoot?.querySelector('.ew-radio-group');
    expect(containerElement?.classList.contains('ew-radio-group--button')).toBe(true);
  });

  it('应该应用边框样式', async () => {
    radioGroup.setAttribute('border', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = radioGroup.shadowRoot?.querySelector('.ew-radio-group');
    expect(containerElement?.classList.contains('ew-radio-group--border')).toBe(true);
  });

  it('应该正确设置和获取值', async () => {
    radioGroup.setAttribute('model-value', 'test-value');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(radioGroup.getValue()).toBe('test-value');
  });

  describe('子项同步', () => {
    const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms));

    const appendRadios = (values: string[], tag = 'ew-radio') => {
      values.forEach((value) => {
        const radio = document.createElement(tag);
        radio.setAttribute('value', value);
        radio.setAttribute('label', value);
        radioGroup.appendChild(radio);
      });
      return Array.from(
        radioGroup.querySelectorAll('ew-radio, ew-radio-button')
      ) as any[];
    };

    const getInner = (radio: any) =>
      radio.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('model-value 应对应子单选框选中', async () => {
      radioGroup.setAttribute('model-value', '2');
      const radios = appendRadios(['1', '2']);
      await wait();

      expect(getInner(radios[0]).checked).toBe(false);
      expect(getInner(radios[1]).checked).toBe(true);
    });

    it('选中子项应取消其他项并更新分组值', async () => {
      radioGroup.setAttribute('model-value', '1');
      const radios = appendRadios(['1', '2']);
      await wait();

      const onChange = vi.fn();
      radioGroup.addEventListener('change', onChange);

      const inner = getInner(radios[1]);
      inner.checked = true;
      inner.dispatchEvent(new Event('change'));
      await wait();

      expect(radioGroup.getValue()).toBe('2');
      expect(getInner(radios[0]).checked).toBe(false);
      expect(onChange).toHaveBeenCalledTimes(1);
      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toBe('2');
    });

    it('disabled 应传递到子单选框', async () => {
      radioGroup.setAttribute('disabled', '');
      const radios = appendRadios(['1']);
      await wait();

      expect(radios[0].hasAttribute('disabled')).toBe(true);
      expect(getInner(radios[0]).disabled).toBe(true);
    });

    it('size 与 name 应传递到子单选框', async () => {
      radioGroup.setAttribute('size', 'large');
      radioGroup.setAttribute('name', 'demo');
      const radios = appendRadios(['1']);
      await wait();

      expect(radios[0].getAttribute('size')).toBe('large');
      expect(radios[0].getAttribute('name')).toBe('demo');
    });

    it('button 与 border 应传递到子单选框', async () => {
      radioGroup.setAttribute('button', '');
      radioGroup.setAttribute('border', '');
      const radios = appendRadios(['1']);
      await wait();

      expect(radios[0].hasAttribute('button')).toBe(true);
      expect(radios[0].hasAttribute('border')).toBe(true);
    });

    it('应支持 ew-radio-button 作为子项', async () => {
      radioGroup.setAttribute('model-value', 'small');
      const radios = appendRadios(['small', 'large'], 'ew-radio-button');
      await wait();

      expect(getInner(radios[0]).checked).toBe(true);
      expect(getInner(radios[1]).checked).toBe(false);
    });
  });

  describe('公共方法', () => {
    const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms));

    const appendRadios = (values: string[]) => {
      values.forEach((value) => {
        const radio = document.createElement('ew-radio');
        radio.setAttribute('value', value);
        radio.setAttribute('label', value);
        radioGroup.appendChild(radio);
      });
      return Array.from(radioGroup.querySelectorAll('ew-radio')) as any[];
    };

    const getInner = (radio: any) =>
      radio.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('setValue 应同步选中状态与属性', async () => {
      const radios = appendRadios(['a', 'b']);
      await wait();

      radioGroup.setValue('b');
      await wait();

      expect(radioGroup.getValue()).toBe('b');
      expect(radioGroup.getAttribute('model-value')).toBe('b');
      expect(getInner(radios[0]).checked).toBe(false);
      expect(getInner(radios[1]).checked).toBe(true);
    });

    it('addRadio / removeRadio 应维护子项列表', async () => {
      await wait();

      const radio = document.createElement('ew-radio') as any;
      radio.setAttribute('value', 'extra');
      radioGroup.appendChild(radio);

      radioGroup.addRadio(radio);
      radioGroup.setValue('extra');
      await wait();
      expect(getInner(radio).checked).toBe(true);

      radioGroup.removeRadio(radio);
      radioGroup.setValue('other');
      await wait();

      // 移除仅影响内部列表，DOM 子节点仍会被重新扫描接管
      expect(radioGroup.getValue()).toBe('other');
      expect(getInner(radio).checked).toBe(false);
    });
  });

  describe('样式类与属性声明', () => {
    it('vertical 应添加纵向排列类', async () => {
      radioGroup.setAttribute('vertical', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(
        radioGroup.shadowRoot
          ?.querySelector('.ew-radio-group')
          ?.classList.contains('ew-radio-group--vertical')
      ).toBe(true);
    });

    it('应声明完整的 observedAttributes', () => {
      expect(EwRadioGroup.observedAttributes).toEqual([
        'model-value',
        'size',
        'disabled',
        'text-color',
        'fill',
        'name',
        'vertical',
        'button',
        'border'
      ]);
    });
  });
}); 
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwCheckboxGroup } from '../index';

describe('EwCheckboxGroup', () => {
  let checkboxGroup: EwCheckboxGroup;

  beforeEach(() => {
    checkboxGroup = document.createElement('ew-checkbox-group') as EwCheckboxGroup;
    document.body.appendChild(checkboxGroup);
  });

  afterEach(() => {
    if (checkboxGroup && checkboxGroup.parentNode) {
      checkboxGroup.parentNode.removeChild(checkboxGroup);
    }
  });

  it('应该正确渲染checkbox-group组件', async () => {
    // 等待组件初始化
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(checkboxGroup.shadowRoot).toBeTruthy();
    const containerElement = checkboxGroup.shadowRoot?.querySelector('.ew-checkbox-group');
    expect(containerElement).toBeTruthy();
  });

  it('应该应用正确的modelValue', async () => {
    checkboxGroup.setAttribute('model-value', '["option1"]');
    
    // 等待属性变化处理
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(checkboxGroup.getValue()).toEqual(['option1']);
  });

  it('应该处理子checkbox的变化', async () => {
    await new Promise(resolve => setTimeout(resolve, 10));
    
    // 创建子checkbox元素
    const checkbox1 = document.createElement('ew-checkbox');
    checkbox1.setAttribute('value', 'option1');
    checkbox1.setAttribute('label', '选项1');
    
    const checkbox2 = document.createElement('ew-checkbox');
    checkbox2.setAttribute('value', 'option2');
    checkbox2.setAttribute('label', '选项2');
    
    checkboxGroup.appendChild(checkbox1);
    checkboxGroup.appendChild(checkbox2);
    
    // 等待子元素初始化
    await new Promise(resolve => setTimeout(resolve, 10));
    
    // 模拟选择第二个选项
    let changeEvent = false;
    checkboxGroup.addEventListener('change', () => {
      changeEvent = true;
    });
    
    (checkbox2 as any).setChecked(true);
    (checkbox2 as any).handleChange({ target: { checked: true } });
    
    expect(changeEvent).toBe(true);
    expect(checkboxGroup.getValue()).toContain('option2');
  });

  it('应该在禁用状态下正确渲染', async () => {
    checkboxGroup.setAttribute('disabled', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = checkboxGroup.shadowRoot?.querySelector('.ew-checkbox-group');
    expect(containerElement?.classList.contains('ew-checkbox-group--disabled')).toBe(true);
  });

  it('应该应用正确的尺寸样式', async () => {
    checkboxGroup.setAttribute('size', 'large');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = checkboxGroup.shadowRoot?.querySelector('.ew-checkbox-group');
    expect(containerElement?.classList.contains('ew-checkbox-group--large')).toBe(true);
  });

  it('应该应用按钮样式', async () => {
    checkboxGroup.setAttribute('button', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = checkboxGroup.shadowRoot?.querySelector('.ew-checkbox-group');
    expect(containerElement?.classList.contains('ew-checkbox-group--button')).toBe(true);
  });

  it('应该应用边框样式', async () => {
    checkboxGroup.setAttribute('border', '');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const containerElement = checkboxGroup.shadowRoot?.querySelector('.ew-checkbox-group');
    expect(containerElement?.classList.contains('ew-checkbox-group--border')).toBe(true);
  });

  it('应该正确设置和获取值', async () => {
    checkboxGroup.setAttribute('model-value', '["test-value"]');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(checkboxGroup.getValue()).toEqual(['test-value']);
  });

  describe('子项同步', () => {
    const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms));

    const appendCheckboxes = (values: string[], disabled = false) => {
      values.forEach((value) => {
        const checkbox = document.createElement('ew-checkbox');
        checkbox.setAttribute('value', value);
        checkbox.setAttribute('label', value);
        if (disabled) checkbox.setAttribute('disabled', '');
        checkboxGroup.appendChild(checkbox);
      });
      return Array.from(checkboxGroup.querySelectorAll('ew-checkbox')) as any[];
    };

    const getInner = (checkbox: any) =>
      checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('model-value 应同步到对应子复选框', async () => {
      checkboxGroup.setAttribute('model-value', '["a"]');
      const checkboxes = appendCheckboxes(['a', 'b']);
      await wait();

      expect(getInner(checkboxes[0]).checked).toBe(true);
      expect(getInner(checkboxes[1]).checked).toBe(false);
    });

    it('勾选子项应更新分组值并触发事件', async () => {
      const checkboxes = appendCheckboxes(['a', 'b']);
      await wait();

      const onChange = vi.fn();
      const onInput = vi.fn();
      checkboxGroup.addEventListener('change', onChange);
      checkboxGroup.addEventListener('input', onInput);

      const inner = getInner(checkboxes[1]);
      inner.checked = true;
      inner.dispatchEvent(new Event('change'));
      await wait();

      expect(checkboxGroup.getValue()).toEqual(['b']);
      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toEqual(['b']);
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toEqual(['b']);
      expect(checkboxGroup.getAttribute('model-value')).toBe('["b"]');
    });

    it('max 限制：超过数量时不应勾选', async () => {
      checkboxGroup.setAttribute('max', '1');
      const checkboxes = appendCheckboxes(['a', 'b']);
      await wait();

      const first = getInner(checkboxes[0]);
      first.checked = true;
      first.dispatchEvent(new Event('change'));
      await wait();

      const second = getInner(checkboxes[1]);
      second.checked = true;
      second.dispatchEvent(new Event('change'));
      await wait();

      expect(checkboxGroup.getValue()).toEqual(['a']);
      expect(second.checked).toBe(false);
    });

    it('min 限制：低于数量时不应取消勾选', async () => {
      checkboxGroup.setAttribute('min', '1');
      checkboxGroup.setAttribute('model-value', '["a"]');
      const checkboxes = appendCheckboxes(['a', 'b']);
      await wait();

      const first = getInner(checkboxes[0]);
      first.checked = false;
      first.dispatchEvent(new Event('change'));
      await wait();

      expect(checkboxGroup.getValue()).toEqual(['a']);
      expect(first.checked).toBe(true);
    });

    it('disabled 应传递到子复选框', async () => {
      checkboxGroup.setAttribute('disabled', '');
      const checkboxes = appendCheckboxes(['a']);
      await wait();

      expect(checkboxes[0].hasAttribute('disabled')).toBe(true);
      expect(getInner(checkboxes[0]).disabled).toBe(true);
    });

    it('size 应传递到子复选框', async () => {
      checkboxGroup.setAttribute('size', 'large');
      const checkboxes = appendCheckboxes(['a']);
      await wait();

      expect(checkboxes[0].getAttribute('size')).toBe('large');
    });
  });

  describe('公共方法', () => {
    const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms));

    const appendCheckboxes = (values: string[]) => {
      values.forEach((value) => {
        const checkbox = document.createElement('ew-checkbox');
        checkbox.setAttribute('value', value);
        checkbox.setAttribute('label', value);
        checkboxGroup.appendChild(checkbox);
      });
      return Array.from(checkboxGroup.querySelectorAll('ew-checkbox')) as any[];
    };

    const getInner = (checkbox: any) =>
      checkbox.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('setValue 应同步选中状态', async () => {
      const checkboxes = appendCheckboxes(['a', 'b', 'c']);
      await wait();

      checkboxGroup.setValue(['a', 'c']);
      expect(checkboxGroup.getValue()).toEqual(['a', 'c']);
      expect(checkboxGroup.getAttribute('model-value')).toBe('["a","c"]');
      await wait();

      expect(getInner(checkboxes[0]).checked).toBe(true);
      expect(getInner(checkboxes[1]).checked).toBe(false);
      expect(getInner(checkboxes[2]).checked).toBe(true);
    });

    it('selectAll 应选中全部子项', async () => {
      appendCheckboxes(['a', 'b']);
      await wait();

      checkboxGroup.selectAll();
      expect(checkboxGroup.getValue()).toEqual(['a', 'b']);
    });

    it('clearSelection 应清空全部选中项', async () => {
      checkboxGroup.setAttribute('model-value', '["a","b"]');
      const checkboxes = appendCheckboxes(['a', 'b']);
      await wait();
      expect(getInner(checkboxes[0]).checked).toBe(true);

      checkboxGroup.clearSelection();
      await wait();

      expect(checkboxGroup.getValue()).toEqual([]);
      expect(getInner(checkboxes[0]).checked).toBe(false);
      expect(getInner(checkboxes[1]).checked).toBe(false);
    });

    it('addCheckbox / removeCheckbox 应维护子项列表', async () => {
      await wait();

      const checkbox = document.createElement('ew-checkbox') as any;
      checkbox.setAttribute('value', 'extra');
      checkboxGroup.appendChild(checkbox);

      checkboxGroup.addCheckbox(checkbox);
      checkboxGroup.setValue(['extra']);
      await wait();
      expect(getInner(checkbox).checked).toBe(true);

      checkboxGroup.removeCheckbox(checkbox);
      checkboxGroup.selectAll();
      await wait();
      expect(checkboxGroup.getValue()).not.toContain('extra');
    });
  });

  describe('样式类与属性声明', () => {
    it('vertical 应添加纵向排列类', async () => {
      checkboxGroup.setAttribute('vertical', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(
        checkboxGroup.shadowRoot
          ?.querySelector('.ew-checkbox-group')
          ?.classList.contains('ew-checkbox-group--vertical')
      ).toBe(true);
    });

    it('应声明完整的 observedAttributes', () => {
      expect(EwCheckboxGroup.observedAttributes).toEqual([
        'model-value',
        'min',
        'max',
        'text-color',
        'fill',
        'size',
        'disabled',
        'name',
        'vertical',
        'button',
        'border'
      ]);
    });
  });
}); 
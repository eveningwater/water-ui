import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwInputNumber } from '../index';

describe('EwInputNumber', () => {
  let inputNumber: EwInputNumber;

  beforeEach(() => {
    inputNumber = document.createElement('ew-input-number') as EwInputNumber;
    document.body.appendChild(inputNumber);
  });

  afterEach(() => {
    if (inputNumber && inputNumber.parentNode) {
      inputNumber.parentNode.removeChild(inputNumber);
    }
  });

  describe('基本功能', () => {
    it('应该正确渲染组件', async () => {
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber).toBeInstanceOf(EwInputNumber);
      expect(inputNumber.shadowRoot).toBeTruthy();
      const inputElement = inputNumber.shadowRoot?.querySelector('input');
      expect(inputElement).toBeTruthy();
      expect(inputElement?.classList.contains('ew-input-number__inner')).toBe(true);
    });

    it('应该设置初始值', async () => {
      inputNumber.setAttribute('model-value', '10');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getValue()).toBe(10);
    });

    it('应该处理空值', async () => {
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getValue()).toBeNull();
    });
  });

  describe('属性设置', () => {
    it('应该设置最小值', async () => {
      inputNumber.setAttribute('min', '0');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getAttribute('min')).toBe('0');
    });

    it('应该设置最大值', async () => {
      inputNumber.setAttribute('max', '100');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getAttribute('max')).toBe('100');
    });

    it('应该设置步长', async () => {
      inputNumber.setAttribute('step', '5');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getAttribute('step')).toBe('5');
    });

    it('应该设置精度', async () => {
      inputNumber.setAttribute('precision', '2');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getAttribute('precision')).toBe('2');
    });

    it('应该设置尺寸', async () => {
      inputNumber.setAttribute('size', 'large');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getAttribute('size')).toBe('large');
    });

    it('应该设置禁用状态', async () => {
      inputNumber.setAttribute('disabled', '');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.hasAttribute('disabled')).toBe(true);
    });

    it('应该设置只读状态', async () => {
      inputNumber.setAttribute('readonly', '');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.hasAttribute('readonly')).toBe(true);
    });

    it('应该设置清除功能', async () => {
      inputNumber.setAttribute('clearable', '');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.hasAttribute('clearable')).toBe(true);
    });

    it('应该设置控制按钮', async () => {
      inputNumber.setAttribute('controls', 'true');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getAttribute('controls')).toBe('true');
    });

    it('应该设置控制按钮位置', async () => {
      inputNumber.setAttribute('controls-position', 'both');
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getAttribute('controls-position')).toBe('both');
    });
  });

  describe('值验证', () => {
    it('应该验证最小值', async () => {
      inputNumber.setAttribute('min', '10');
      inputNumber.setValue(5);
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getValue()).toBe(10);
    });

    it('应该验证最大值', async () => {
      inputNumber.setAttribute('max', '100');
      inputNumber.setValue(150);
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getValue()).toBe(100);
    });

    it('应该处理步长严格模式', async () => {
      // 创建一个新的组件实例来测试
      const testInputNumber = document.createElement('ew-input-number') as any;
      testInputNumber.setAttribute('step', '5');
      testInputNumber.setAttribute('step-strictly', '');
      document.body.appendChild(testInputNumber);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      
      // 通过 setValue 方法测试
      testInputNumber.setValue(7);
      await new Promise(resolve => setTimeout(resolve, 10));
      
      // 7 应该被调整为 5 (最近的步长倍数)
      expect(testInputNumber.getValue()).toBe(5);
      
      document.body.removeChild(testInputNumber);
    });

    it('应该处理精度', async () => {
      inputNumber.setAttribute('precision', '2');
      // 重新渲染以应用新属性
      (inputNumber as any).render();
      inputNumber.setValue(10.123);
      
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(inputNumber.getValue()).toBe(10.12);
    });
  });

  describe('事件处理', () => {
    it('应该触发 input 事件', async () => {
      return new Promise<void>((resolve) => {
        inputNumber.addEventListener('input', (event: any) => {
          expect(event.detail).toBe(15);
          resolve();
        });

        inputNumber.setValue(15);
      });
    });

    it('应该触发 change 事件', async () => {
      return new Promise<void>((resolve) => {
        inputNumber.addEventListener('change', (event: any) => {
          expect(event.detail).toBe(20);
          resolve();
        });

        inputNumber.setValue(20);
      });
    });

    it('应该触发 focus 事件', async () => {
      return new Promise<void>((resolve) => {
        inputNumber.addEventListener('focus', () => {
          resolve();
        });

        inputNumber.focus();
      });
    });

    it('应该触发 blur 事件', async () => {
      // 创建一个新的组件实例来测试
      const testInputNumber = document.createElement('ew-input-number') as any;
      document.body.appendChild(testInputNumber);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      
      let blurTriggered = false;
      testInputNumber.addEventListener('blur', () => {
        blurTriggered = true;
      });

      testInputNumber.blur();
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(blurTriggered).toBe(true);
      document.body.removeChild(testInputNumber);
    });
  });

  describe('公共方法', () => {
    it('应该设置值', () => {
      inputNumber.setValue(25);
      expect(inputNumber.getValue()).toBe(25);
    });

    it('应该获取值', () => {
      inputNumber.setValue(30);
      expect(inputNumber.getValue()).toBe(30);
    });

    it('应该处理空值', () => {
      inputNumber.setValue(null);
      expect(inputNumber.getValue()).toBeNull();
    });

    it('应该聚焦', () => {
      const focusSpy = vi.spyOn(inputNumber, 'focus');
      inputNumber.focus();
      expect(focusSpy).toHaveBeenCalled();
    });

    it('应该失焦', () => {
      const blurSpy = vi.spyOn(inputNumber, 'blur');
      inputNumber.blur();
      expect(blurSpy).toHaveBeenCalled();
    });

    it('应该选择文本', () => {
      const selectSpy = vi.spyOn(inputNumber, 'select');
      inputNumber.select();
      expect(selectSpy).toHaveBeenCalled();
    });
  });

  describe('键盘事件', () => {
    it('应该响应上箭头键', async () => {
      // 创建一个新的组件实例来测试
      const testInputNumber = document.createElement('ew-input-number') as any;
      testInputNumber.setAttribute('step', '1');
      document.body.appendChild(testInputNumber);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      
      testInputNumber.setValue(10);
      await new Promise(resolve => setTimeout(resolve, 10));
      
      const input = testInputNumber.shadowRoot?.querySelector('input') as HTMLInputElement;
      expect(input).toBeTruthy();
      
      const keydownEvent = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      input.dispatchEvent(keydownEvent);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      expect(testInputNumber.getValue()).toBe(11);
      
      document.body.removeChild(testInputNumber);
    });

    it('应该响应下箭头键', async () => {
      // 创建一个新的组件实例来测试
      const testInputNumber = document.createElement('ew-input-number') as any;
      testInputNumber.setAttribute('step', '1');
      document.body.appendChild(testInputNumber);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      
      testInputNumber.setValue(10);
      await new Promise(resolve => setTimeout(resolve, 10));
      
      const input = testInputNumber.shadowRoot?.querySelector('input') as HTMLInputElement;
      expect(input).toBeTruthy();
      
      const keydownEvent = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      input.dispatchEvent(keydownEvent);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      expect(testInputNumber.getValue()).toBe(9);
      
      document.body.removeChild(testInputNumber);
    });
  });

  describe('控制按钮', () => {
    it('应该增加值', async () => {
      // 创建一个新的组件实例来测试
      const testInputNumber = document.createElement('ew-input-number') as any;
      testInputNumber.setAttribute('step', '2');
      document.body.appendChild(testInputNumber);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      
      testInputNumber.setValue(10);
      await new Promise(resolve => setTimeout(resolve, 10));
      
      const increaseButton = testInputNumber.shadowRoot?.querySelector('.ew-input-number__increase') as HTMLElement;
      expect(increaseButton).toBeTruthy();
      increaseButton.click();
      
      await new Promise(resolve => setTimeout(resolve, 10));
      expect(testInputNumber.getValue()).toBe(12);
      
      document.body.removeChild(testInputNumber);
    });

    it('应该减少值', async () => {
      // 创建一个新的组件实例来测试
      const testInputNumber = document.createElement('ew-input-number') as any;
      testInputNumber.setAttribute('step', '2');
      document.body.appendChild(testInputNumber);
      
      await new Promise(resolve => setTimeout(resolve, 50));
      
      testInputNumber.setValue(10);
      await new Promise(resolve => setTimeout(resolve, 10));
      
      const decreaseButton = testInputNumber.shadowRoot?.querySelector('.ew-input-number__decrease') as HTMLElement;
      expect(decreaseButton).toBeTruthy();
      decreaseButton.click();
      
      await new Promise(resolve => setTimeout(resolve, 10));
      expect(testInputNumber.getValue()).toBe(8);
      
      document.body.removeChild(testInputNumber);
    });

    it('应该在达到最小值时禁用减少按钮', () => {
      inputNumber.setAttribute('min', '0');
      inputNumber.setValue(0);
      
      const decreaseButton = inputNumber.shadowRoot?.querySelector('.ew-input-number__decrease') as HTMLElement;
      expect(decreaseButton.classList.contains('ew-input-number__decrease--disabled')).toBe(true);
    });

    it('应该在达到最大值时禁用增加按钮', () => {
      inputNumber.setAttribute('max', '100');
      inputNumber.setValue(100);
      
      const increaseButton = inputNumber.shadowRoot?.querySelector('.ew-input-number__increase') as HTMLElement;
      expect(increaseButton.classList.contains('ew-input-number__increase--disabled')).toBe(true);
    });
  });

  describe('清除功能', () => {
    it('应该清除值', () => {
      inputNumber.setAttribute('clearable', '');
      inputNumber.setValue(10);
      
      const clearButton = inputNumber.shadowRoot?.querySelector('.ew-input-number__clear') as HTMLElement;
      clearButton.click();
      
      expect(inputNumber.getValue()).toBeNull();
    });
  });

  describe('属性观察', () => {
    it('应该观察属性变化', () => {
      const observedAttributes = EwInputNumber.observedAttributes;
      expect(observedAttributes).toContain('model-value');
      expect(observedAttributes).toContain('min');
      expect(observedAttributes).toContain('max');
      expect(observedAttributes).toContain('step');
      expect(observedAttributes).toContain('precision');
      expect(observedAttributes).toContain('size');
      expect(observedAttributes).toContain('disabled');
      expect(observedAttributes).toContain('controls');
      expect(observedAttributes).toContain('controls-position');
    });

    it('应声明完整的 observedAttributes 列表', () => {
      expect(EwInputNumber.observedAttributes).toEqual([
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
      ]);
    });
  });

  describe('原生属性透传', () => {
    const getInner = () =>
      inputNumber.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('应始终透传 step 到原生输入框', async () => {
      inputNumber.setAttribute('step', '5');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().getAttribute('step')).toBe('5');
    });

    it('应透传 name / form / required / label', async () => {
      inputNumber.setAttribute('name', 'amount');
      inputNumber.setAttribute('form', 'demo-form');
      inputNumber.setAttribute('required', '');
      inputNumber.setAttribute('label', '金额');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().getAttribute('name')).toBe('amount');
      expect(getInner().getAttribute('form')).toBe('demo-form');
      expect(getInner().hasAttribute('required')).toBe(true);
      expect(getInner().getAttribute('aria-label')).toBe('金额');
    });

    it('未设置时不应输出 name / form / required', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().hasAttribute('name')).toBe(false);
      expect(getInner().hasAttribute('form')).toBe(false);
      expect(getInner().hasAttribute('required')).toBe(false);
      expect(getInner().hasAttribute('aria-label')).toBe(false);
    });

    it('autofocus 应在渲染后聚焦输入框', async () => {
      const autoFocusInput = document.createElement('ew-input-number') as EwInputNumber;
      autoFocusInput.setAttribute('autofocus', '');
      document.body.appendChild(autoFocusInput);

      await new Promise((resolve) => setTimeout(resolve, 20));

      const inner = autoFocusInput.shadowRoot?.querySelector('input');
      expect(autoFocusInput.shadowRoot?.activeElement).toBe(inner);
      document.body.removeChild(autoFocusInput);
    });

    it('应透传 placeholder 与 model-value', async () => {
      inputNumber.setAttribute('placeholder', '请输入数字');
      inputNumber.setAttribute('model-value', '8');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(getInner().placeholder).toBe('请输入数字');
      expect(getInner().value).toBe('8');
    });
  });

  describe('控制按钮结构', () => {
    it('controls=false 时不渲染控制按钮', async () => {
      inputNumber.setAttribute('controls', 'false');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(inputNumber.shadowRoot?.querySelector('.ew-input-number__controls')).toBeFalsy();
      expect(inputNumber.shadowRoot?.querySelector('.ew-input-number__increase')).toBeFalsy();
    });

    it('controls-position=both 时应为左侧减少、右侧增加', async () => {
      inputNumber.setAttribute('controls-position', 'both');
      inputNumber.setAttribute('model-value', '3');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const left = inputNumber.shadowRoot?.querySelector('.ew-input-number__controls--left');
      const right = inputNumber.shadowRoot?.querySelector('.ew-input-number__controls--right');
      expect(left).toBeTruthy();
      expect(right).toBeTruthy();
      expect(left?.querySelector('.ew-input-number__decrease')).toBeTruthy();
      expect(left?.querySelector('.ew-input-number__increase')).toBeFalsy();
      expect(right?.querySelector('.ew-input-number__increase')).toBeTruthy();
      expect(right?.querySelector('.ew-input-number__decrease')).toBeFalsy();
    });

    it('both 模式下左右按钮均可调整数值', async () => {
      inputNumber.setAttribute('controls-position', 'both');
      inputNumber.setAttribute('model-value', '3');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const decrease = inputNumber.shadowRoot?.querySelector(
        '.ew-input-number__controls--left .ew-input-number__decrease'
      ) as HTMLElement;
      const increase = inputNumber.shadowRoot?.querySelector(
        '.ew-input-number__controls--right .ew-input-number__increase'
      ) as HTMLElement;

      increase.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(inputNumber.getValue()).toBe(4);

      decrease.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(inputNumber.getValue()).toBe(3);
    });
  });

  describe('清除按钮显示', () => {
    it('有值时显示、无值时隐藏，并随输入动态切换', async () => {
      inputNumber.setAttribute('clearable', '');
      inputNumber.setAttribute('model-value', '5');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const clear = inputNumber.shadowRoot?.querySelector(
        '.ew-input-number__clear'
      ) as HTMLElement;
      expect(clear.style.display).toBe('flex');

      inputNumber.setValue(null);
      expect(clear.style.display).toBe('none');
    });

    it('禁用或只读时不渲染清除按钮', async () => {
      inputNumber.setAttribute('clearable', '');
      inputNumber.setAttribute('disabled', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(inputNumber.shadowRoot?.querySelector('.ew-input-number__clear')).toBeFalsy();
    });
  });

  describe('事件语义', () => {
    const getInner = () =>
      inputNumber.shadowRoot?.querySelector('input') as HTMLInputElement;

    it('输入时应触发 input 且按 debounce 合并', async () => {
      inputNumber.setAttribute('debounce', '10');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onInput = vi.fn();
      inputNumber.addEventListener('input', onInput);

      const inner = getInner();
      inner.value = '1';
      inner.dispatchEvent(new Event('input'));
      inner.value = '2';
      inner.dispatchEvent(new Event('input'));

      await new Promise((resolve) => setTimeout(resolve, 40));

      expect(onInput).toHaveBeenCalledTimes(1);
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toBe(2);
    });

    it('原生 input / focus 事件不应穿透 Shadow DOM 造成重复触发', async () => {
      inputNumber.setAttribute('debounce', '0');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onInput = vi.fn();
      const onFocus = vi.fn();
      inputNumber.addEventListener('input', onInput);
      inputNumber.addEventListener('focus', onFocus);

      const inner = getInner();
      inner.value = '3';
      inner.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      inner.dispatchEvent(new FocusEvent('focus', { bubbles: true, composed: true }));

      await new Promise((resolve) => setTimeout(resolve, 20));

      expect(onInput).toHaveBeenCalledTimes(1);
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toBe(3);
      expect(onFocus).toHaveBeenCalledTimes(1);
    });

    it('输入过程中不应触发 change，失焦时才提交 change', async () => {
      inputNumber.setAttribute('debounce', '0');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onChange = vi.fn();
      inputNumber.addEventListener('change', onChange);

      const inner = getInner();
      inner.value = '7';
      inner.dispatchEvent(new Event('input'));
      await new Promise((resolve) => setTimeout(resolve, 20));
      expect(onChange).not.toHaveBeenCalled();

      inner.dispatchEvent(new Event('blur'));
      expect(onChange).toHaveBeenCalledTimes(1);
      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toBe(7);
    });

    it('失焦时应把超范围的值钳制到边界', async () => {
      inputNumber.setAttribute('min', '0');
      inputNumber.setAttribute('max', '10');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const inner = getInner();
      inner.value = '999';
      inner.dispatchEvent(new Event('input'));
      await new Promise((resolve) => setTimeout(resolve, 20));
      inner.dispatchEvent(new Event('blur'));

      expect(inputNumber.getValue()).toBe(10);
      expect(inner.value).toBe('10');
    });

    it('增删按钮应同时触发 input 与 change', async () => {
      inputNumber.setAttribute('model-value', '1');
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onInput = vi.fn();
      const onChange = vi.fn();
      inputNumber.addEventListener('input', onInput);
      inputNumber.addEventListener('change', onChange);

      const increase = inputNumber.shadowRoot?.querySelector(
        '.ew-input-number__increase'
      ) as HTMLElement;
      increase.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(onInput).toHaveBeenCalledWith(expect.objectContaining({ detail: 2 }));
      expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ detail: 2 }));
    });

    it('键盘事件应透传原始事件', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));

      const onKeydown = vi.fn();
      inputNumber.addEventListener('keydown', onKeydown);

      const event = new KeyboardEvent('keydown', { key: 'a' });
      getInner().dispatchEvent(event);

      expect(onKeydown).toHaveBeenCalledTimes(1);
      expect((onKeydown.mock.calls[0][0] as CustomEvent).detail).toBe(event);
    });
  });

  describe('尺寸与状态样式', () => {
    it('size=small / large 应添加对应样式类', async () => {
      inputNumber.setAttribute('size', 'small');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(
        inputNumber.shadowRoot?.querySelector('.ew-input-number--small')
      ).toBeTruthy();

      inputNumber.setAttribute('size', 'large');
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(
        inputNumber.shadowRoot?.querySelector('.ew-input-number--large')
      ).toBeTruthy();
    });

    it('达到边界时对应按钮应处于禁用样式', async () => {
      inputNumber.setAttribute('min', '0');
      inputNumber.setAttribute('model-value', '0');
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(
        inputNumber.shadowRoot
          ?.querySelector('.ew-input-number__decrease')
          ?.classList.contains('ew-input-number__decrease--disabled')
      ).toBe(true);
    });
  });

  describe('setValue 细节', () => {
    it('应按 precision 四舍五入并格式化', async () => {
      inputNumber.setAttribute('precision', '2');
      await new Promise((resolve) => setTimeout(resolve, 10));

      inputNumber.setValue(1.005);
      const inner = inputNumber.shadowRoot?.querySelector('input') as HTMLInputElement;

      expect(inputNumber.getValue()).toBe(1);
      expect(inner.value).toBe('1.00');
    });

    it('setValue 应应用范围与步长校验', async () => {
      inputNumber.setAttribute('min', '0');
      inputNumber.setAttribute('max', '10');
      inputNumber.setAttribute('step', '3');
      inputNumber.setAttribute('step-strictly', '');
      await new Promise((resolve) => setTimeout(resolve, 10));

      inputNumber.setValue(7);
      expect(inputNumber.getValue()).toBe(6);

      inputNumber.setValue(99);
      expect(inputNumber.getValue()).toBe(9);
    });

    it('select() 应调用原生输入框的 select', async () => {
      inputNumber.setValue(123);
      const inner = inputNumber.shadowRoot?.querySelector('input') as HTMLInputElement;
      const selectSpy = vi.spyOn(inner, 'select');

      inputNumber.select();

      expect(selectSpy).toHaveBeenCalledTimes(1);
    });
  });
}); 
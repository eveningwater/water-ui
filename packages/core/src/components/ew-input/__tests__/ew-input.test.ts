import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwInput } from '../index';

const wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwInput', () => {
  let input: EwInput;
  let host: HTMLElement;

  const getInner = () =>
    input.shadowRoot?.querySelector('input') as HTMLInputElement;
  const getClear = () =>
    input.shadowRoot?.querySelector('.ew-input__clear') as HTMLElement | null;
  const getToggle = () =>
    input.shadowRoot?.querySelector('.ew-input__password-toggle') as HTMLElement | null;

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
    input = document.createElement('ew-input') as EwInput;
    host.appendChild(input);
  });

  afterEach(() => {
    host.remove();
  });

  describe('基础渲染', () => {
    it('应该渲染包装器与内部输入框', async () => {
      await wait();
      expect(input.shadowRoot).toBeTruthy();
      expect(input.shadowRoot?.querySelector('.ew-input')).toBeTruthy();
      expect(input.shadowRoot?.querySelector('.ew-input__wrapper')).toBeTruthy();
      expect(getInner().classList.contains('ew-input__inner')).toBe(true);
    });

    it('默认 type 为 text', async () => {
      await wait();
      expect(getInner().getAttribute('type')).toBe('text');
    });

    it('应支持 placeholder 与初始 value', async () => {
      input.setAttribute('placeholder', '请输入内容');
      input.setAttribute('value', '初始值');
      await wait();

      expect(getInner().placeholder).toBe('请输入内容');
      expect(getInner().value).toBe('初始值');
    });

    it('value 属性变化应同步内部输入框', async () => {
      input.setAttribute('value', '第一版');
      await wait();
      expect(getInner().value).toBe('第一版');

      input.setAttribute('value', '第二版');
      await wait();
      expect(getInner().value).toBe('第二版');
    });
  });

  describe('type 输入类型', () => {
    it.each(['text', 'password', 'email', 'number', 'tel', 'url'])(
      'type=%s 应应用对应类型',
      async (type) => {
        input.setAttribute('type', type);
        await wait();
        expect(getInner().getAttribute('type')).toBe(type);
      }
    );
  });

  describe('尺寸', () => {
    it('size=small / large 应添加对应样式类', async () => {
      input.setAttribute('size', 'small');
      await wait();
      expect(input.shadowRoot?.querySelector('.ew-input--small')).toBeTruthy();

      input.setAttribute('size', 'large');
      await wait();
      expect(input.shadowRoot?.querySelector('.ew-input--large')).toBeTruthy();
      expect(input.shadowRoot?.querySelector('.ew-input--small')).toBeFalsy();
    });

    it('size=medium 不应添加尺寸类', async () => {
      input.setAttribute('size', 'medium');
      await wait();
      const container = input.shadowRoot?.querySelector('.ew-input');
      expect(container?.className).toBe('ew-input');
    });
  });

  describe('禁用与只读', () => {
    it('disabled 应禁用内部输入框并添加样式类', async () => {
      input.setAttribute('disabled', '');
      await wait();

      expect(getInner().disabled).toBe(true);
      expect(input.shadowRoot?.querySelector('.ew-input--disabled')).toBeTruthy();
    });

    it('readonly 应设置只读并添加样式类', async () => {
      input.setAttribute('readonly', '');
      await wait();

      expect(getInner().readOnly).toBe(true);
      expect(input.shadowRoot?.querySelector('.ew-input--readonly')).toBeTruthy();
    });
  });

  describe('清除功能', () => {
    it('clearable 时应渲染清除按钮，且空值时隐藏', async () => {
      input.setAttribute('clearable', '');
      await wait();

      expect(getClear()).toBeTruthy();
      expect(getClear()?.style.display).toBe('none');
    });

    it('有值时清除按钮显示，输入时动态切换', async () => {
      input.setAttribute('clearable', '');
      input.setAttribute('value', '内容');
      await wait();
      expect(getClear()?.style.display).toBe('flex');

      const inner = getInner();
      inner.value = '';
      inner.dispatchEvent(new Event('input'));
      expect(getClear()?.style.display).toBe('none');
    });

    it('禁用或只读时不应渲染清除按钮', async () => {
      input.setAttribute('clearable', '');
      input.setAttribute('disabled', '');
      await wait();
      expect(getClear()).toBeFalsy();

      input.removeAttribute('disabled');
      input.setAttribute('readonly', '');
      await wait();
      expect(getClear()).toBeFalsy();
    });

    it('点击清除应清空值并触发 input / change', async () => {
      input.setAttribute('clearable', '');
      input.setAttribute('value', '待清除');
      await wait();

      const onInput = vi.fn();
      const onChange = vi.fn();
      input.addEventListener('input', onInput);
      input.addEventListener('change', onChange);

      getClear()?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(getInner().value).toBe('');
      expect(onInput).toHaveBeenCalledWith(
        expect.objectContaining({ detail: '' })
      );
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({ detail: '' })
      );
      expect(getClear()?.style.display).toBe('none');
    });
  });

  describe('密码显示切换', () => {
    it('password + show-password 应渲染切换按钮', async () => {
      input.setAttribute('type', 'password');
      input.setAttribute('show-password', '');
      await wait();

      expect(getToggle()).toBeTruthy();
    });

    it('非 password 类型不应渲染切换按钮', async () => {
      input.setAttribute('show-password', '');
      await wait();
      expect(getToggle()).toBeFalsy();
    });

    it('禁用或只读时不渲染切换按钮', async () => {
      input.setAttribute('type', 'password');
      input.setAttribute('show-password', '');
      input.setAttribute('disabled', '');
      await wait();
      expect(getToggle()).toBeFalsy();
    });

    it('点击切换应在 password / text 之间切换', async () => {
      input.setAttribute('type', 'password');
      input.setAttribute('show-password', '');
      input.setAttribute('value', '123456');
      await wait();
      expect(getInner().type).toBe('password');

      getToggle()?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await wait();
      expect(getInner().type).toBe('text');
      expect(getInner().value).toBe('123456');

      getToggle()?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await wait();
      expect(getInner().type).toBe('password');
    });
  });

  describe('原生属性透传', () => {
    it('应透传 maxlength 与 minlength', async () => {
      input.setAttribute('maxlength', '10');
      input.setAttribute('minlength', '3');
      await wait();

      expect(getInner().getAttribute('maxlength')).toBe('10');
      expect(getInner().getAttribute('minlength')).toBe('3');
    });

    it('应透传 name 与 autocomplete', async () => {
      input.setAttribute('name', 'username');
      input.setAttribute('autocomplete', 'username');
      await wait();

      expect(getInner().getAttribute('name')).toBe('username');
      expect(getInner().getAttribute('autocomplete')).toBe('username');
    });

    it('默认 autocomplete 为 off', async () => {
      await wait();
      expect(getInner().getAttribute('autocomplete')).toBe('off');
    });

    it('maxlength 应限制输入长度', async () => {
      input.setAttribute('maxlength', '5');
      await wait();

      const inner = getInner();
      inner.value = '1234567890';
      inner.dispatchEvent(new Event('input'));

      expect(inner.getAttribute('maxlength')).toBe('5');
    });
  });

  describe('事件', () => {
    it('输入时应触发 input 并携带当前值', async () => {
      await wait();

      const onInput = vi.fn();
      input.addEventListener('input', onInput);

      const inner = getInner();
      inner.value = 'hello';
      inner.dispatchEvent(new Event('input'));

      expect(onInput).toHaveBeenCalledTimes(1);
      expect((onInput.mock.calls[0][0] as CustomEvent).detail).toBe('hello');
    });

    it('原生 input 事件不应穿透 Shadow DOM 造成重复触发', async () => {
      await wait();

      const details: unknown[] = [];
      input.addEventListener('input', (event) => {
        details.push((event as CustomEvent).detail);
      });

      const inner = getInner();
      inner.value = 'abc';
      inner.dispatchEvent(new Event('input', { bubbles: true, composed: true }));

      expect(details).toEqual(['abc']);
    });

    it('原生 focus / keydown 事件不应穿透 Shadow DOM 造成重复触发', async () => {
      await wait();

      const onFocus = vi.fn();
      const onKeydown = vi.fn();
      input.addEventListener('focus', onFocus);
      input.addEventListener('keydown', onKeydown);

      const inner = getInner();
      inner.dispatchEvent(new FocusEvent('focus', { bubbles: true, composed: true }));
      inner.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true, composed: true }));

      expect(onFocus).toHaveBeenCalledTimes(1);
      expect(onKeydown).toHaveBeenCalledTimes(1);
    });

    it('输入时不应触发 change，change 仅在原生 change 时触发', async () => {
      await wait();

      const onInput = vi.fn();
      const onChange = vi.fn();
      input.addEventListener('input', onInput);
      input.addEventListener('change', onChange);

      const inner = getInner();
      inner.value = 'hello';
      inner.dispatchEvent(new Event('input'));
      expect(onChange).not.toHaveBeenCalled();

      inner.dispatchEvent(new Event('change'));
      expect(onChange).toHaveBeenCalledTimes(1);
      expect((onChange.mock.calls[0][0] as CustomEvent).detail).toBe('hello');
    });

    it('应转发 focus 与 blur 事件', async () => {
      await wait();

      const onFocus = vi.fn();
      const onBlur = vi.fn();
      input.addEventListener('focus', onFocus);
      input.addEventListener('blur', onBlur);

      const inner = getInner();
      inner.dispatchEvent(new FocusEvent('focus'));
      inner.dispatchEvent(new FocusEvent('blur'));

      expect(onFocus).toHaveBeenCalledTimes(1);
      expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('应转发 keydown 事件与按键信息', async () => {
      await wait();

      const onKeydown = vi.fn();
      input.addEventListener('keydown', onKeydown);

      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      getInner().dispatchEvent(event);

      expect(onKeydown).toHaveBeenCalledTimes(1);
      expect((onKeydown.mock.calls[0][0] as CustomEvent).detail).toBe(event);
    });
  });

  describe('属性声明', () => {
    it('应声明正确的 observedAttributes', () => {
      expect(EwInput.observedAttributes).toEqual([
        'type',
        'placeholder',
        'value',
        'disabled',
        'readonly',
        'clearable',
        'show-password',
        'size',
        'maxlength',
        'minlength',
        'autocomplete',
        'name',
        'id'
      ]);
    });
  });
});
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwText } from '../index';

const wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwText', () => {
  let text: EwText;
  let host: HTMLElement;

  const getText = () => text.shadowRoot?.querySelector('.ew-text') as HTMLElement;

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
    text = document.createElement('ew-text') as EwText;
    host.appendChild(text);
  });

  afterEach(() => {
    host.remove();
  });

  describe('基础渲染', () => {
    it('应该渲染 .ew-text 与默认插槽', async () => {
      text.textContent = '测试文本';
      await wait();

      expect(text.shadowRoot).toBeTruthy();
      expect(getText()).toBeTruthy();
      expect(text.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(text.textContent).toBe('测试文本');
    });

    it('默认使用 span 标签', async () => {
      await wait();
      expect(getText().tagName.toLowerCase()).toBe('span');
    });

    it('应支持 tag 自定义标签', async () => {
      text.setAttribute('tag', 'div');
      await wait();
      expect(getText().tagName.toLowerCase()).toBe('div');

      text.setAttribute('tag', 'strong');
      await wait();
      expect(getText().tagName.toLowerCase()).toBe('strong');
    });

    it('默认不应附加任何修饰类', async () => {
      await wait();
      expect(text.className).toBe('');
      expect(getText().className).toBe('ew-text');
    });

    it('修饰类应同时应用到宿主与内部文本元素', async () => {
      text.setAttribute('type', 'success');
      text.setAttribute('weight', 'bold');
      await wait();

      expect(text.classList.contains('ew-text--success')).toBe(true);
      expect(getText().classList.contains('ew-text--success')).toBe(true);
      expect(getText().classList.contains('ew-text--bold')).toBe(true);
    });
  });

  describe('type 主题色', () => {
    it.each(['primary', 'success', 'warning', 'danger', 'info'])(
      'type=%s 应添加对应样式类',
      async (type) => {
        text.setAttribute('type', type);
        await wait();
        expect(text.classList.contains(`ew-text--${type}`)).toBe(true);
      }
    );

    it('切换与移除 type 应更新样式类', async () => {
      text.setAttribute('type', 'primary');
      await wait();
      text.setAttribute('type', 'danger');
      await wait();
      expect(text.classList.contains('ew-text--danger')).toBe(true);
      expect(text.classList.contains('ew-text--primary')).toBe(false);

      text.removeAttribute('type');
      await wait();
      expect(text.className).toBe('');
    });
  });

  describe('size 尺寸', () => {
    it('size=large / small 应添加对应样式类', async () => {
      text.setAttribute('size', 'large');
      await wait();
      expect(text.classList.contains('ew-text--large')).toBe(true);

      text.setAttribute('size', 'small');
      await wait();
      expect(text.classList.contains('ew-text--small')).toBe(true);
      expect(text.classList.contains('ew-text--large')).toBe(false);
    });

    it('size=default 不应添加尺寸类', async () => {
      text.setAttribute('size', 'default');
      await wait();
      expect(text.className).toBe('');
    });
  });

  describe('截断', () => {
    it('truncated 应添加单行截断类', async () => {
      text.setAttribute('truncated', '');
      await wait();
      expect(text.classList.contains('ew-text--truncate')).toBe(true);
      expect(getText().classList.contains('ew-text--truncate')).toBe(true);
    });

    it.each(['1', '2', '3'])('line-clamp=%s 应添加对应行数类', async (clamp) => {
      text.setAttribute('line-clamp', clamp);
      await wait();
      expect(text.classList.contains(`ew-text--line-clamp-${clamp}`)).toBe(true);
      expect(getText().classList.contains(`ew-text--line-clamp-${clamp}`)).toBe(true);
    });

    it('移除截断属性应清除样式类', async () => {
      text.setAttribute('truncated', '');
      text.setAttribute('line-clamp', '2');
      await wait();
      text.removeAttribute('truncated');
      text.removeAttribute('line-clamp');
      await wait();

      expect(text.classList.contains('ew-text--truncate')).toBe(false);
      expect(text.classList.contains('ew-text--line-clamp-2')).toBe(false);
    });
  });

  describe('align 对齐', () => {
    it.each(['left', 'center', 'right'])('align=%s 应添加对应样式类', async (align) => {
      text.setAttribute('align', align);
      await wait();
      expect(text.classList.contains(`ew-text--${align}`)).toBe(true);
    });
  });

  describe('weight 字重', () => {
    it.each(['bold', 'normal', 'light'])('weight=%s 应添加对应样式类', async (weight) => {
      text.setAttribute('weight', weight);
      await wait();
      expect(text.classList.contains(`ew-text--${weight}`)).toBe(true);
    });
  });

  describe('style 装饰样式', () => {
    it.each(['italic', 'underline', 'line-through'])(
      'style=%s 应作为装饰类生效',
      async (decoration) => {
        text.setAttribute('style', decoration);
        await wait();
        expect(text.classList.contains(`ew-text--${decoration}`)).toBe(true);
      }
    );

    it('非装饰取值的 style 应作为原生内联样式，不生成装饰类', async () => {
      text.setAttribute('style', 'width: 200px; color: red;');
      await wait();

      expect(text.className).toBe('');
      expect(getText().className).toBe('ew-text');
      expect(text.style.width).toBe('200px');
    });

    it('移除 style 应清除装饰类', async () => {
      text.setAttribute('style', 'italic');
      await wait();
      expect(text.classList.contains('ew-text--italic')).toBe(true);

      text.removeAttribute('style');
      await wait();
      expect(text.classList.contains('ew-text--italic')).toBe(false);
    });
  });

  describe('状态', () => {
    it('disabled 应添加禁用类', async () => {
      text.setAttribute('disabled', '');
      await wait();
      expect(text.classList.contains('ew-text--disabled')).toBe(true);
    });

    it('clickable 应添加可点击类并设置 tabindex', async () => {
      text.setAttribute('clickable', '');
      await wait();
      expect(text.classList.contains('ew-text--clickable')).toBe(true);
      expect(getText().getAttribute('tabindex')).toBe('0');
    });

    it('clickable + disabled 应设置 tabindex=-1 与 aria-disabled', async () => {
      text.setAttribute('clickable', '');
      text.setAttribute('disabled', '');
      await wait();

      expect(getText().getAttribute('tabindex')).toBe('-1');
      expect(getText().getAttribute('aria-disabled')).toBe('true');
    });

    it('responsive 应添加响应式类', async () => {
      text.setAttribute('responsive', '');
      await wait();
      expect(text.classList.contains('ew-text--responsive')).toBe(true);
    });
  });

  describe('事件', () => {
    it('clickable 时点击应触发 click 并透传原始事件', async () => {
      text.setAttribute('clickable', '');
      await wait();

      const handler = vi.fn();
      text.addEventListener('click', handler);
      const mouseEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
      getText().dispatchEvent(mouseEvent);

      expect(handler).toHaveBeenCalledTimes(1);
      expect((handler.mock.calls[0][0] as CustomEvent).detail).toBe(mouseEvent);
    });

    it('clickable 时鼠标移入移出应触发事件', async () => {
      text.setAttribute('clickable', '');
      await wait();

      const enter = vi.fn();
      const leave = vi.fn();
      text.addEventListener('mouseenter', enter);
      text.addEventListener('mouseleave', leave);

      getText().dispatchEvent(new Event('mouseenter'));
      getText().dispatchEvent(new Event('mouseleave'));

      expect(enter).toHaveBeenCalledTimes(1);
      expect(leave).toHaveBeenCalledTimes(1);
    });

    it('未设置 clickable 时不应触发事件', async () => {
      await wait();

      const handler = vi.fn();
      text.addEventListener('click', handler);
      getText().dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(handler).not.toHaveBeenCalled();
    });

    it('disabled 应阻止点击与鼠标事件', async () => {
      text.setAttribute('clickable', '');
      text.setAttribute('disabled', '');
      await wait();

      const click = vi.fn();
      const enter = vi.fn();
      const leave = vi.fn();
      text.addEventListener('click', click);
      text.addEventListener('mouseenter', enter);
      text.addEventListener('mouseleave', leave);

      getText().dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      getText().dispatchEvent(new Event('mouseenter'));
      getText().dispatchEvent(new Event('mouseleave'));

      expect(click).not.toHaveBeenCalled();
      expect(enter).not.toHaveBeenCalled();
      expect(leave).not.toHaveBeenCalled();
    });

    it('Enter 与空格应触发 click', async () => {
      text.setAttribute('clickable', '');
      await wait();

      const handler = vi.fn();
      text.addEventListener('click', handler);

      getText().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      getText().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));

      expect(handler).toHaveBeenCalledTimes(2);
    });

    it('其他按键不应触发 click', async () => {
      text.setAttribute('clickable', '');
      await wait();

      const handler = vi.fn();
      text.addEventListener('click', handler);
      getText().dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));

      expect(handler).not.toHaveBeenCalled();
    });

    it('禁用时键盘不应触发 click', async () => {
      text.setAttribute('clickable', '');
      text.setAttribute('disabled', '');
      await wait();

      const handler = vi.fn();
      text.addEventListener('click', handler);
      getText().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

      expect(handler).not.toHaveBeenCalled();
    });
  });

  describe('实例方法', () => {
    it('setType 应更新主题类', async () => {
      await wait();
      text.setType('warning');
      expect(text.classList.contains('ew-text--warning')).toBe(true);

      text.setType(undefined);
      expect(text.className).toBe('');
    });

    it('setSize 应更新尺寸类', async () => {
      await wait();
      text.setSize('small');
      expect(text.classList.contains('ew-text--small')).toBe(true);
    });

    it('setTruncated 应更新截断类', async () => {
      await wait();
      text.setTruncated(true);
      expect(text.classList.contains('ew-text--truncate')).toBe(true);

      text.setTruncated(false);
      expect(text.classList.contains('ew-text--truncate')).toBe(false);
    });

    it('setLineClamp 应更新行数类', async () => {
      await wait();
      text.setLineClamp(3);
      expect(text.classList.contains('ew-text--line-clamp-3')).toBe(true);

      text.setLineClamp(undefined);
      expect(text.classList.contains('ew-text--line-clamp-3')).toBe(false);
    });

    it('setAlign 应更新对齐类', async () => {
      await wait();
      text.setAlign('center');
      expect(text.classList.contains('ew-text--center')).toBe(true);
    });

    it('setWeight 应更新字重类', async () => {
      await wait();
      text.setWeight('bold');
      expect(text.classList.contains('ew-text--bold')).toBe(true);
    });

    it('setStyle 应更新装饰类', async () => {
      await wait();
      text.setStyle('underline');
      expect(text.classList.contains('ew-text--underline')).toBe(true);
    });

    it('setDisabled 应更新禁用状态', async () => {
      await wait();
      text.setClickable(true);
      text.setDisabled(true);

      const handler = vi.fn();
      text.addEventListener('click', handler);
      getText().dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(text.classList.contains('ew-text--disabled')).toBe(true);
      expect(handler).not.toHaveBeenCalled();
    });

    it('setClickable 应更新可点击状态与 tabindex', async () => {
      await wait();
      text.setClickable(true);
      expect(text.classList.contains('ew-text--clickable')).toBe(true);
      expect(getText().getAttribute('tabindex')).toBe('0');

      text.setClickable(false);
      expect(text.classList.contains('ew-text--clickable')).toBe(false);
      expect(getText().hasAttribute('tabindex')).toBe(false);
    });

    it('setResponsive 应更新响应式类', async () => {
      await wait();
      text.setResponsive(true);
      expect(text.classList.contains('ew-text--responsive')).toBe(true);
    });
  });

  describe('属性声明', () => {
    it('应声明正确的 observedAttributes', () => {
      expect(EwText.observedAttributes).toEqual([
        'type',
        'size',
        'truncated',
        'line-clamp',
        'align',
        'weight',
        'style',
        'disabled',
        'clickable',
        'responsive',
        'tag'
      ]);
    });
  });
});
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwLink } from '../index';

const wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwLink', () => {
  let link: EwLink;
  let host: HTMLElement;

  const getLink = () => link.shadowRoot?.querySelector('.ew-link') as HTMLElement;

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
    link = document.createElement('ew-link') as EwLink;
    host.appendChild(link);
  });

  afterEach(() => {
    host.remove();
  });

  describe('基础渲染', () => {
    it('应该渲染 .ew-link 与默认插槽', async () => {
      link.textContent = '链接文本';
      await wait();

      expect(link.shadowRoot).toBeTruthy();
      expect(getLink()).toBeTruthy();
      expect(getLink().classList.contains('ew-link')).toBe(true);
      expect(link.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(link.textContent).toBe('链接文本');
    });

    it('无 href 时应渲染为 span', async () => {
      await wait();
      expect(getLink().tagName.toLowerCase()).toBe('span');
      expect(getLink().hasAttribute('href')).toBe(false);
    });

    it('有 href 时应渲染为 a 并设置地址', async () => {
      link.setAttribute('href', 'https://example.com');
      await wait();

      expect(getLink().tagName.toLowerCase()).toBe('a');
      expect(getLink().getAttribute('href')).toBe('https://example.com');
    });

    it('动态移除 href 应回退为 span', async () => {
      link.setAttribute('href', '/guide/');
      await wait();
      expect(getLink().tagName.toLowerCase()).toBe('a');

      link.removeAttribute('href');
      await wait();
      expect(getLink().tagName.toLowerCase()).toBe('span');
    });

    it('未设置 type 时不应带有颜色类', async () => {
      await wait();
      expect(getLink().className).toBe('ew-link');
    });
  });

  describe('type 主题色', () => {
    it.each(['primary', 'success', 'warning', 'danger', 'info'])(
      'type=%s 应添加对应样式类',
      async (type) => {
        link.setAttribute('type', type);
        await wait();
        expect(getLink().classList.contains(`ew-link--${type}`)).toBe(true);
      }
    );

    it('切换 type 应替换样式类', async () => {
      link.setAttribute('type', 'primary');
      await wait();
      link.setAttribute('type', 'danger');
      await wait();

      expect(getLink().classList.contains('ew-link--danger')).toBe(true);
      expect(getLink().classList.contains('ew-link--primary')).toBe(false);
    });

    it('移除 type 应清除颜色类', async () => {
      link.setAttribute('type', 'success');
      await wait();
      link.removeAttribute('type');
      await wait();
      expect(getLink().className).toBe('ew-link');
    });
  });

  describe('下划线', () => {
    it('设置 underline 应添加样式类', async () => {
      link.setAttribute('underline', '');
      await wait();
      expect(getLink().classList.contains('ew-link--underline')).toBe(true);
    });

    it('移除 underline 应清除样式类', async () => {
      link.setAttribute('underline', '');
      await wait();
      link.removeAttribute('underline');
      await wait();
      expect(getLink().classList.contains('ew-link--underline')).toBe(false);
    });
  });

  describe('禁用状态', () => {
    it('应添加禁用类与 aria-disabled，并设置 tabindex=-1', async () => {
      link.setAttribute('disabled', '');
      await wait();

      expect(getLink().classList.contains('ew-link--disabled')).toBe(true);
      expect(getLink().getAttribute('aria-disabled')).toBe('true');
      expect(getLink().getAttribute('tabindex')).toBe('-1');
    });

    it('可用状态下应设置 tabindex=0，且无 aria-disabled', async () => {
      await wait();
      expect(getLink().getAttribute('tabindex')).toBe('0');
      expect(getLink().hasAttribute('aria-disabled')).toBe(false);
    });

    it('禁用时不应触发 click 事件', async () => {
      link.setAttribute('disabled', '');
      await wait();

      const handler = vi.fn();
      link.addEventListener('click', handler);
      getLink().dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

      expect(handler).not.toHaveBeenCalled();
    });

    it('禁用时不应触发鼠标事件', async () => {
      link.setAttribute('disabled', '');
      await wait();

      const enter = vi.fn();
      const leave = vi.fn();
      link.addEventListener('mouseenter', enter);
      link.addEventListener('mouseleave', leave);

      getLink().dispatchEvent(new Event('mouseenter'));
      getLink().dispatchEvent(new Event('mouseleave'));

      expect(enter).not.toHaveBeenCalled();
      expect(leave).not.toHaveBeenCalled();
    });

    it('禁用时不应响应键盘事件', async () => {
      link.setAttribute('disabled', '');
      await wait();

      const handler = vi.fn();
      link.addEventListener('click', handler);
      getLink().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

      expect(handler).not.toHaveBeenCalled();
    });

    it('取消禁用后应恢复交互', async () => {
      link.setAttribute('disabled', '');
      await wait();
      link.removeAttribute('disabled');
      await wait();

      const handler = vi.fn();
      link.addEventListener('click', handler);
      getLink().dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

      expect(handler).toHaveBeenCalledTimes(1);
      expect(getLink().classList.contains('ew-link--disabled')).toBe(false);
      expect(getLink().getAttribute('tabindex')).toBe('0');
    });
  });

  describe('target 与外链图标', () => {
    it('默认 target 为 _self', async () => {
      link.setAttribute('href', 'https://example.com');
      await wait();
      expect(getLink().getAttribute('target')).toBe('_self');
    });

    it('target=_blank 时应添加 rel', async () => {
      link.setAttribute('href', 'https://example.com');
      link.setAttribute('target', '_blank');
      await wait();

      expect(getLink().getAttribute('target')).toBe('_blank');
      expect(getLink().getAttribute('rel')).toBe('noopener noreferrer');
    });

    it('target=_blank 时应显示外链图标', async () => {
      link.setAttribute('href', 'https://example.com');
      link.setAttribute('target', '_blank');
      await wait();

      const icon = link.shadowRoot?.querySelector('.ew-link__external');
      expect(icon).toBeTruthy();
      expect(icon?.textContent).toBe('↗');
    });

    it('http 地址即使 target=_self 也显示外链图标', async () => {
      link.setAttribute('href', 'https://example.com');
      await wait();
      expect(link.shadowRoot?.querySelector('.ew-link__external')).toBeTruthy();
    });

    it('内部地址不显示外链图标', async () => {
      link.setAttribute('href', '/guide/');
      await wait();
      expect(link.shadowRoot?.querySelector('.ew-link__external')).toBeFalsy();
    });

    it('无 href 时不显示外链图标', async () => {
      await wait();
      expect(link.shadowRoot?.querySelector('.ew-link__external')).toBeFalsy();
    });
  });

  describe('事件', () => {
    it('点击应触发 click 事件并透传原始事件', async () => {
      await wait();
      const handler = vi.fn();
      link.addEventListener('click', handler);

      const mouseEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
      getLink().dispatchEvent(mouseEvent);

      expect(handler).toHaveBeenCalledTimes(1);
      expect((handler.mock.calls[0][0] as CustomEvent).detail).toBe(mouseEvent);
    });

    it('鼠标移入移出应触发对应事件', async () => {
      await wait();
      const enter = vi.fn();
      const leave = vi.fn();
      link.addEventListener('mouseenter', enter);
      link.addEventListener('mouseleave', leave);

      getLink().dispatchEvent(new Event('mouseenter'));
      getLink().dispatchEvent(new Event('mouseleave'));

      expect(enter).toHaveBeenCalledTimes(1);
      expect(leave).toHaveBeenCalledTimes(1);
    });

    it('按 Enter 应触发 click 事件', async () => {
      await wait();
      const handler = vi.fn();
      link.addEventListener('click', handler);

      getLink().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('按空格应触发 click 事件', async () => {
      await wait();
      const handler = vi.fn();
      link.addEventListener('click', handler);

      getLink().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));

      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('其他按键不应触发 click 事件', async () => {
      await wait();
      const handler = vi.fn();
      link.addEventListener('click', handler);

      getLink().dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));

      expect(handler).not.toHaveBeenCalled();
    });
  });

  describe('公共方法', () => {
    it('focus() 应让内部链接获得焦点', async () => {
      await wait();
      link.focus();
      expect(link.shadowRoot?.activeElement).toBe(getLink());
    });

    it('blur() 应让内部链接失去焦点', async () => {
      await wait();
      link.focus();
      link.blur();
      expect(link.shadowRoot?.activeElement).toBe(null);
    });

    it('禁用时 focus() 不应聚焦', async () => {
      link.setAttribute('disabled', '');
      await wait();

      link.focus();
      expect(link.shadowRoot?.activeElement).toBe(null);
    });
  });

  describe('属性声明', () => {
    it('应声明正确的 observedAttributes', () => {
      expect(EwLink.observedAttributes).toEqual([
        'type',
        'underline',
        'disabled',
        'href',
        'target'
      ]);
    });
  });
});
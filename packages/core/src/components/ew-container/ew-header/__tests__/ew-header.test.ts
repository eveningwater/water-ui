import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwHeader } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwHeader', () => {
  let header: EwHeader;

  beforeEach(async () => {
    header = document.createElement('ew-header') as EwHeader;
    document.body.appendChild(header);
    await tick();
  });

  afterEach(() => {
    if (header && header.parentNode) {
      header.parentNode.removeChild(header);
    }
  });

  const getHeader = () => header.shadowRoot?.querySelector('.ew-header') as HTMLElement;

  describe('基本功能', () => {
    it('应该正确渲染头部组件', () => {
      expect(header.shadowRoot).toBeTruthy();
      expect(getHeader()).toBeTruthy();
    });

    it('应该注入样式与插槽', () => {
      expect(header.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-header');
      expect(header.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该使用 header 标签与正确的类名', () => {
      const element = getHeader();
      expect(element.tagName.toLowerCase()).toBe('header');
      expect(element.classList.contains('ew-header')).toBe(true);
    });
  });

  describe('高度设置', () => {
    it('应该使用默认高度 60px', () => {
      expect(getHeader().style.height).toBe('60px');
      expect(getHeader().style.lineHeight).toBe('60px');
    });

    it('应该支持像素高度', async () => {
      header.setAttribute('height', '80px');
      await tick();
      expect(getHeader().style.height).toBe('80px');
      expect(getHeader().style.lineHeight).toBe('80px');
    });

    it('应该支持数字高度并自动补 px', async () => {
      header.setAttribute('height', '100');
      await tick();
      expect(getHeader().style.height).toBe('100px');
      expect(getHeader().style.lineHeight).toBe('100px');
    });

    it('应该支持百分比高度', async () => {
      header.setAttribute('height', '50%');
      await tick();
      expect(getHeader().style.height).toBe('50%');
    });

    it('应该支持高度属性变更', async () => {
      header.setAttribute('height', '80px');
      await tick();
      header.setAttribute('height', '120px');
      await tick();
      expect(getHeader().style.height).toBe('120px');
    });

    it('移除 height 属性后应该恢复默认高度', async () => {
      header.setAttribute('height', '90px');
      await tick();
      expect(getHeader().style.height).toBe('90px');

      header.removeAttribute('height');
      await tick();
      expect(getHeader().style.height).toBe('60px');
    });
  });

  describe('布局行为', () => {
    it('宿主样式应该包含在容器中的布局规则', () => {
      const styleText = header.shadowRoot?.querySelector('style')?.textContent ?? '';
      expect(styleText).toContain(':host(ew-header)');
      expect(styleText).toContain('flex-shrink: 0');
    });

    it('应该支持内容渲染', () => {
      const content = document.createElement('div');
      content.textContent = '头部内容';
      header.appendChild(content);
      expect(header.children[0].textContent).toBe('头部内容');
    });
  });
});
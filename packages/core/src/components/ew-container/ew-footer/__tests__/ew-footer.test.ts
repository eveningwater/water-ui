import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwFooter } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwFooter', () => {
  let footer: EwFooter;

  beforeEach(async () => {
    footer = document.createElement('ew-footer') as EwFooter;
    document.body.appendChild(footer);
    await tick();
  });

  afterEach(() => {
    if (footer && footer.parentNode) {
      footer.parentNode.removeChild(footer);
    }
  });

  const getFooter = () => footer.shadowRoot?.querySelector('.ew-footer') as HTMLElement;

  describe('基本功能', () => {
    it('应该正确渲染底部组件', () => {
      expect(footer.shadowRoot).toBeTruthy();
      expect(getFooter()).toBeTruthy();
    });

    it('应该注入样式与插槽', () => {
      expect(footer.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-footer');
      expect(footer.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该使用 footer 标签与正确的类名', () => {
      const element = getFooter();
      expect(element.tagName.toLowerCase()).toBe('footer');
      expect(element.classList.contains('ew-footer')).toBe(true);
    });
  });

  describe('高度设置', () => {
    it('应该使用默认高度 60px', () => {
      expect(getFooter().style.height).toBe('60px');
      expect(getFooter().style.lineHeight).toBe('60px');
    });

    it('应该支持像素高度', async () => {
      footer.setAttribute('height', '80px');
      await tick();
      expect(getFooter().style.height).toBe('80px');
      expect(getFooter().style.lineHeight).toBe('80px');
    });

    it('应该支持数字高度并自动补 px', async () => {
      footer.setAttribute('height', '100');
      await tick();
      expect(getFooter().style.height).toBe('100px');
      expect(getFooter().style.lineHeight).toBe('100px');
    });

    it('应该支持百分比高度', async () => {
      footer.setAttribute('height', '40%');
      await tick();
      expect(getFooter().style.height).toBe('40%');
    });

    it('应该支持高度属性变更', async () => {
      footer.setAttribute('height', '64px');
      await tick();
      footer.setAttribute('height', '72px');
      await tick();
      expect(getFooter().style.height).toBe('72px');
    });

    it('移除 height 属性后应该恢复默认高度', async () => {
      footer.setAttribute('height', '90px');
      await tick();
      expect(getFooter().style.height).toBe('90px');

      footer.removeAttribute('height');
      await tick();
      expect(getFooter().style.height).toBe('60px');
    });
  });

  describe('布局行为', () => {
    it('宿主样式应该包含在容器中的布局规则', () => {
      const styleText = footer.shadowRoot?.querySelector('style')?.textContent ?? '';
      expect(styleText).toContain(':host(ew-footer)');
      expect(styleText).toContain('flex-shrink: 0');
    });

    it('应该支持内容渲染', () => {
      const content = document.createElement('div');
      content.textContent = '底部内容';
      footer.appendChild(content);
      expect(footer.children[0].textContent).toBe('底部内容');
    });
  });
});
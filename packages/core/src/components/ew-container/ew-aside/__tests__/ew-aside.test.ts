import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwAside } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwAside', () => {
  let aside: EwAside;

  beforeEach(async () => {
    aside = document.createElement('ew-aside') as EwAside;
    document.body.appendChild(aside);
    await tick();
  });

  afterEach(() => {
    if (aside && aside.parentNode) {
      aside.parentNode.removeChild(aside);
    }
  });

  const getAside = () => aside.shadowRoot?.querySelector('.ew-aside') as HTMLElement;

  describe('基本功能', () => {
    it('应该正确渲染侧边栏组件', () => {
      expect(aside.shadowRoot).toBeTruthy();
      expect(getAside()).toBeTruthy();
    });

    it('应该注入样式与插槽', () => {
      expect(aside.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-aside');
      expect(aside.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该使用 aside 标签与正确的类名', () => {
      const element = getAside();
      expect(element.tagName.toLowerCase()).toBe('aside');
      expect(element.classList.contains('ew-aside')).toBe(true);
    });
  });

  describe('宽度设置', () => {
    it('应该使用默认宽度 200px', () => {
      expect(getAside().style.width).toBe('200px');
    });

    it('应该支持像素宽度', async () => {
      aside.setAttribute('width', '300px');
      await tick();
      expect(getAside().style.width).toBe('300px');
    });

    it('应该支持数字宽度并自动补 px', async () => {
      aside.setAttribute('width', '250');
      await tick();
      expect(getAside().style.width).toBe('250px');
    });

    it('应该支持百分比宽度', async () => {
      aside.setAttribute('width', '20%');
      await tick();
      expect(getAside().style.width).toBe('20%');
    });

    it('应该支持宽度属性变更', async () => {
      aside.setAttribute('width', '240px');
      await tick();
      aside.setAttribute('width', '320px');
      await tick();
      expect(getAside().style.width).toBe('320px');
    });

    it('移除 width 属性后应该恢复默认宽度', async () => {
      aside.setAttribute('width', '280px');
      await tick();
      expect(getAside().style.width).toBe('280px');

      aside.removeAttribute('width');
      await tick();
      expect(getAside().style.width).toBe('200px');
    });
  });

  describe('布局行为', () => {
    it('宿主样式应该包含在容器中的布局规则', () => {
      const styleText = aside.shadowRoot?.querySelector('style')?.textContent ?? '';
      expect(styleText).toContain(':host(ew-aside)');
      expect(styleText).toContain('flex-shrink: 0');
    });

    it('应该支持内容渲染', () => {
      const content = document.createElement('div');
      content.textContent = '侧边栏内容';
      aside.appendChild(content);
      expect(aside.children[0].textContent).toBe('侧边栏内容');
    });
  });
});
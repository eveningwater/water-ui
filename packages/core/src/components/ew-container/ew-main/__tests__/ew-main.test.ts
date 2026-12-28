import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwMain } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwMain', () => {
  let main: EwMain;

  beforeEach(async () => {
    main = document.createElement('ew-main') as EwMain;
    document.body.appendChild(main);
    await tick();
  });

  afterEach(() => {
    if (main && main.parentNode) {
      main.parentNode.removeChild(main);
    }
  });

  const getMain = () => main.shadowRoot?.querySelector('.ew-main') as HTMLElement;

  describe('基本功能', () => {
    it('应该正确渲染主内容区组件', () => {
      expect(main.shadowRoot).toBeTruthy();
      expect(getMain()).toBeTruthy();
    });

    it('应该注入样式与插槽', () => {
      expect(main.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-main');
      expect(main.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该使用 main 标签与正确的类名', () => {
      const element = getMain();
      expect(element.tagName.toLowerCase()).toBe('main');
      expect(element.classList.contains('ew-main')).toBe(true);
    });
  });

  describe('布局行为', () => {
    it('宿主样式应该占满剩余空间', () => {
      const styleText = main.shadowRoot?.querySelector('style')?.textContent ?? '';
      expect(styleText).toContain(':host(ew-main)');
      expect(styleText).toContain('flex: 1');
    });

    it('内容区不应该被固定尺寸限制', () => {
      const element = getMain();
      expect(element.style.height).toBe('');
      expect(element.style.width).toBe('');
    });

    it('应该支持内容渲染', () => {
      const content = document.createElement('div');
      content.textContent = '测试内容';
      main.appendChild(content);

      expect(main.children).toHaveLength(1);
      expect(main.children[0].textContent).toBe('测试内容');
    });

    it('应该支持多个子节点', () => {
      main.appendChild(document.createElement('div'));
      main.appendChild(document.createElement('span'));
      expect(main.children).toHaveLength(2);
    });
  });
});
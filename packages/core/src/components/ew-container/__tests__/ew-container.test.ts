import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwContainer } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwContainer', () => {
  let container: EwContainer;

  beforeEach(async () => {
    container = document.createElement('ew-container') as EwContainer;
    document.body.appendChild(container);
    await tick();
  });

  afterEach(() => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  describe('基本功能', () => {
    it('应该正确渲染容器组件', () => {
      expect(container.shadowRoot).toBeTruthy();
      expect(container.shadowRoot?.querySelector('.ew-container')).toBeTruthy();
    });

    it('应该注入容器样式与插槽', () => {
      expect(container.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-container');
      expect(container.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('样式应该包含子组件宿主布局规则', () => {
      const styleText = container.shadowRoot?.querySelector('style')?.textContent ?? '';
      expect(styleText).toContain(':host(ew-main)');
      expect(styleText).toContain(':host(ew-header)');
      expect(styleText).toContain(':host(ew-aside)');
      expect(styleText).toContain(':host(ew-footer)');
    });
  });

  describe('方向控制', () => {
    it('默认方向应该为水平', () => {
      const element = container.shadowRoot?.querySelector('.ew-container');
      expect(element?.classList.contains('ew-container--vertical')).toBe(false);
    });

    it('应该支持 horizontal 方向', async () => {
      container.setAttribute('direction', 'horizontal');
      await tick();
      const element = container.shadowRoot?.querySelector('.ew-container');
      expect(element?.classList.contains('ew-container--vertical')).toBe(false);
    });

    it('应该支持 vertical 方向', async () => {
      container.setAttribute('direction', 'vertical');
      await tick();
      const element = container.shadowRoot?.querySelector('.ew-container');
      expect(element?.classList.contains('ew-container--vertical')).toBe(true);
    });

    it('应该支持方向切换', async () => {
      container.setAttribute('direction', 'vertical');
      await tick();
      expect(
        container.shadowRoot?.querySelector('.ew-container')?.classList.contains('ew-container--vertical')
      ).toBe(true);

      container.setAttribute('direction', 'horizontal');
      await tick();
      expect(
        container.shadowRoot?.querySelector('.ew-container')?.classList.contains('ew-container--vertical')
      ).toBe(false);
    });

    it('非法方向值应该回退为水平布局', async () => {
      container.setAttribute('direction', 'diagonal');
      await tick();
      const element = container.shadowRoot?.querySelector('.ew-container');
      expect(element?.classList.contains('ew-container--vertical')).toBe(false);
    });

    it('移除 direction 属性后应该恢复默认方向', async () => {
      container.setAttribute('direction', 'vertical');
      await tick();
      container.removeAttribute('direction');
      await tick();
      const element = container.shadowRoot?.querySelector('.ew-container');
      expect(element?.classList.contains('ew-container--vertical')).toBe(false);
    });
  });

  describe('布局功能', () => {
    it('应该支持子组件组合', async () => {
      const header = document.createElement('ew-header');
      const aside = document.createElement('ew-aside');
      const main = document.createElement('ew-main');
      const footer = document.createElement('ew-footer');

      container.appendChild(header);
      container.appendChild(aside);
      container.appendChild(main);
      container.appendChild(footer);
      await tick();

      expect(container.children).toHaveLength(4);
      expect(container.children[0].tagName).toBe('EW-HEADER');
      expect(container.children[1].tagName).toBe('EW-ASIDE');
      expect(container.children[2].tagName).toBe('EW-MAIN');
      expect(container.children[3].tagName).toBe('EW-FOOTER');
    });

    it('应该支持嵌套容器', async () => {
      const inner = document.createElement('ew-container');
      inner.setAttribute('direction', 'vertical');
      container.appendChild(inner);
      await tick();

      expect(container.querySelector('ew-container')).toBe(inner);
      expect(
        inner.shadowRoot?.querySelector('.ew-container')?.classList.contains('ew-container--vertical')
      ).toBe(true);
    });

    it('应该正确投影默认插槽内容', async () => {
      const content = document.createElement('div');
      content.textContent = '容器内容';
      container.appendChild(content);
      await tick();

      expect(container.children[0].textContent).toBe('容器内容');
    });
  });

  describe('静态属性', () => {
    it('应该包含全部子组件静态属性', () => {
      expect(typeof EwContainer.EwHeader).toBe('function');
      expect(typeof EwContainer.EwAside).toBe('function');
      expect(typeof EwContainer.EwMain).toBe('function');
      expect(typeof EwContainer.EwFooter).toBe('function');
    });

    it('静态属性应该指向已注册的自定义元素', () => {
      expect(EwContainer.EwHeader).toBe(customElements.get('ew-header'));
      expect(EwContainer.EwAside).toBe(customElements.get('ew-aside'));
      expect(EwContainer.EwMain).toBe(customElements.get('ew-main'));
      expect(EwContainer.EwFooter).toBe(customElements.get('ew-footer'));
    });
  });
});
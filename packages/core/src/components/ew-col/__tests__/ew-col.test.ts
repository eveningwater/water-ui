import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwCol } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwCol', () => {
  let col: EwCol;

  beforeEach(async () => {
    col = document.createElement('ew-col') as EwCol;
    document.body.appendChild(col);
    await tick();
  });

  afterEach(() => {
    if (col && col.parentNode) {
      col.parentNode.removeChild(col);
    }
  });

  const getCol = () => col.shadowRoot?.querySelector('.ew-col') as HTMLElement;

  describe('基本功能', () => {
    it('应该正确渲染列组件', () => {
      expect(col.shadowRoot).toBeTruthy();
      expect(getCol()).toBeTruthy();
    });

    it('应该注入样式与插槽', () => {
      expect(col.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-col');
      expect(col.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('默认 span 应该为 24', () => {
      expect(col.classList.contains('ew-col-24')).toBe(true);
    });

    it('应该支持内容渲染', () => {
      const content = document.createElement('div');
      content.textContent = '测试内容';
      col.appendChild(content);

      expect(col.children).toHaveLength(1);
      expect(col.children[0].textContent).toBe('测试内容');
    });
  });

  describe('基础栅格', () => {
    it('应该设置 span 属性', async () => {
      col.setAttribute('span', '6');
      await tick();
      expect(col.classList.contains('ew-col-6')).toBe(true);
      expect(col.classList.contains('ew-col-24')).toBe(false);
    });

    it('应该支持不同的 span 值', async () => {
      for (const span of [1, 6, 12, 24]) {
        col.setAttribute('span', String(span));
        await tick();
        expect(col.classList.contains(`ew-col-${span}`)).toBe(true);
      }
    });

    it('span="0" 应该生成隐藏类', async () => {
      col.setAttribute('span', '0');
      await tick();
      expect(col.classList.contains('ew-col-0')).toBe(true);
    });

    it('无效 span 应该回退为 24', async () => {
      col.setAttribute('span', 'invalid');
      await tick();
      expect(col.classList.contains('ew-col-24')).toBe(true);
    });

    it('移除 span 后应该恢复默认 24', async () => {
      col.setAttribute('span', '8');
      await tick();
      expect(col.classList.contains('ew-col-8')).toBe(true);

      col.removeAttribute('span');
      await tick();
      expect(col.classList.contains('ew-col-24')).toBe(true);
    });
  });

  describe('偏移与推拉', () => {
    it('应该设置 offset 属性', async () => {
      col.setAttribute('offset', '3');
      await tick();
      expect(col.classList.contains('ew-col-offset-3')).toBe(true);
    });

    it('非法 offset 不应该生成类名', async () => {
      col.setAttribute('offset', 'invalid');
      await tick();
      expect(col.classList.contains('ew-col-offset-NaN')).toBe(false);
    });

    it('应该设置 push 与 pull 属性', async () => {
      col.setAttribute('push', '2');
      col.setAttribute('pull', '1');
      await tick();
      expect(col.classList.contains('ew-col-push-2')).toBe(true);
      expect(col.classList.contains('ew-col-pull-1')).toBe(true);
    });

    it('非法 push / pull 不应该生成类名', async () => {
      col.setAttribute('push', 'invalid');
      col.setAttribute('pull', 'invalid');
      await tick();
      expect(col.classList.contains('ew-col-push-NaN')).toBe(false);
      expect(col.classList.contains('ew-col-pull-NaN')).toBe(false);
    });

    it('移除推拉偏移属性后应该移除对应类名', async () => {
      col.setAttribute('offset', '3');
      col.setAttribute('push', '2');
      col.setAttribute('pull', '1');
      await tick();

      col.removeAttribute('offset');
      col.removeAttribute('push');
      col.removeAttribute('pull');
      await tick();

      expect(col.classList.contains('ew-col-offset-3')).toBe(false);
      expect(col.classList.contains('ew-col-push-2')).toBe(false);
      expect(col.classList.contains('ew-col-pull-1')).toBe(false);
    });
  });

  describe('响应式设置', () => {
    it.each([
      ['xs', 12, 'ew-col-xs-12'],
      ['sm', 8, 'ew-col-sm-8'],
      ['md', 6, 'ew-col-md-6'],
      ['lg', 4, 'ew-col-lg-4'],
      ['xl', 3, 'ew-col-xl-3']
    ])('应该支持 %s 数字配置', async (name, value, className) => {
      col.setAttribute(name, String(value));
      await tick();
      expect(col.classList.contains(className)).toBe(true);
    });

    it('应该支持对象格式的 span 配置', async () => {
      col.setAttribute('xs', '{"span":24}');
      col.setAttribute('md', '{"span":8}');
      await tick();
      expect(col.classList.contains('ew-col-xs-24')).toBe(true);
      expect(col.classList.contains('ew-col-md-8')).toBe(true);
    });

    it('应该支持对象格式的 offset / push / pull 配置', async () => {
      col.setAttribute('md', '{"span":8,"offset":4,"push":2,"pull":1}');
      await tick();
      expect(col.classList.contains('ew-col-md-8')).toBe(true);
      expect(col.classList.contains('ew-col-md-offset-4')).toBe(true);
      expect(col.classList.contains('ew-col-md-push-2')).toBe(true);
      expect(col.classList.contains('ew-col-md-pull-1')).toBe(true);
    });

    it('无效响应式值不应该生成类名', async () => {
      col.setAttribute('xs', 'invalid');
      await tick();
      expect(col.classList.contains('ew-col-xs-0')).toBe(false);
      expect(Array.from(col.classList).some((name) => name.startsWith('ew-col-xs-'))).toBe(false);
    });

    it('移除响应式属性后应该移除对应类名', async () => {
      col.setAttribute('xs', '12');
      col.setAttribute('sm', '8');
      await tick();

      col.removeAttribute('xs');
      col.removeAttribute('sm');
      await tick();

      expect(col.classList.contains('ew-col-xs-12')).toBe(false);
      expect(col.classList.contains('ew-col-sm-8')).toBe(false);
    });
  });

  describe('标签设置', () => {
    it('应该使用默认 div 标签', () => {
      expect(getCol().tagName.toLowerCase()).toBe('div');
    });

    it('应该使用自定义标签', async () => {
      col.setAttribute('tag', 'article');
      await tick();
      expect(getCol().tagName.toLowerCase()).toBe('article');
    });
  });

  describe('间距继承', () => {
    it('列应该继承父级行的间距变量', async () => {
      const row = document.createElement('ew-row');
      row.setAttribute('gutter', '16');
      document.body.appendChild(row);
      await tick();

      row.appendChild(col);
      await tick();

      expect(row.style.getPropertyValue('--ew-row-gutter')).toBe('16px');
      // 列不在自身上写死间距，避免行间距变更后残留旧值
      expect(col.style.getPropertyValue('--ew-row-gutter')).toBe('');

      row.remove();
    });
  });

  describe('组合使用', () => {
    it('应该支持多个属性组合', async () => {
      col.setAttribute('span', '6');
      col.setAttribute('offset', '3');
      col.setAttribute('push', '1');
      col.setAttribute('pull', '1');
      col.setAttribute('xs', '12');
      col.setAttribute('sm', '8');
      await tick();

      ['ew-col-6', 'ew-col-offset-3', 'ew-col-push-1', 'ew-col-pull-1', 'ew-col-xs-12', 'ew-col-sm-8'].forEach(
        (className) => expect(col.classList.contains(className)).toBe(true)
      );
    });
  });
});
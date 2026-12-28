import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwRow } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwRow', () => {
  let row: EwRow;

  beforeEach(async () => {
    row = document.createElement('ew-row') as EwRow;
    document.body.appendChild(row);
    await tick();
  });

  afterEach(() => {
    if (row && row.parentNode) {
      row.parentNode.removeChild(row);
    }
  });

  const getRow = () => row.shadowRoot?.querySelector('.ew-row') as HTMLElement;

  describe('基本功能', () => {
    it('应该正确渲染行组件', () => {
      expect(row.shadowRoot).toBeTruthy();
      expect(getRow()).toBeTruthy();
    });

    it('应该注入样式与插槽', () => {
      expect(row.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-row');
      expect(row.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该应用 ew-row 类名', () => {
      expect(row.classList.contains('ew-row')).toBe(true);
    });

    it('默认间距应该为 0', () => {
      expect(row.style.getPropertyValue('--ew-row-gutter')).toBe('0px');
    });
  });

  describe('间距设置', () => {
    it('应该设置自定义间距', async () => {
      row.setAttribute('gutter', '20');
      await tick();
      expect(row.style.getPropertyValue('--ew-row-gutter')).toBe('20px');
    });

    it('应该同步设置响应式间距变量', async () => {
      row.setAttribute('gutter', '24');
      await tick();

      ['--ew-row-gutter-xs', '--ew-row-gutter-sm', '--ew-row-gutter-md', '--ew-row-gutter-lg', '--ew-row-gutter-xl'].forEach(
        (name) => expect(row.style.getPropertyValue(name)).toBe('24px')
      );
    });

    it('应该把间距变量同步到内部行元素', async () => {
      row.setAttribute('gutter', '16');
      await tick();
      expect(getRow().style.getPropertyValue('--ew-row-gutter')).toBe('16px');
    });

    it('应该处理无效间距值', async () => {
      row.setAttribute('gutter', 'invalid');
      await tick();
      expect(row.style.getPropertyValue('--ew-row-gutter')).toBe('0px');
    });

    it('gutter="0" 时应该保持 0 间距', async () => {
      row.setAttribute('gutter', '0');
      await tick();
      expect(row.style.getPropertyValue('--ew-row-gutter')).toBe('0px');
    });
  });

  describe('布局类型', () => {
    it('应该设置 flex 布局', async () => {
      row.setAttribute('type', 'flex');
      await tick();
      expect(row.classList.contains('ew-row--flex')).toBe(true);
      expect(getRow().classList.contains('ew-row--flex')).toBe(true);
    });

    it('移除 type 属性后应该取消 flex 布局', async () => {
      row.setAttribute('type', 'flex');
      await tick();
      row.removeAttribute('type');
      await tick();
      expect(row.classList.contains('ew-row--flex')).toBe(false);
    });
  });

  describe('对齐方式', () => {
    it.each([
      ['start', 'ew-row--justify-start'],
      ['end', 'ew-row--justify-end'],
      ['center', 'ew-row--justify-center'],
      ['space-around', 'ew-row--justify-space-around'],
      ['space-between', 'ew-row--justify-space-between']
    ])('应该支持 justify="%s"', async (value, className) => {
      row.setAttribute('justify', value);
      await tick();
      expect(row.classList.contains(className)).toBe(true);
    });

    it.each([
      ['top', 'ew-row--align-top'],
      ['middle', 'ew-row--align-middle'],
      ['bottom', 'ew-row--align-bottom']
    ])('应该支持 align="%s"', async (value, className) => {
      row.setAttribute('align', value);
      await tick();
      expect(row.classList.contains(className)).toBe(true);
    });

    it('移除对齐属性后应该移除对应类名', async () => {
      row.setAttribute('justify', 'center');
      row.setAttribute('align', 'middle');
      await tick();

      row.removeAttribute('justify');
      row.removeAttribute('align');
      await tick();

      expect(row.classList.contains('ew-row--justify-center')).toBe(false);
      expect(row.classList.contains('ew-row--align-middle')).toBe(false);
    });
  });

  describe('标签设置', () => {
    it('应该使用默认 div 标签', () => {
      expect(getRow().tagName.toLowerCase()).toBe('div');
    });

    it('应该使用自定义标签', async () => {
      row.setAttribute('tag', 'section');
      await tick();
      expect(getRow().tagName.toLowerCase()).toBe('section');
    });

    it('切换标签后应该重新渲染', async () => {
      row.setAttribute('tag', 'section');
      await tick();
      row.setAttribute('tag', 'div');
      await tick();
      expect(getRow().tagName.toLowerCase()).toBe('div');
    });
  });

  describe('组合与布局', () => {
    it('应该支持多个属性组合', async () => {
      row.setAttribute('gutter', '16');
      row.setAttribute('type', 'flex');
      row.setAttribute('justify', 'center');
      row.setAttribute('align', 'middle');
      await tick();

      expect(row.style.getPropertyValue('--ew-row-gutter')).toBe('16px');
      expect(row.classList.contains('ew-row--flex')).toBe(true);
      expect(row.classList.contains('ew-row--justify-center')).toBe(true);
      expect(row.classList.contains('ew-row--align-middle')).toBe(true);
    });

    it('应该支持子组件布局', async () => {
      const col1 = document.createElement('ew-col');
      const col2 = document.createElement('ew-col');
      row.appendChild(col1);
      row.appendChild(col2);
      await tick();

      expect(row.children).toHaveLength(2);
      expect(row.children[0].tagName).toBe('EW-COL');
      expect(row.children[1].tagName).toBe('EW-COL');
    });
  });
});
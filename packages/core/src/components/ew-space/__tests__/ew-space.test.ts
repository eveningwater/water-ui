import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwSpace } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwSpace', () => {
  let space: EwSpace;

  beforeEach(async () => {
    space = document.createElement('ew-space') as EwSpace;
    document.body.appendChild(space);
    await tick();
  });

  afterEach(() => {
    if (space && space.parentNode) {
      space.parentNode.removeChild(space);
    }
  });

  const getSpace = () => space.shadowRoot?.querySelector('.ew-space') as HTMLElement;

  const appendItems = async (count = 3) => {
    for (let index = 0; index < count; index += 1) {
      const item = document.createElement('span');
      item.textContent = `item-${index}`;
      space.appendChild(item);
    }
    await tick();
  };

  describe('基础功能', () => {
    it('应该正确渲染', () => {
      expect(space.shadowRoot).toBeTruthy();
      expect(getSpace()).toBeTruthy();
    });

    it('应该注入样式与插槽', () => {
      const styleText = space.shadowRoot?.querySelector('style')?.textContent ?? '';
      expect(styleText).toContain('.ew-space');
      expect(space.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该包含填充与间隔元素的样式', () => {
      const styleText = space.shadowRoot?.querySelector('style')?.textContent ?? '';
      expect(styleText).toContain('::slotted');
      expect(styleText).toContain('--ew-space-gap-x');
      expect(styleText).toContain('.ew-space__spacer');
    });

    it('应该使用默认类名与标签', () => {
      const element = getSpace();
      expect(element.classList.contains('ew-space--horizontal')).toBe(true);
      expect(element.classList.contains('ew-space--start')).toBe(true);
      expect(element.classList.contains('ew-space--default')).toBe(true);
      expect(element.tagName.toLowerCase()).toBe('div');
    });

    it('应该包含 EwSpaceItem 静态属性', () => {
      expect(typeof EwSpace.ewSpaceItem).toBe('function');
      expect(EwSpace.ewSpaceItem).toBe(customElements.get('ew-space-item'));
    });
  });

  describe('间距设置', () => {
    it.each([
      ['small', 'ew-space--small'],
      ['default', 'ew-space--default'],
      ['large', 'ew-space--large']
    ])('应该支持预设尺寸 %s', async (size, className) => {
      space.setAttribute('size', size);
      await tick();
      expect(getSpace().classList.contains(className)).toBe(true);
    });

    it('应该支持数字间距', async () => {
      space.setAttribute('size', '20');
      await tick();
      expect(getSpace().classList.contains('ew-space--custom')).toBe(true);
      expect(getSpace().style.getPropertyValue('--ew-space-gap')).toBe('20px');
    });

    it('数字 0 应该生成 0px 间距', async () => {
      space.setAttribute('size', '0');
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-gap')).toBe('0px');
    });

    it('应该支持水平与垂直分别设置', async () => {
      space.setAttribute('size', '10,20');
      await tick();
      const element = getSpace();
      expect(element.classList.contains('ew-space--custom')).toBe(true);
      expect(element.style.getPropertyValue('--ew-space-gap-x')).toBe('10px');
      expect(element.style.getPropertyValue('--ew-space-gap-y')).toBe('20px');
    });

    it('带空格的数组尺寸应该正确解析', async () => {
      space.setAttribute('size', '10, 20');
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-gap-x')).toBe('10px');
      expect(getSpace().style.getPropertyValue('--ew-space-gap-y')).toBe('20px');
    });

    it('无效间距应该回退为默认值', async () => {
      space.setAttribute('size', 'invalid');
      await tick();
      expect(getSpace().classList.contains('ew-space--default')).toBe(true);
    });

    it('移除 size 后应该恢复默认间距', async () => {
      space.setAttribute('size', '18');
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-gap')).toBe('18px');

      space.removeAttribute('size');
      await tick();
      const element = getSpace();
      expect(element.classList.contains('ew-space--default')).toBe(true);
      expect(element.style.getPropertyValue('--ew-space-gap')).toBe('');
    });
  });

  describe('方向与对齐', () => {
    it('应该支持垂直方向', async () => {
      space.setAttribute('direction', 'vertical');
      await tick();
      expect(getSpace().classList.contains('ew-space--vertical')).toBe(true);
    });

    it('非法方向应该回退为水平', async () => {
      space.setAttribute('direction', 'diagonal');
      await tick();
      const element = getSpace();
      expect(element.classList.contains('ew-space--horizontal')).toBe(true);
      expect(element.classList.contains('ew-space--diagonal')).toBe(false);
    });

    it('移除 direction 后应该恢复水平方向', async () => {
      space.setAttribute('direction', 'vertical');
      await tick();
      space.removeAttribute('direction');
      await tick();
      expect(getSpace().classList.contains('ew-space--horizontal')).toBe(true);
    });

    it.each(['start', 'end', 'center', 'baseline', 'stretch'])('应该支持 alignment="%s"', async (alignment) => {
      space.setAttribute('alignment', alignment);
      await tick();
      expect(getSpace().classList.contains(`ew-space--${alignment}`)).toBe(true);
    });

    it('非法对齐方式应该回退为 start', async () => {
      space.setAttribute('alignment', 'space-between');
      await tick();
      const element = getSpace();
      expect(element.classList.contains('ew-space--start')).toBe(true);
      expect(element.classList.contains('ew-space--space-between')).toBe(false);
    });
  });

  describe('换行与填充', () => {
    it('应该支持 wrap', async () => {
      space.setAttribute('wrap', '');
      await tick();
      expect(getSpace().classList.contains('ew-space--wrap')).toBe(true);
    });

    it('应该支持 fill', async () => {
      space.setAttribute('fill', '');
      await tick();
      expect(getSpace().classList.contains('ew-space--fill')).toBe(true);
      expect(space.hasAttribute('fill')).toBe(true);
    });

    it('应该支持 fill-ratio', async () => {
      space.setAttribute('fill-ratio', '0.5');
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-fill-ratio')).toBe('0.5');
    });

    it('非法 fill-ratio 不应该设置变量', async () => {
      space.setAttribute('fill-ratio', 'invalid');
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-fill-ratio')).toBe('');
    });

    it('移除 wrap / fill 后应该移除对应类名', async () => {
      space.setAttribute('wrap', '');
      space.setAttribute('fill', '');
      await tick();

      space.removeAttribute('wrap');
      space.removeAttribute('fill');
      await tick();

      expect(getSpace().classList.contains('ew-space--wrap')).toBe(false);
      expect(getSpace().classList.contains('ew-space--fill')).toBe(false);
    });
  });

  describe('标签设置', () => {
    it('应该使用自定义标签', async () => {
      space.setAttribute('tag', 'span');
      await tick();
      expect(getSpace().tagName.toLowerCase()).toBe('span');
    });

    it('切换标签后应该重新渲染', async () => {
      space.setAttribute('tag', 'section');
      await tick();
      expect(getSpace().tagName.toLowerCase()).toBe('section');

      space.setAttribute('tag', 'div');
      await tick();
      expect(getSpace().tagName.toLowerCase()).toBe('div');
    });
  });

  describe('自定义间隔元素', () => {
    const getSpacers = () => Array.from(space.querySelectorAll('[data-ew-space-spacer]')) as HTMLElement[];

    it('应该在子元素之间插入间隔元素', async () => {
      space.setAttribute('spacer', '|');
      await appendItems(3);

      expect(space.children).toHaveLength(5);
      expect(getSpacers()).toHaveLength(2);
      expect(getSpacers()[0].textContent).toBe('|');
      expect(space.children[1]).toBe(getSpacers()[0]);
    });

    it('单个子元素不应该插入间隔元素', async () => {
      space.setAttribute('spacer', '|');
      await appendItems(1);
      expect(getSpacers()).toHaveLength(0);
    });

    it('子元素增加后应该同步间隔元素数量', async () => {
      space.setAttribute('spacer', '-');
      await appendItems(2);
      expect(getSpacers()).toHaveLength(1);

      await appendItems(1);
      expect(getSpacers()).toHaveLength(2);
    });

    it('spacer 内容变化后应该更新间隔元素', async () => {
      space.setAttribute('spacer', '|');
      await appendItems(2);
      expect(getSpacers()[0].textContent).toBe('|');

      space.setAttribute('spacer', '/');
      await tick();
      expect(getSpacers()).toHaveLength(1);
      expect(getSpacers()[0].textContent).toBe('/');
    });

    it('移除 spacer 后应该移除全部间隔元素', async () => {
      space.setAttribute('spacer', '|');
      await appendItems(3);
      expect(getSpacers()).toHaveLength(2);

      space.removeAttribute('spacer');
      await tick();
      expect(getSpacers()).toHaveLength(0);
      expect(space.children).toHaveLength(3);
    });

    it('组件移除时应该清理间隔元素', async () => {
      space.setAttribute('spacer', '|');
      await appendItems(3);
      expect(getSpacers()).toHaveLength(2);

      space.remove();
      expect(space.querySelectorAll('[data-ew-space-spacer]')).toHaveLength(0);
      expect(space.children).toHaveLength(3);
    });
  });

  describe('公共方法', () => {
    it('setDirection 应该生效并同步属性', async () => {
      space.setDirection('vertical');
      await tick();
      expect(getSpace().classList.contains('ew-space--vertical')).toBe(true);
      expect(space.getAttribute('direction')).toBe('vertical');
    });

    it('setAlignment 应该生效并同步属性', async () => {
      space.setAlignment('center');
      await tick();
      expect(getSpace().classList.contains('ew-space--center')).toBe(true);
      expect(space.getAttribute('alignment')).toBe('center');
    });

    it('setSize 应该支持预设与数字', async () => {
      space.setSize('large');
      await tick();
      expect(getSpace().classList.contains('ew-space--large')).toBe(true);

      space.setSize(30);
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-gap')).toBe('30px');
    });

    it('setSize 应该支持数组', async () => {
      space.setSize([15, 25]);
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-gap-x')).toBe('15px');
      expect(getSpace().style.getPropertyValue('--ew-space-gap-y')).toBe('25px');
      expect(space.getAttribute('size')).toBe('15,25');
    });

    it('setWrap 与 setFill 应该同步属性', async () => {
      space.setWrap(true);
      space.setFill(true);
      await tick();
      expect(space.hasAttribute('wrap')).toBe(true);
      expect(space.hasAttribute('fill')).toBe(true);

      space.setWrap(false);
      space.setFill(false);
      await tick();
      expect(space.hasAttribute('wrap')).toBe(false);
      expect(space.hasAttribute('fill')).toBe(false);
    });

    it('setFillRatio 应该生效并同步属性', async () => {
      space.setFillRatio(0.7);
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-fill-ratio')).toBe('0.7');
      expect(space.getAttribute('fill-ratio')).toBe('0.7');
    });

    it('setSpacer 应该插入间隔元素', async () => {
      await appendItems(3);
      space.setSpacer('|');
      await tick();
      expect(space.querySelectorAll('[data-ew-space-spacer]')).toHaveLength(2);
      expect(space.getAttribute('spacer')).toBe('|');
    });

    it('方法设置的状态不应该被其他属性变更覆盖', async () => {
      space.setSize(20);
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-gap')).toBe('20px');

      space.setAttribute('wrap', '');
      await tick();
      expect(getSpace().style.getPropertyValue('--ew-space-gap')).toBe('20px');
    });
  });

  describe('组合使用', () => {
    it('应该支持多个属性组合', async () => {
      space.setAttribute('direction', 'vertical');
      space.setAttribute('alignment', 'center');
      space.setAttribute('size', 'large');
      space.setAttribute('wrap', '');
      space.setAttribute('fill', '');
      await tick();

      const element = getSpace();
      expect(element.classList.contains('ew-space--vertical')).toBe(true);
      expect(element.classList.contains('ew-space--center')).toBe(true);
      expect(element.classList.contains('ew-space--large')).toBe(true);
      expect(element.classList.contains('ew-space--wrap')).toBe(true);
      expect(element.classList.contains('ew-space--fill')).toBe(true);
    });
  });
});
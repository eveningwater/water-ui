import { describe, it, expect, afterEach } from 'vitest';
import { EwDivider } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createDivider = async (
  attrs: Record<string, string> = {},
  text = ''
): Promise<EwDivider> => {
  const divider = document.createElement('ew-divider') as EwDivider;
  Object.entries(attrs).forEach(([name, value]) => divider.setAttribute(name, value));
  if (text) divider.textContent = text;
  document.body.appendChild(divider);
  await tick();
  return divider;
};

const getRoot = (divider: EwDivider) =>
  divider.shadowRoot?.querySelector('.ew-divider') as HTMLElement;
const getLines = (divider: EwDivider) =>
  divider.shadowRoot?.querySelectorAll('.ew-divider__line') as NodeListOf<HTMLElement>;
const getText = (divider: EwDivider) =>
  divider.shadowRoot?.querySelector('.ew-divider__text') as HTMLElement;

describe('EwDivider', () => {
  let divider: EwDivider | null = null;

  afterEach(() => {
    if (divider && divider.parentNode) divider.parentNode.removeChild(divider);
    divider = null;
  });

  describe('基础渲染', () => {
    it('应该渲染分割线容器与插槽', async () => {
      divider = await createDivider();

      expect(getRoot(divider)).toBeTruthy();
      expect(getRoot(divider).getAttribute('role')).toBe('separator');
      expect(divider.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(divider.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-divider');
    });

    it('默认水平方向与居中文字', async () => {
      divider = await createDivider();

      expect(getRoot(divider).classList.contains('ew-divider--horizontal')).toBe(true);
      expect(getRoot(divider).classList.contains('ew-divider--center')).toBe(true);
      expect(getRoot(divider).getAttribute('aria-orientation')).toBe('horizontal');
    });

    it('没有文字时不展示线段与文字容器', async () => {
      divider = await createDivider();

      expect(getRoot(divider).classList.contains('ew-divider--with-text')).toBe(false);
    });

    it('垂直方向应该切换类名与无障碍属性', async () => {
      divider = await createDivider({ direction: 'vertical' });

      expect(getRoot(divider).classList.contains('ew-divider--vertical')).toBe(true);
      expect(getRoot(divider).getAttribute('aria-orientation')).toBe('vertical');
      expect(divider.classList.contains('ew-divider-vertical-host')).toBe(true);
    });

    it('垂直方向不展示文字内容', async () => {
      divider = await createDivider({ direction: 'vertical' }, '分隔');

      expect(getRoot(divider).classList.contains('ew-divider--with-text')).toBe(false);
    });

    it.each(['left', 'right', 'center'])('应该支持 content-position=%s', async (position) => {
      divider = await createDivider({ 'content-position': position });

      expect(getRoot(divider).classList.contains(`ew-divider--${position}`)).toBe(true);
    });

    it('非法文字位置回退为 center', async () => {
      divider = await createDivider({ 'content-position': 'unknown' });

      expect(getRoot(divider).classList.contains('ew-divider--center')).toBe(true);
    });

    it('默认线条样式为 solid', async () => {
      divider = await createDivider();

      expect(getRoot(divider).style.getPropertyValue('--ew-divider-style')).toBe('solid');
    });

    it('border-style 应该写入线条样式变量', async () => {
      divider = await createDivider({ 'border-style': 'dashed' });

      expect(getRoot(divider).style.getPropertyValue('--ew-divider-style')).toBe('dashed');
    });

    it('属性变化后视图同步更新', async () => {
      divider = await createDivider();

      divider.setAttribute('direction', 'vertical');
      divider.setAttribute('border-style', 'dotted');
      await tick();

      expect(getRoot(divider).classList.contains('ew-divider--vertical')).toBe(true);
      expect(getRoot(divider).style.getPropertyValue('--ew-divider-style')).toBe('dotted');
    });
  });

  describe('带文字', () => {
    it('有文字时展示线段与文字容器', async () => {
      divider = await createDivider({}, '分割线文字');
      await tick();

      expect(getRoot(divider).classList.contains('ew-divider--with-text')).toBe(true);
      expect(getLines(divider)).toHaveLength(2);
      expect(getText(divider)).toBeTruthy();
      expect(divider.textContent).toContain('分割线文字');
    });

    it('文字为空白时不算带文字', async () => {
      divider = await createDivider({}, '   ');

      expect(getRoot(divider).classList.contains('ew-divider--with-text')).toBe(false);
    });

    it('文字被移除后回到纯线条模式', async () => {
      divider = await createDivider({}, '临时文字');
      await tick();

      divider.textContent = '';
      await tick();

      expect(getRoot(divider).classList.contains('ew-divider--with-text')).toBe(false);
    });
  });

  describe('静态属性', () => {
    it('应该注册 ew-divider', () => {
      expect(customElements.get('ew-divider')).toBe(EwDivider);
    });

    it('应该声明观察的属性', () => {
      expect(EwDivider.observedAttributes).toEqual([
        'direction',
        'border-style',
        'content-position'
      ]);
    });
  });
});

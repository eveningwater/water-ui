import { describe, it, expect, afterEach, vi } from 'vitest';
import { EwTag } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createTag = async (attrs: Record<string, string> = {}, text = '标签'): Promise<EwTag> => {
  const tag = document.createElement('ew-tag') as EwTag;
  Object.entries(attrs).forEach(([name, value]) => tag.setAttribute(name, value));
  tag.textContent = text;
  document.body.appendChild(tag);
  await tick();
  return tag;
};

const getRoot = (tag: EwTag) => tag.shadowRoot?.querySelector('.ew-tag') as HTMLElement;
const getCloseButton = (tag: EwTag) =>
  tag.shadowRoot?.querySelector('.ew-tag__close') as HTMLElement;

describe('EwTag', () => {
  let tag: EwTag | null = null;

  afterEach(() => {
    if (tag && tag.parentNode) tag.parentNode.removeChild(tag);
    tag = null;
  });

  describe('基础渲染', () => {
    it('应该渲染标签容器与插槽', async () => {
      tag = await createTag();

      expect(getRoot(tag)).toBeTruthy();
      expect(tag.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(tag.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-tag');
      expect(tag.getText()).toBe('标签');
    });

    it('默认类型为 primary、浅色主题、中号', async () => {
      tag = await createTag();

      expect(getRoot(tag).classList.contains('ew-tag--primary')).toBe(true);
      expect(getRoot(tag).classList.contains('ew-tag--light')).toBe(true);
      expect(getRoot(tag).classList.contains('ew-tag--medium')).toBe(false);
    });

    it.each(['success', 'info', 'warning', 'danger'])('应该支持 type=%s', async (type) => {
      tag = await createTag({ type });

      expect(getRoot(tag).classList.contains(`ew-tag--${type}`)).toBe(true);
    });

    it('error 会归一为 danger', async () => {
      tag = await createTag({ type: 'error' });

      expect(getRoot(tag).classList.contains('ew-tag--danger')).toBe(true);
      expect(getRoot(tag).classList.contains('ew-tag--error')).toBe(false);
    });

    it('非法类型回退为 primary', async () => {
      tag = await createTag({ type: 'unknown' });

      expect(getRoot(tag).classList.contains('ew-tag--primary')).toBe(true);
    });

    it.each(['dark', 'plain'])('应该支持 effect=%s', async (effect) => {
      tag = await createTag({ effect });

      expect(getRoot(tag).classList.contains(`ew-tag--${effect}`)).toBe(true);
      expect(getRoot(tag).classList.contains('ew-tag--light')).toBe(false);
    });

    it('非法 effect 回退为 light', async () => {
      tag = await createTag({ effect: 'unknown' });

      expect(getRoot(tag).classList.contains('ew-tag--light')).toBe(true);
    });

    it.each(['small', 'large'])('应该支持 size=%s', async (size) => {
      tag = await createTag({ size });

      expect(getRoot(tag).classList.contains(`ew-tag--${size}`)).toBe(true);
    });

    it('round 应该生成胶囊类名', async () => {
      tag = await createTag({ round: '' });

      expect(getRoot(tag).classList.contains('ew-tag--round')).toBe(true);
    });

    it('color 应该写入行内样式并使用白色文字', async () => {
      tag = await createTag({ color: '#8b5cf6' });

      const style = getRoot(tag).getAttribute('style') || '';
      expect(style).toContain('#8b5cf6');
      // jsdom 可能把颜色标准化成 rgb，这里两种写法都接受
      expect(['#ffffff', 'rgb(255, 255, 255)']).toContain(getRoot(tag).style.color);
    });

    it('移除 color 后清空行内样式', async () => {
      tag = await createTag({ color: '#8b5cf6' });

      tag.removeAttribute('color');
      await tick();

      expect(getRoot(tag).getAttribute('style') || '').not.toContain('#8b5cf6');
      expect(getRoot(tag).style.backgroundColor).toBe('');
    });

    it('disabled 应该禁用标签并隐藏关闭按钮能力', async () => {
      tag = await createTag({ disabled: '', closable: '' });

      expect(getRoot(tag).classList.contains('ew-tag--disabled')).toBe(true);
      expect(getRoot(tag).classList.contains('ew-tag--closable')).toBe(false);
    });

    it('属性变化后视图同步更新', async () => {
      tag = await createTag();

      tag.setAttribute('type', 'success');
      tag.setAttribute('effect', 'dark');
      await tick();

      expect(getRoot(tag).classList.contains('ew-tag--success')).toBe(true);
      expect(getRoot(tag).classList.contains('ew-tag--dark')).toBe(true);
    });
  });

  describe('关闭', () => {
    it('默认不渲染关闭能力', async () => {
      tag = await createTag();

      expect(getRoot(tag).classList.contains('ew-tag--closable')).toBe(false);
    });

    it('closable 应该显示关闭按钮', async () => {
      tag = await createTag({ closable: '' });

      expect(getRoot(tag).classList.contains('ew-tag--closable')).toBe(true);
      expect(getCloseButton(tag)).toBeTruthy();
      expect(getCloseButton(tag).getAttribute('aria-label')).toBe('关闭');
    });

    it('点击关闭按钮应该派发 close 事件', async () => {
      tag = await createTag({ closable: '' }, '前端');
      const handler = vi.fn();
      tag.addEventListener('close', handler);

      getCloseButton(tag).click();

      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler.mock.calls[0][0].detail).toEqual({ text: '前端' });
    });

    it('close 事件不应该冒泡出标签', async () => {
      tag = await createTag({ closable: '' });
      const clickHandler = vi.fn();
      tag.addEventListener('click', clickHandler);

      getCloseButton(tag).click();

      expect(clickHandler).not.toHaveBeenCalled();
    });

    it('close 方法可以主动关闭', async () => {
      tag = await createTag({ closable: '' });
      const handler = vi.fn();
      tag.addEventListener('close', handler);

      tag.close();

      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('禁用时 close 不会派发事件', async () => {
      tag = await createTag({ closable: '', disabled: '' });
      const handler = vi.fn();
      tag.addEventListener('close', handler);

      tag.close();

      expect(handler).not.toHaveBeenCalled();
    });

    it('使用方可以在 close 事件中移除标签', async () => {
      tag = await createTag({ closable: '' });
      const current = tag;
      current.addEventListener('close', () => current.remove());

      getCloseButton(current).click();
      await tick();

      expect(current.isConnected).toBe(false);
      tag = null;
    });
  });

  describe('静态属性', () => {
    it('应该注册 ew-tag', () => {
      expect(customElements.get('ew-tag')).toBe(EwTag);
    });

    it('应该声明观察的属性', () => {
      expect(EwTag.observedAttributes).toEqual([
        'type',
        'effect',
        'size',
        'closable',
        'round',
        'color',
        'disabled'
      ]);
    });
  });
});

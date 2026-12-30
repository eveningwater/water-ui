import { describe, it, expect, afterEach } from 'vitest';
import { EwBadge } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createBadge = async (
  attrs: Record<string, string> = {},
  inner = ''
): Promise<EwBadge> => {
  const badge = document.createElement('ew-badge') as EwBadge;
  Object.entries(attrs).forEach(([name, value]) => badge.setAttribute(name, value));
  if (inner) badge.innerHTML = inner;
  document.body.appendChild(badge);
  await tick();
  return badge;
};

const getRoot = (badge: EwBadge) => badge.shadowRoot?.querySelector('.ew-badge') as HTMLElement;
const getContent = (badge: EwBadge) =>
  badge.shadowRoot?.querySelector('.ew-badge__content') as HTMLElement;

describe('EwBadge', () => {
  let badge: EwBadge | null = null;

  afterEach(() => {
    if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
    badge = null;
  });

  describe('基础渲染', () => {
    it('应该渲染徽标容器、插槽与默认样式', async () => {
      badge = await createBadge({ value: '5' }, '<ew-button>消息</ew-button>');

      expect(getRoot(badge)).toBeTruthy();
      expect(getRoot(badge).querySelector('slot')).toBeTruthy();
      expect(getContent(badge).textContent).toBe('5');
      expect(badge.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-badge');
    });

    it('默认使用 danger 类型', async () => {
      badge = await createBadge({ value: '5' });

      expect(getContent(badge).classList.contains('ew-badge__content--danger')).toBe(true);
    });

    it.each(['primary', 'success', 'warning', 'info'])('应该支持 type=%s', async (type) => {
      badge = await createBadge({ value: '5', type });

      expect(getContent(badge).classList.contains(`ew-badge__content--${type}`)).toBe(true);
      expect(getContent(badge).classList.contains('ew-badge__content--danger')).toBe(false);
    });

    it('非法 type 回退为 danger', async () => {
      badge = await createBadge({ value: '5', type: 'unknown' });

      expect(getContent(badge).classList.contains('ew-badge__content--danger')).toBe(true);
    });

    it('有插槽内容时包裹展示，没有时独立展示', async () => {
      badge = await createBadge({ value: '5' }, '<ew-button>消息</ew-button>');
      expect(getRoot(badge).classList.contains('ew-badge--standalone')).toBe(false);

      badge.innerHTML = '';
      badge.setAttribute('value', '6');
      await tick();
      expect(getRoot(badge).classList.contains('ew-badge--standalone')).toBe(true);
    });
  });

  describe('数值处理', () => {
    it('value 为空时不显示徽标内容', async () => {
      badge = await createBadge();

      expect(getContent(badge).classList.contains('ew-badge__content--hidden')).toBe(true);
      expect(getContent(badge).textContent).toBe('');
    });

    it('超过 max 时显示 max+，默认 max 为 99', async () => {
      badge = await createBadge({ value: '120' });
      expect(getContent(badge).textContent).toBe('99+');

      badge.setAttribute('max', '10');
      await tick();
      expect(getContent(badge).textContent).toBe('10+');
    });

    it('等于 max 时仍然显示具体数字', async () => {
      badge = await createBadge({ value: '10', max: '10' });

      expect(getContent(badge).textContent).toBe('10');
    });

    it('非法 max 回退为 99', async () => {
      badge = await createBadge({ value: '120', max: 'abc' });

      expect(getContent(badge).textContent).toBe('99+');
    });

    it('文本内容应该原样展示，不受 max 影响', async () => {
      badge = await createBadge({ value: 'new', max: '1' });

      expect(getContent(badge).textContent).toBe('new');
    });

    it('value 为 0 时默认隐藏，show-zero 打开后显示', async () => {
      badge = await createBadge({ value: '0' });
      expect(getContent(badge).classList.contains('ew-badge__content--hidden')).toBe(true);

      badge.setAttribute('show-zero', '');
      await tick();
      expect(getContent(badge).classList.contains('ew-badge__content--hidden')).toBe(false);
      expect(getContent(badge).textContent).toBe('0');
    });
  });

  describe('小圆点', () => {
    it('is-dot 应该添加圆点类且不显示文字', async () => {
      badge = await createBadge({ 'is-dot': '', value: '5' });

      expect(getRoot(badge).classList.contains('ew-badge--dot')).toBe(true);
      expect(getContent(badge).textContent).toBe('');
      expect(getContent(badge).classList.contains('ew-badge__content--hidden')).toBe(false);
    });

    it('is-dot 未设置 value 时也应该显示圆点', async () => {
      badge = await createBadge({ 'is-dot': '' });

      expect(getContent(badge).classList.contains('ew-badge__content--hidden')).toBe(false);
    });
  });

  describe('隐藏', () => {
    it('hidden 应该只隐藏徽标内容而不隐藏宿主', async () => {
      badge = await createBadge({ value: '5', hidden: '' }, '<span>消息</span>');

      expect(getContent(badge).classList.contains('ew-badge__content--hidden')).toBe(true);
      expect(badge.hasAttribute('hidden')).toBe(true);
      expect(badge.textContent).toContain('消息');
      expect(getRoot(badge)).toBeTruthy();
    });
  });

  describe('属性与公共方法', () => {
    it('修改 value 属性应该同步徽标文字', async () => {
      badge = await createBadge({ value: '3' });

      badge.setAttribute('value', '8');
      await tick();
      expect(getContent(badge).textContent).toBe('8');
    });

    it('setValue 与 getValue 应该读写徽标内容', async () => {
      badge = await createBadge({ value: '3' });

      badge.setValue(12);
      await tick();
      expect(badge.getAttribute('value')).toBe('12');
      expect(badge.getValue()).toBe('12');

      badge.setAttribute('hidden', '');
      await tick();
      expect(badge.getValue()).toBe('');
    });
  });
});

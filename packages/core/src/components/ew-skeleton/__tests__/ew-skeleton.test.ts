import { describe, it, expect, afterEach } from 'vitest';
import { EwSkeleton } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createSkeleton = async (
  attrs: Record<string, string> = {},
  inner = ''
): Promise<EwSkeleton> => {
  const skeleton = document.createElement('ew-skeleton') as EwSkeleton;
  Object.entries(attrs).forEach(([name, value]) => skeleton.setAttribute(name, value));
  if (inner) skeleton.innerHTML = inner;
  document.body.appendChild(skeleton);
  await tick();
  return skeleton;
};

const getRoot = (skeleton: EwSkeleton) =>
  skeleton.shadowRoot?.querySelector('.ew-skeleton') as HTMLElement;
const getRows = (skeleton: EwSkeleton) =>
  skeleton.shadowRoot?.querySelectorAll('.ew-skeleton__row') ?? [];
const getTitle = (skeleton: EwSkeleton) =>
  skeleton.shadowRoot?.querySelector('.ew-skeleton__title') as HTMLElement;
const getAvatar = (skeleton: EwSkeleton) =>
  skeleton.shadowRoot?.querySelector('.ew-skeleton__avatar') as HTMLElement;
const getContent = (skeleton: EwSkeleton) =>
  skeleton.shadowRoot?.querySelector('.ew-skeleton__content') as HTMLElement;

describe('EwSkeleton', () => {
  let skeleton: EwSkeleton | null = null;

  afterEach(() => {
    if (skeleton && skeleton.parentNode) skeleton.parentNode.removeChild(skeleton);
    skeleton = null;
  });

  describe('基础渲染', () => {
    it('应该渲染占位结构与样式', async () => {
      skeleton = await createSkeleton();

      expect(getRoot(skeleton)).toBeTruthy();
      expect(skeleton.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-skeleton');
      expect(getContent(skeleton).querySelector('slot')).toBeTruthy();
    });

    it('默认渲染标题与 3 行占位', async () => {
      skeleton = await createSkeleton();

      expect(getTitle(skeleton)).toBeTruthy();
      expect(getRows(skeleton)).toHaveLength(3);
    });

    it('最后一行应该比其它行短', async () => {
      skeleton = await createSkeleton();

      const rows = getRows(skeleton);
      expect(rows[rows.length - 1].style.width).toBe('60%');
      expect(rows[0].style.width).toBe('');
    });

    it('默认不展示头像，处于加载中', async () => {
      skeleton = await createSkeleton();

      expect(getAvatar(skeleton)).toBeNull();
      expect(getRoot(skeleton).getAttribute('aria-busy')).toBe('true');
      expect(getRoot(skeleton).getAttribute('aria-label')).toBe('加载中');
      expect(skeleton.getLoading()).toBe(true);
    });
  });

  describe('占位配置', () => {
    it('rows 应该控制行数，非法值回退 3', async () => {
      skeleton = await createSkeleton({ rows: '5' });
      expect(getRows(skeleton)).toHaveLength(5);

      skeleton.setAttribute('rows', 'abc');
      await tick();
      expect(getRows(skeleton)).toHaveLength(3);
    });

    it('rows=0 时只保留标题', async () => {
      skeleton = await createSkeleton({ rows: '0' });

      expect(getRows(skeleton)).toHaveLength(0);
      expect(getTitle(skeleton)).toBeTruthy();
    });

    it('title="false" 应该隐藏标题', async () => {
      skeleton = await createSkeleton({ title: 'false' });

      expect(getTitle(skeleton)).toBeNull();
    });

    it('avatar 应该渲染头像占位并支持 avatar-size', async () => {
      skeleton = await createSkeleton({ avatar: '', 'avatar-size': '56' });

      expect(getAvatar(skeleton)).toBeTruthy();
      expect(getAvatar(skeleton).style.getPropertyValue('--ew-skeleton-avatar-size')).toBe('56px');
    });

    it('avatar-size 非法值回退 40', async () => {
      skeleton = await createSkeleton({ avatar: '', 'avatar-size': '-5' });

      expect(getAvatar(skeleton).style.getPropertyValue('--ew-skeleton-avatar-size')).toBe('40px');
    });

    it('animated 应该添加动画类', async () => {
      skeleton = await createSkeleton({ animated: '' });

      expect(getRoot(skeleton).classList.contains('ew-skeleton--animated')).toBe(true);
    });
  });

  describe('加载状态', () => {
    it('加载中时隐藏真实内容', async () => {
      skeleton = await createSkeleton({}, '<div>真实内容</div>');

      expect(getRoot(skeleton).classList.contains('ew-skeleton--loaded')).toBe(false);
      expect(getContent(skeleton)).toBeTruthy();
    });

    it('loading="false" 时隐藏占位并展示内容', async () => {
      skeleton = await createSkeleton({ loading: 'false' }, '<div>真实内容</div>');

      expect(getRoot(skeleton).classList.contains('ew-skeleton--loaded')).toBe(true);
      expect(getRoot(skeleton).getAttribute('aria-busy')).toBe('false');
      expect(getRoot(skeleton).getAttribute('aria-label')).toBe('加载完成');
    });

    it('setLoading 应该切换加载状态', async () => {
      skeleton = await createSkeleton({}, '<div>真实内容</div>');

      skeleton.setLoading(false);
      await tick();
      expect(skeleton.getAttribute('loading')).toBe('false');
      expect(skeleton.getLoading()).toBe(false);
      expect(getRoot(skeleton).classList.contains('ew-skeleton--loaded')).toBe(true);

      skeleton.setLoading(true);
      await tick();
      expect(getRoot(skeleton).classList.contains('ew-skeleton--loaded')).toBe(false);
    });
  });

  describe('属性更新', () => {
    it('修改 rows 与 animated 应该同步渲染', async () => {
      skeleton = await createSkeleton({ rows: '2' });
      expect(getRows(skeleton)).toHaveLength(2);

      skeleton.setAttribute('rows', '4');
      skeleton.setAttribute('animated', '');
      await tick();
      expect(getRows(skeleton)).toHaveLength(4);
      expect(getRoot(skeleton).classList.contains('ew-skeleton--animated')).toBe(true);
    });
  });
});

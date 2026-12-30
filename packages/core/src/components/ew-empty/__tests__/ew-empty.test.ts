import { describe, it, expect, afterEach } from 'vitest';
import { EwEmpty } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const IMAGE =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%23e2e8f0%22/%3E%3C/svg%3E';

const createEmpty = async (
  attrs: Record<string, string> = {},
  inner = ''
): Promise<EwEmpty> => {
  const empty = document.createElement('ew-empty') as EwEmpty;
  Object.entries(attrs).forEach(([name, value]) => empty.setAttribute(name, value));
  if (inner) empty.innerHTML = inner;
  document.body.appendChild(empty);
  await tick();
  return empty;
};

const getRoot = (empty: EwEmpty) => empty.shadowRoot?.querySelector('.ew-empty') as HTMLElement;
const getImage = (empty: EwEmpty) =>
  empty.shadowRoot?.querySelector('.ew-empty__img') as HTMLImageElement;
const getIllustration = (empty: EwEmpty) =>
  empty.shadowRoot?.querySelector('.ew-empty__illustration') as HTMLElement;
const getDescription = (empty: EwEmpty) =>
  empty.shadowRoot?.querySelector('.ew-empty__description') as HTMLElement;
const getBottom = (empty: EwEmpty) =>
  empty.shadowRoot?.querySelector('.ew-empty__bottom') as HTMLElement;

describe('EwEmpty', () => {
  let empty: EwEmpty | null = null;

  afterEach(() => {
    if (empty && empty.parentNode) empty.parentNode.removeChild(empty);
    empty = null;
  });

  describe('基础渲染', () => {
    it('应该渲染容器、示意图、描述与样式', async () => {
      empty = await createEmpty();

      expect(getRoot(empty)).toBeTruthy();
      expect(getIllustration(empty).querySelector('svg')).toBeTruthy();
      expect(getDescription(empty)).toBeTruthy();
      expect(empty.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-empty');
    });

    it('默认描述为「暂无数据」', async () => {
      empty = await createEmpty();

      expect(getDescription(empty).textContent).toBe('暂无数据');
      expect(empty.getDescription()).toBe('暂无数据');
    });

    it('默认图片区域为 100px', async () => {
      empty = await createEmpty();

      expect(getRoot(empty).querySelector('.ew-empty__image')?.getAttribute('style')).toContain(
        '--ew-empty-image-size: 100px'
      );
    });
  });

  describe('描述文字', () => {
    it('description 属性应该覆盖默认文案', async () => {
      empty = await createEmpty({ description: '还没有任何订单' });

      expect(getDescription(empty).textContent).toBe('还没有任何订单');
    });

    it('description 传空字符串应该隐藏描述', async () => {
      empty = await createEmpty({ description: '' });

      expect(getDescription(empty).textContent).toBe('');
      expect(getRoot(empty).classList.contains('ew-empty--no-description')).toBe(true);
    });

    it('setDescription 与 getDescription 应该读写文案', async () => {
      empty = await createEmpty();

      empty.setDescription('暂无搜索结果');
      await tick();
      expect(empty.getAttribute('description')).toBe('暂无搜索结果');
      expect(getDescription(empty).textContent).toBe('暂无搜索结果');
      expect(empty.getDescription()).toBe('暂无搜索结果');
    });
  });

  describe('自定义图片', () => {
    it('image 属性应该渲染图片并隐藏内置插画', async () => {
      empty = await createEmpty({ image: IMAGE });

      expect(getRoot(empty).classList.contains('ew-empty--with-image')).toBe(true);
      expect(getImage(empty).getAttribute('src')).toBe(IMAGE);
    });

    it('image 插槽优先于 image 属性', async () => {
      empty = await createEmpty({ image: IMAGE }, '<span slot="image">自定义图片</span>');

      expect(getRoot(empty).classList.contains('ew-empty--with-image-slot')).toBe(true);
      expect(getRoot(empty).classList.contains('ew-empty--with-image')).toBe(false);
      // 插槽存在时不写入图片地址，避免触发无效请求
      expect(getImage(empty).hasAttribute('src')).toBe(false);
    });

    it('image-size 应该设置图片区域尺寸，非法值回退 100', async () => {
      empty = await createEmpty({ 'image-size': '160' });
      expect(
        getRoot(empty).querySelector('.ew-empty__image')?.getAttribute('style')
      ).toContain('--ew-empty-image-size: 160px');

      empty.setAttribute('image-size', 'abc');
      await tick();
      expect(
        getRoot(empty).querySelector('.ew-empty__image')?.getAttribute('style')
      ).toContain('--ew-empty-image-size: 100px');
    });
  });

  describe('底部内容', () => {
    it('没有默认插槽内容时隐藏底部区域', async () => {
      empty = await createEmpty();

      expect(getRoot(empty).classList.contains('ew-empty--with-bottom')).toBe(false);
      expect(getBottom(empty)).toBeTruthy();
    });

    it('默认插槽有内容时展示底部区域', async () => {
      empty = await createEmpty({}, '<ew-button type="primary">刷新</ew-button>');

      expect(getRoot(empty).classList.contains('ew-empty--with-bottom')).toBe(true);
      expect(getBottom(empty).querySelector('slot')).toBeTruthy();
    });
  });

  describe('属性更新', () => {
    it('修改 description 应该同步文案', async () => {
      empty = await createEmpty({ description: '加载中' });

      empty.setAttribute('description', '没有数据');
      await tick();
      expect(getDescription(empty).textContent).toBe('没有数据');
    });

    it('移除 image 属性应该回到内置插画', async () => {
      empty = await createEmpty({ image: IMAGE });
      expect(getRoot(empty).classList.contains('ew-empty--with-image')).toBe(true);

      empty.removeAttribute('image');
      await tick();
      expect(getRoot(empty).classList.contains('ew-empty--with-image')).toBe(false);
      expect(getImage(empty).hasAttribute('src')).toBe(false);
    });
  });
});

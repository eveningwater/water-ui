import { describe, it, expect, afterEach } from 'vitest';
import { EwAvatar } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const IMAGE = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%2338bdf8%22/%3E%3C/svg%3E';

const createAvatar = async (
  attrs: Record<string, string> = {},
  inner = ''
): Promise<EwAvatar> => {
  const avatar = document.createElement('ew-avatar') as EwAvatar;
  Object.entries(attrs).forEach(([name, value]) => avatar.setAttribute(name, value));
  if (inner) avatar.innerHTML = inner;
  document.body.appendChild(avatar);
  await tick();
  return avatar;
};

const getRoot = (avatar: EwAvatar) => avatar.shadowRoot?.querySelector('.ew-avatar') as HTMLElement;
const getImage = (avatar: EwAvatar) =>
  avatar.shadowRoot?.querySelector('.ew-avatar__image') as HTMLImageElement;
const getFallback = (avatar: EwAvatar) =>
  avatar.shadowRoot?.querySelector('.ew-avatar__fallback') as HTMLElement;

describe('EwAvatar', () => {
  let avatar: EwAvatar | null = null;

  afterEach(() => {
    if (avatar && avatar.parentNode) avatar.parentNode.removeChild(avatar);
    avatar = null;
  });

  describe('基础渲染', () => {
    it('应该渲染容器、图片与占位结构', async () => {
      avatar = await createAvatar();

      expect(getRoot(avatar)).toBeTruthy();
      expect(getImage(avatar)).toBeTruthy();
      expect(getFallback(avatar)).toBeTruthy();
      expect(avatar.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-avatar');
    });

    it('没有图片也没有内容时展示内置用户图标', async () => {
      avatar = await createAvatar();

      expect(getRoot(avatar).classList.contains('ew-avatar--with-image')).toBe(false);
      expect(getFallback(avatar).querySelector('svg')).toBeTruthy();
    });

    it('提供 src 时渲染图片并隐藏占位', async () => {
      avatar = await createAvatar({ src: IMAGE });

      expect(getRoot(avatar).classList.contains('ew-avatar--with-image')).toBe(true);
      expect(getImage(avatar).getAttribute('src')).toBe(IMAGE);
      expect(getFallback(avatar).querySelector('slot')).toBeNull();
    });

    it('alt 与 srcset 应该透传到图片', async () => {
      avatar = await createAvatar({
        src: IMAGE,
        alt: '用户头像',
        srcset: `${IMAGE} 2x`
      });

      expect(getImage(avatar).getAttribute('alt')).toBe('用户头像');
      expect(getImage(avatar).getAttribute('srcset')).toBe(`${IMAGE} 2x`);
    });
  });

  describe('尺寸', () => {
    it('默认使用 medium 尺寸', async () => {
      avatar = await createAvatar();

      expect(getRoot(avatar).style.getPropertyValue('--ew-avatar-size')).toBe('32px');
    });

    it.each([
      ['small', '24px'],
      ['large', '40px']
    ])('size=%s 应该为 %s', async (size, expected) => {
      avatar = await createAvatar({ size });

      expect(getRoot(avatar).style.getPropertyValue('--ew-avatar-size')).toBe(expected);
    });

    it('数字按像素处理，CSS 长度原样使用', async () => {
      avatar = await createAvatar({ size: '56' });
      expect(getRoot(avatar).style.getPropertyValue('--ew-avatar-size')).toBe('56px');

      avatar.setAttribute('size', '3rem');
      await tick();
      expect(getRoot(avatar).style.getPropertyValue('--ew-avatar-size')).toBe('3rem');
    });
  });

  describe('形状与填充', () => {
    it('默认圆形，square 使用方形类', async () => {
      avatar = await createAvatar();
      expect(getRoot(avatar).classList.contains('ew-avatar--circle')).toBe(true);

      avatar.setAttribute('shape', 'square');
      await tick();
      expect(getRoot(avatar).classList.contains('ew-avatar--square')).toBe(true);
    });

    it('非法 shape 回退为圆形', async () => {
      avatar = await createAvatar({ shape: 'unknown' });

      expect(getRoot(avatar).classList.contains('ew-avatar--circle')).toBe(true);
    });

    it('fit 默认 cover，可自定义，非法值回退 cover', async () => {
      avatar = await createAvatar({ src: IMAGE });
      expect(getImage(avatar).style.objectFit).toBe('cover');

      avatar.setAttribute('fit', 'contain');
      await tick();
      expect(getImage(avatar).style.objectFit).toBe('contain');

      avatar.setAttribute('fit', 'unknown');
      await tick();
      expect(getImage(avatar).style.objectFit).toBe('cover');
    });
  });

  describe('插槽与加载失败', () => {
    it('有插槽内容时使用插槽而不是内置图标', async () => {
      avatar = await createAvatar({}, '水');

      expect(getFallback(avatar).querySelector('slot')).toBeTruthy();
      expect(getFallback(avatar).querySelector('svg')).toBeNull();
    });

    it('图片加载失败应该切回占位并派发 error 事件', async () => {
      avatar = await createAvatar({ src: 'https://example.com/not-found.png' });

      const events: any[] = [];
      avatar.addEventListener('error', (event) => events.push((event as CustomEvent).detail));

      getImage(avatar).dispatchEvent(new Event('error'));
      await tick();

      expect(getRoot(avatar).classList.contains('ew-avatar--with-image')).toBe(false);
      expect(getFallback(avatar).querySelector('svg')).toBeTruthy();
      // 失败后必须移除地址，否则会反复触发 error
      expect(getImage(avatar).hasAttribute('src')).toBe(false);
      expect(events).toEqual([{ src: 'https://example.com/not-found.png' }]);
    });

    it('修改 src 后应该重置失败状态并重新展示图片', async () => {
      avatar = await createAvatar({ src: 'https://example.com/not-found.png' });
      getImage(avatar).dispatchEvent(new Event('error'));
      await tick();
      expect(getRoot(avatar).classList.contains('ew-avatar--with-image')).toBe(false);

      avatar.setAttribute('src', IMAGE);
      await tick();
      expect(getRoot(avatar).classList.contains('ew-avatar--with-image')).toBe(true);
      expect(getImage(avatar).getAttribute('src')).toBe(IMAGE);
    });

    it('setSrc 与 getSrc 应该读写图片地址', async () => {
      avatar = await createAvatar();

      avatar.setSrc(IMAGE);
      await tick();
      expect(avatar.getAttribute('src')).toBe(IMAGE);
      expect(avatar.getSrc()).toBe(IMAGE);
    });
  });
});

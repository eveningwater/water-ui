import { describe, it, expect, afterEach } from 'vitest';
import { EwLoading } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createLoading = async (
  attrs: Record<string, string> = {},
  inner = ''
): Promise<EwLoading> => {
  const loading = document.createElement('ew-loading') as EwLoading;
  Object.entries(attrs).forEach(([name, value]) => loading.setAttribute(name, value));
  if (inner) loading.innerHTML = inner;
  document.body.appendChild(loading);
  await tick();
  return loading;
};

const getRoot = (loading: EwLoading) =>
  loading.shadowRoot?.querySelector('.ew-loading') as HTMLElement;
const getMask = (loading: EwLoading) =>
  loading.shadowRoot?.querySelector('.ew-loading__mask') as HTMLElement;
const getSpinner = (loading: EwLoading) =>
  loading.shadowRoot?.querySelector('.ew-loading__spinner') as HTMLElement;
const getText = (loading: EwLoading) =>
  loading.shadowRoot?.querySelector('.ew-loading__text') as HTMLElement;

describe('EwLoading', () => {
  let loading: EwLoading | null = null;

  afterEach(() => {
    if (loading && loading.parentNode) loading.parentNode.removeChild(loading);
    loading = null;
  });

  describe('基础渲染', () => {
    it('应该渲染容器、遮罩、内置旋转图标与样式', async () => {
      loading = await createLoading();

      expect(getRoot(loading)).toBeTruthy();
      expect(getMask(loading)).toBeTruthy();
      expect(getSpinner(loading).querySelector('slot')).toBeTruthy();
      expect(getSpinner(loading).querySelector('svg')).toBeTruthy();
      expect(loading.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-loading');
    });

    it('默认处于加载中状态', async () => {
      loading = await createLoading();

      expect(getRoot(loading).classList.contains('ew-loading--loading')).toBe(true);
      expect(getMask(loading).getAttribute('aria-hidden')).toBe('false');
      expect(loading.getAttribute('aria-busy')).toBe('true');
      expect(loading.getLoading()).toBe(true);
    });

    it('loading="false" 时隐藏遮罩', async () => {
      loading = await createLoading({ loading: 'false' });

      expect(getRoot(loading).classList.contains('ew-loading--loading')).toBe(false);
      expect(getMask(loading).getAttribute('aria-hidden')).toBe('true');
      expect(loading.getAttribute('aria-busy')).toBe('false');
    });

    it('默认插槽内容应该保留在 light DOM 中', async () => {
      loading = await createLoading({}, '<div id="content">真实内容</div>');

      expect(loading.querySelector('#content')?.textContent).toBe('真实内容');
      expect(getRoot(loading).querySelector('slot')).toBeTruthy();
    });

    it('默认尺寸为 medium，非法尺寸回退 medium', async () => {
      loading = await createLoading();
      expect(loading.getAttribute('size')).toBe('medium');

      loading.setAttribute('size', 'huge');
      await tick();
      expect(loading.getAttribute('size')).toBe('medium');
    });
  });

  describe('文案与样式', () => {
    it('text 属性应该渲染提示文字', async () => {
      loading = await createLoading({ text: '正在加载数据...' });

      expect(getText(loading).textContent).toBe('正在加载数据...');
      expect(getRoot(loading).classList.contains('ew-loading--no-text')).toBe(false);
    });

    it('没有 text 时应该隐藏提示文字', async () => {
      loading = await createLoading();

      expect(getText(loading).textContent).toBe('');
      expect(getRoot(loading).classList.contains('ew-loading--no-text')).toBe(true);
    });

    it('fullscreen 应该添加全屏类', async () => {
      loading = await createLoading({ fullscreen: 'true' });

      expect(getRoot(loading).classList.contains('ew-loading--fullscreen')).toBe(true);
    });

    it('background 属性应该设置遮罩背景', async () => {
      loading = await createLoading({ background: 'rgba(0, 0, 0, 0.5)' });

      expect(getMask(loading).style.background).toBe('rgba(0, 0, 0, 0.5)');
    });
  });

  describe('自定义图标', () => {
    it('spinner 插槽应该替换内置旋转图标', async () => {
      loading = await createLoading(
        {},
        '<span slot="spinner" id="custom-spinner">自定义</span>'
      );

      const slot = getSpinner(loading).querySelector('slot') as HTMLSlotElement;
      expect(slot.getAttribute('name')).toBe('spinner');
      expect(loading.querySelector('#custom-spinner')?.textContent).toBe('自定义');
      // 有插槽内容时浏览器只渲染插槽内容，内置图标作为 fallback 不再展示
      expect(slot.assignedNodes().length).toBe(1);
    });
  });

  describe('状态与方法', () => {
    it('hide / show 应该切换加载状态', async () => {
      loading = await createLoading();

      loading.hide();
      await tick();
      expect(loading.getAttribute('loading')).toBe('false');
      expect(getRoot(loading).classList.contains('ew-loading--loading')).toBe(false);

      loading.show();
      await tick();
      expect(loading.getAttribute('loading')).toBe('true');
      expect(getRoot(loading).classList.contains('ew-loading--loading')).toBe(true);
    });

    it('setLoading 与 getLoading 应该读写加载状态', async () => {
      loading = await createLoading();

      loading.setLoading(false);
      await tick();
      expect(loading.getLoading()).toBe(false);

      loading.setLoading(true);
      await tick();
      expect(loading.getLoading()).toBe(true);
    });

    it('修改 text 与 background 应该同步', async () => {
      loading = await createLoading({ text: '加载中' });

      loading.setAttribute('text', '请稍候');
      loading.setAttribute('background', '#000');
      await tick();

      expect(getText(loading).textContent).toBe('请稍候');
      expect(getMask(loading).style.background).toBe('rgb(0, 0, 0)');
    });

    it('移除 loading 属性应该回到默认加载中', async () => {
      loading = await createLoading({ loading: 'false' });
      expect(getRoot(loading).classList.contains('ew-loading--loading')).toBe(false);

      loading.removeAttribute('loading');
      await tick();
      expect(getRoot(loading).classList.contains('ew-loading--loading')).toBe(true);
    });
  });
});

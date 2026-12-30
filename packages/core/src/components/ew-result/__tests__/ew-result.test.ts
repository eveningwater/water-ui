import { describe, it, expect, afterEach } from 'vitest';
import { EwResult } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createResult = async (
  attrs: Record<string, string> = {},
  inner = ''
): Promise<EwResult> => {
  const result = document.createElement('ew-result') as EwResult;
  Object.entries(attrs).forEach(([name, value]) => result.setAttribute(name, value));
  if (inner) result.innerHTML = inner;
  document.body.appendChild(result);
  await tick();
  return result;
};

const getRoot = (result: EwResult) => result.shadowRoot?.querySelector('.ew-result') as HTMLElement;
const getIcon = (result: EwResult) =>
  result.shadowRoot?.querySelector('.ew-result__icon') as HTMLElement;
const getIconInner = (result: EwResult) =>
  result.shadowRoot?.querySelector('.ew-result__icon-inner') as HTMLElement;
const getTitle = (result: EwResult) =>
  result.shadowRoot?.querySelector('.ew-result__title') as HTMLElement;
const getSubTitle = (result: EwResult) =>
  result.shadowRoot?.querySelector('.ew-result__sub-title') as HTMLElement;
const getExtra = (result: EwResult) =>
  result.shadowRoot?.querySelector('.ew-result__extra') as HTMLElement;

describe('EwResult', () => {
  let result: EwResult | null = null;

  afterEach(() => {
    if (result && result.parentNode) result.parentNode.removeChild(result);
    result = null;
  });

  describe('基础渲染', () => {
    it('应该渲染容器、图标、标题、副标题与样式', async () => {
      result = await createResult({ icon: 'success', title: '支付成功', 'sub-title': '订单已提交' });

      expect(getRoot(result)).toBeTruthy();
      expect(getIcon(result)).toBeTruthy();
      expect(getIconInner(result).querySelector('svg')).toBeTruthy();
      expect(getTitle(result)).toBeTruthy();
      expect(getSubTitle(result)).toBeTruthy();
      expect(result.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-result');
    });

    it('默认图标类型为 info', async () => {
      result = await createResult({ title: '默认结果' });

      expect(getRoot(result).classList.contains('ew-result--info')).toBe(true);
      expect(getRoot(result).getAttribute('role')).toBe('status');
    });

    it('title 与 sub-title 属性应该渲染文字', async () => {
      result = await createResult({ title: '提交成功', 'sub-title': '预计 3 个工作日内处理完成' });

      expect(getTitle(result).textContent).toBe('提交成功');
      expect(getSubTitle(result).textContent).toBe('预计 3 个工作日内处理完成');
    });

    it('没有标题与副标题时应该整行隐藏', async () => {
      result = await createResult({ icon: 'info' });

      expect(getRoot(result).classList.contains('ew-result--no-title')).toBe(true);
      expect(getRoot(result).classList.contains('ew-result--no-sub-title')).toBe(true);
    });

    it('内置图标尺寸由 --ew-result-icon-size 控制', async () => {
      result = await createResult({ icon: 'warning' });

      const svg = getIconInner(result).querySelector('svg') as SVGElement;
      expect(svg.getAttribute('style')).toContain('var(--ew-result-icon-size)');
    });
  });

  describe('插槽', () => {
    it('title 插槽优先于 title 属性', async () => {
      result = await createResult({ title: '属性标题' }, '<span slot="title">插槽标题</span>');

      expect(getRoot(result).classList.contains('ew-result--no-title')).toBe(false);
      expect(result.querySelector('[slot="title"]')?.textContent).toBe('插槽标题');
    });

    it('sub-title 插槽优先于 sub-title 属性', async () => {
      result = await createResult(
        { title: '标题' },
        '<span slot="sub-title">插槽副标题</span>'
      );

      expect(getRoot(result).classList.contains('ew-result--no-sub-title')).toBe(false);
      expect(result.querySelector('[slot="sub-title"]')?.textContent).toBe('插槽副标题');
    });

    it('icon 插槽存在时应该隐藏内置图标', async () => {
      result = await createResult({ icon: 'success' }, '<span slot="icon">自定义图标</span>');

      expect(getRoot(result).classList.contains('ew-result--with-icon-slot')).toBe(true);
      expect(result.querySelector('[slot="icon"]')?.textContent).toBe('自定义图标');
    });

    it('extra 插槽存在时展示操作区', async () => {
      result = await createResult(
        { title: '操作结果' },
        '<div slot="extra"><ew-button>返回首页</ew-button></div>'
      );

      expect(getRoot(result).classList.contains('ew-result--with-extra')).toBe(true);
      expect(getExtra(result).querySelector('slot')).toBeTruthy();
    });

    it('没有 extra 插槽时隐藏操作区', async () => {
      result = await createResult({ title: '操作结果' });

      expect(getRoot(result).classList.contains('ew-result--with-extra')).toBe(false);
      expect(getExtra(result)).toBeTruthy();
    });
  });

  describe('属性更新', () => {
    it('修改 icon 应该切换图标与语义角色', async () => {
      result = await createResult({ icon: 'success', title: '结果' });
      expect(getRoot(result).classList.contains('ew-result--success')).toBe(true);
      expect(getRoot(result).getAttribute('role')).toBe('status');

      result.setAttribute('icon', 'error');
      await tick();

      expect(getRoot(result).classList.contains('ew-result--error')).toBe(true);
      expect(getRoot(result).classList.contains('ew-result--success')).toBe(false);
      expect(getRoot(result).getAttribute('role')).toBe('alert');
    });

    it('未知的 icon 应该回退为 info', async () => {
      result = await createResult({ icon: 'unknown', title: '结果' });

      expect(getRoot(result).classList.contains('ew-result--info')).toBe(true);
    });

    it('修改 title 与 sub-title 应该同步文字', async () => {
      result = await createResult({ title: '旧标题', 'sub-title': '旧副标题' });

      result.setAttribute('title', '新标题');
      result.setAttribute('sub-title', '新副标题');
      await tick();

      expect(getTitle(result).textContent).toBe('新标题');
      expect(getSubTitle(result).textContent).toBe('新副标题');
    });
  });
});

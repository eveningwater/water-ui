import { describe, it, expect, afterEach } from 'vitest';
// 仅作为类型使用，需要额外导入一次以触发自定义元素注册
import '../index';
import { EwProgress } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createProgress = async (attrs: Record<string, string> = {}): Promise<EwProgress> => {
  const progress = document.createElement('ew-progress') as EwProgress;
  Object.entries(attrs).forEach(([name, value]) => progress.setAttribute(name, value));
  document.body.appendChild(progress);
  await tick();
  return progress;
};

const getRoot = (progress: EwProgress) =>
  progress.shadowRoot?.querySelector('.ew-progress') as HTMLElement;
const getBar = (progress: EwProgress) =>
  progress.shadowRoot?.querySelector('.ew-progress__bar') as HTMLElement;
const getText = (progress: EwProgress) =>
  progress.shadowRoot?.querySelector('.ew-progress__text') as HTMLElement;

describe('EwProgress', () => {
  let progress: EwProgress | null = null;

  afterEach(() => {
    if (progress && progress.parentNode) progress.parentNode.removeChild(progress);
    progress = null;
  });

  describe('基础渲染', () => {
    it('应该渲染进度条、样式与默认百分比文字', async () => {
      progress = await createProgress({ percentage: '40' });

      expect(getRoot(progress)).toBeTruthy();
      expect(getBar(progress).style.width).toBe('40%');
      expect(getText(progress).textContent).toBe('40%');
      expect(progress.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-progress');
    });

    it('应该暴露无障碍属性', async () => {
      progress = await createProgress({ percentage: '65' });

      const root = getRoot(progress);
      expect(root.getAttribute('role')).toBe('progressbar');
      expect(root.getAttribute('aria-valuenow')).toBe('65');
      expect(root.getAttribute('aria-valuemin')).toBe('0');
      expect(root.getAttribute('aria-valuemax')).toBe('100');
      expect(root.getAttribute('aria-valuetext')).toBe('65%');
    });

    it('未设置 percentage 时应该为 0', async () => {
      progress = await createProgress();

      expect(getBar(progress).style.width).toBe('0%');
      expect(getText(progress).textContent).toBe('0%');
      expect(progress.getPercentage()).toBe(0);
    });
  });

  describe('百分比处理', () => {
    it('超过 100 或小于 0 的值应该被裁剪', async () => {
      progress = await createProgress({ percentage: '150' });
      expect(getBar(progress).style.width).toBe('100%');
      expect(getText(progress).textContent).toBe('100%');

      progress.setAttribute('percentage', '-20');
      await tick();
      expect(getBar(progress).style.width).toBe('0%');
    });

    it('小数应该四舍五入，非法值按 0 处理', async () => {
      progress = await createProgress({ percentage: '33.6' });
      expect(getText(progress).textContent).toBe('34%');

      progress.setAttribute('percentage', 'abc');
      await tick();
      expect(getText(progress).textContent).toBe('0%');
    });

    it('setPercentage 应该更新进度并返回裁剪后的值', async () => {
      progress = await createProgress({ percentage: '10' });

      progress.setPercentage(72);
      await tick();
      expect(getBar(progress).style.width).toBe('72%');

      progress.setPercentage(-5);
      await tick();
      expect(progress.getPercentage()).toBe(0);
      expect(getBar(progress).style.width).toBe('0%');
    });
  });

  describe('线宽与文字位置', () => {
    it('stroke-width 应该设置条形高度', async () => {
      progress = await createProgress({ percentage: '30', 'stroke-width': '12' });

      const wrap = progress.shadowRoot?.querySelector('.ew-progress__bar-wrap') as HTMLElement;
      expect(wrap.style.getPropertyValue('--ew-progress-height')).toBe('12px');
    });

    it('text-inside 应该把百分比放进进度条内部', async () => {
      progress = await createProgress({ percentage: '50', 'text-inside': '' });

      const inner = progress.shadowRoot?.querySelector('.ew-progress__inner-text') as HTMLElement;
      expect(inner.textContent).toBe('50%');
      expect(getText(progress)).toBeNull();
    });

    it('show-text="false" 应该隐藏百分比文字', async () => {
      progress = await createProgress({ percentage: '50', 'show-text': 'false' });

      expect(getText(progress)).toBeNull();
      expect(progress.shadowRoot?.querySelector('.ew-progress__inner-text')).toBeNull();
    });
  });

  describe('状态与颜色', () => {
    it('status 应该添加状态类并显示状态图标', async () => {
      progress = await createProgress({ percentage: '100', status: 'success' });

      expect(getRoot(progress).classList.contains('ew-progress--success')).toBe(true);
      expect(getText(progress).classList.contains('ew-progress__text--success')).toBe(true);
      expect(getText(progress).querySelector('svg')).toBeTruthy();
    });

    it('color 应该写入自定义属性', async () => {
      progress = await createProgress({ percentage: '40', color: '#8b5cf6' });

      expect(getRoot(progress).style.getPropertyValue('--ew-progress-color')).toBe('#8b5cf6');
    });
  });

  describe('条纹', () => {
    it('striped 与 striped-flow 应该添加对应类', async () => {
      progress = await createProgress({ percentage: '60', striped: '', 'striped-flow': '' });

      const root = getRoot(progress);
      expect(root.classList.contains('ew-progress--striped')).toBe(true);
      expect(root.classList.contains('ew-progress--striped-flow')).toBe(true);
    });
  });

  describe('环形进度条', () => {
    it('应该渲染环形轨道与进度圆', async () => {
      progress = await createProgress({ percentage: '25', type: 'circle' });

      const root = getRoot(progress);
      expect(root.classList.contains('ew-progress--circle')).toBe(true);
      expect(progress.shadowRoot?.querySelector('.ew-progress__circle-track')).toBeTruthy();

      const bar = progress.shadowRoot?.querySelector('.ew-progress__circle-bar') as SVGCircleElement;
      const radius = (100 - 6) / 2;
      const circumference = 2 * Math.PI * radius;
      expect(bar.getAttribute('stroke-dasharray')).toBe(String(circumference));
      expect(Number(bar.getAttribute('stroke-dashoffset'))).toBeCloseTo(circumference * 0.75, 5);
      expect(bar.getAttribute('transform')).toBe('rotate(-90 50 50)');
    });

    it('环形应该在中心显示百分比文字', async () => {
      progress = await createProgress({ percentage: '80', type: 'circle' });

      const text = progress.shadowRoot?.querySelector('.ew-progress__circle-text') as HTMLElement;
      expect(text.textContent).toBe('80%');
    });

    it('环形不应用条纹类', async () => {
      progress = await createProgress({ percentage: '80', type: 'circle', striped: '' });

      expect(getRoot(progress).classList.contains('ew-progress--striped')).toBe(false);
    });
  });

  describe('自定义文字', () => {
    it('format 应该覆盖默认百分比文字', async () => {
      progress = await createProgress({ percentage: '30' });
      progress.format = (value) => `已完成 ${value / 10}/10`;

      await tick();
      expect(getText(progress).textContent).toBe('已完成 3/10');
      expect(getRoot(progress).getAttribute('aria-valuetext')).toBe('已完成 3/10');

      progress.format = undefined;
      await tick();
      expect(getText(progress).textContent).toBe('30%');
    });
  });
});

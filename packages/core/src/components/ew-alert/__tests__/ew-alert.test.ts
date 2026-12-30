import { describe, it, expect, afterEach, vi } from 'vitest';
import { EwAlert } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createAlert = async (
  attrs: Record<string, string> = {},
  inner = ''
): Promise<EwAlert> => {
  const alert = document.createElement('ew-alert') as EwAlert;
  Object.entries(attrs).forEach(([name, value]) => alert.setAttribute(name, value));
  if (inner) alert.innerHTML = inner;
  document.body.appendChild(alert);
  await tick();
  return alert;
};

const getRoot = (alert: EwAlert) => alert.shadowRoot?.querySelector('.ew-alert') as HTMLElement;
const getTitle = (alert: EwAlert) =>
  alert.shadowRoot?.querySelector('.ew-alert__title') as HTMLElement;
const getDescription = (alert: EwAlert) =>
  alert.shadowRoot?.querySelector('.ew-alert__description') as HTMLElement;
const getIcon = (alert: EwAlert) => alert.shadowRoot?.querySelector('.ew-alert__icon') as HTMLElement;
const getCloseButton = (alert: EwAlert) =>
  alert.shadowRoot?.querySelector('.ew-alert__close-btn') as HTMLElement;

describe('EwAlert', () => {
  let alert: EwAlert | null = null;

  afterEach(() => {
    if (alert && alert.parentNode) alert.parentNode.removeChild(alert);
    alert = null;
  });

  describe('基础渲染', () => {
    it('应该渲染提示容器与插槽', async () => {
      alert = await createAlert({ title: '提示' });

      expect(getRoot(alert).getAttribute('role')).toBe('alert');
      expect(alert.shadowRoot?.querySelector('slot[name="title"]')).toBeTruthy();
      expect(alert.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-alert');
    });

    it('默认类型为 info', async () => {
      alert = await createAlert({ title: '提示' });

      expect(getRoot(alert).classList.contains('ew-alert--info')).toBe(true);
    });

    it.each(['success', 'warning', 'error'])('应该支持 type=%s', async (type) => {
      alert = await createAlert({ title: '提示', type });

      expect(getRoot(alert).classList.contains(`ew-alert--${type}`)).toBe(true);
    });

    it('danger 会归一为 error', async () => {
      alert = await createAlert({ title: '提示', type: 'danger' });

      expect(getRoot(alert).classList.contains('ew-alert--error')).toBe(true);
      expect(getRoot(alert).classList.contains('ew-alert--danger')).toBe(false);
    });

    it('非法类型回退为 info', async () => {
      alert = await createAlert({ title: '提示', type: 'unknown' });

      expect(getRoot(alert).classList.contains('ew-alert--info')).toBe(true);
    });

    it('默认使用浅色主题', async () => {
      alert = await createAlert({ title: '提示' });

      expect(getRoot(alert).classList.contains('ew-alert--light')).toBe(true);
      expect(getRoot(alert).classList.contains('ew-alert--dark')).toBe(false);
    });

    it('effect=dark 应该使用深色背景', async () => {
      alert = await createAlert({ title: '提示', effect: 'dark' });

      expect(getRoot(alert).classList.contains('ew-alert--dark')).toBe(true);
    });

    it('center 应该让内容居中', async () => {
      alert = await createAlert({ title: '提示' });

      expect(getRoot(alert).classList.contains('ew-alert--center')).toBe(false);

      alert.setAttribute('center', '');
      await tick();

      expect(getRoot(alert).classList.contains('ew-alert--center')).toBe(true);
    });
  });

  describe('标题与描述', () => {
    it('应该渲染 title 与 description 属性', async () => {
      alert = await createAlert({ title: '标题', description: '描述内容' });

      expect(getTitle(alert).textContent).toBe('标题');
      expect(getDescription(alert).textContent).toBe('描述内容');
      expect(getTitle(alert).style.display).toBe('');
      expect(getDescription(alert).style.display).toBe('');
      expect(getRoot(alert).classList.contains('ew-alert--with-description')).toBe(true);
    });

    it('没有标题时隐藏标题区域', async () => {
      alert = await createAlert({ description: '只有描述' });

      expect(getTitle(alert).style.display).toBe('none');
      expect(getDescription(alert).style.display).toBe('');
    });

    it('标题与描述都为空时隐藏内容', async () => {
      alert = await createAlert({});

      expect(getTitle(alert).style.display).toBe('none');
      expect(getDescription(alert).style.display).toBe('none');
    });

    it('支持默认插槽作为描述', async () => {
      alert = await createAlert({ title: '标题' }, '插槽描述');
      await tick();

      expect(getDescription(alert).style.display).toBe('');
      expect(alert.textContent).toContain('插槽描述');
    });

    it('支持具名插槽作为标题', async () => {
      alert = await createAlert({}, '<span slot="title">插槽标题</span>');
      await tick();

      expect(getTitle(alert).style.display).toBe('');
      expect(alert.textContent).toContain('插槽标题');
    });

    it('标题属性变化后重新渲染', async () => {
      alert = await createAlert({ title: '旧标题' });

      alert.setAttribute('title', '新标题');
      await tick();

      expect(getTitle(alert).textContent).toBe('新标题');
    });
  });

  describe('图标', () => {
    it('默认不显示图标', async () => {
      alert = await createAlert({ title: '提示' });

      expect(getRoot(alert).classList.contains('ew-alert--with-icon')).toBe(false);
      expect(getIcon(alert).innerHTML).toBe('');
    });

    it('show-icon 应该显示对应类型的图标', async () => {
      alert = await createAlert({ title: '提示', 'show-icon': '', type: 'success' });

      expect(getRoot(alert).classList.contains('ew-alert--with-icon')).toBe(true);
      expect(getIcon(alert).innerHTML).toContain('<svg');
    });

    it('不同类型使用不同图标', async () => {
      alert = await createAlert({ title: '提示', 'show-icon': '', type: 'success' });
      const successIcon = getIcon(alert).innerHTML;

      alert.setAttribute('type', 'warning');
      await tick();
      const warningIcon = getIcon(alert).innerHTML;

      expect(warningIcon).not.toBe(successIcon);
      expect(warningIcon).toContain('<svg');
    });
  });

  describe('关闭', () => {
    it('默认不可关闭', async () => {
      alert = await createAlert({ title: '提示' });

      expect(getRoot(alert).classList.contains('ew-alert--closable')).toBe(false);
    });

    it('closable 应该渲染关闭按钮', async () => {
      alert = await createAlert({ title: '提示', closable: '' });

      expect(getRoot(alert).classList.contains('ew-alert--closable')).toBe(true);
      expect(getCloseButton(alert)).toBeTruthy();
      expect(getCloseButton(alert).getAttribute('aria-label')).toBe('关闭');
      expect(getCloseButton(alert).innerHTML).toContain('<svg');
    });

    it('close-text 应该替换关闭图标', async () => {
      alert = await createAlert({ title: '提示', closable: '', 'close-text': '知道了' });

      expect(getCloseButton(alert).textContent).toBe('知道了');
      expect(getCloseButton(alert).innerHTML).not.toContain('<svg');
    });

    it('点击关闭按钮应该隐藏并派发 close 事件', async () => {
      alert = await createAlert({ title: '提示', closable: '', type: 'warning' });
      const handler = vi.fn();
      alert.addEventListener('close', handler);

      getCloseButton(alert).click();

      expect(alert.getVisible()).toBe(false);
      expect(alert.hidden).toBe(true);
      expect(handler).toHaveBeenCalledTimes(1);
      expect(handler.mock.calls[0][0].detail).toEqual({ type: 'warning', title: '提示' });
    });

    it('重复关闭不会重复派发事件', async () => {
      alert = await createAlert({ title: '提示', closable: '' });
      const handler = vi.fn();
      alert.addEventListener('close', handler);

      alert.close();
      alert.close();

      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('open 应该重新显示并派发 open 事件', async () => {
      alert = await createAlert({ title: '提示', closable: '' });
      const handler = vi.fn();
      alert.addEventListener('open', handler);

      alert.close();
      alert.open();

      expect(alert.getVisible()).toBe(true);
      expect(alert.hidden).toBe(false);
      expect(handler).toHaveBeenCalledTimes(1);
    });

    it('setVisible 应该切换显示状态', async () => {
      alert = await createAlert({ title: '提示' });

      alert.setVisible(false);
      expect(alert.hidden).toBe(true);

      alert.setVisible(true);
      expect(alert.hidden).toBe(false);
    });
  });

  describe('静态属性', () => {
    it('应该注册 ew-alert', () => {
      expect(customElements.get('ew-alert')).toBe(EwAlert);
    });

    it('应该声明观察的属性', () => {
      expect(EwAlert.observedAttributes).toEqual([
        'title',
        'description',
        'type',
        'effect',
        'closable',
        'close-text',
        'show-icon',
        'center'
      ]);
    });
  });
});

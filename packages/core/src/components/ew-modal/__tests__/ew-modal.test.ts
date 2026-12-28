import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwModal } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwModal', () => {
  let modal: EwModal;

  beforeEach(() => {
    document.body.style.overflow = '';
    modal = document.createElement('ew-modal') as EwModal;
    document.body.appendChild(modal);
  });

  afterEach(() => {
    if (modal && modal.parentNode) {
      modal.parentNode.removeChild(modal);
    }
    document.body.style.overflow = '';
  });

  describe('基础渲染', () => {
    it('初始状态下不应该渲染内容', async () => {
      await tick();
      expect(modal.shadowRoot).toBeTruthy();
      expect(modal.shadowRoot?.innerHTML).toBe('');
    });

    it('应该通过 model-value 显示弹窗', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('title', '测试弹框');
      await tick();

      const overlay = modal.shadowRoot?.querySelector('.ew-modal');
      expect(overlay).toBeTruthy();
      expect(overlay?.classList.contains('ew-modal--visible')).toBe(true);
    });

    it('应该渲染背景遮罩与内容容器', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();

      const mask = modal.shadowRoot?.querySelector('.ew-modal__overlay');
      const content = modal.shadowRoot?.querySelector('.ew-modal__content');
      expect(mask).toBeTruthy();
      expect(mask?.classList.contains('ew-modal__overlay--visible')).toBe(true);
      expect(content).toBeTruthy();
      expect(content?.getAttribute('role')).toBe('dialog');
      expect(content?.getAttribute('aria-modal')).toBe('true');
    });

    it('应该包含插槽内容与注入样式', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();

      expect(modal.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(modal.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-modal');
    });

    it('关闭后应该清空渲染内容', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();

      modal.setAttribute('model-value', 'false');
      await tick();
      expect(modal.shadowRoot?.innerHTML).toBe('');
    });
  });

  describe('标题与尺寸', () => {
    it('应该显示标题', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('title', '测试标题');
      await tick();

      const titleElement = modal.shadowRoot?.querySelector('.ew-modal__title');
      expect(titleElement?.textContent).toBe('测试标题');
    });

    it('未设置标题时应该渲染空标题', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal__title')?.textContent).toBe('');
    });

    it('应该支持 width 属性', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('width', '420px');
      await tick();

      const content = modal.shadowRoot?.querySelector('.ew-modal__content') as HTMLElement;
      expect(content.style.width).toBe('420px');
    });

    it('width 为数字时应该按像素处理', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('width', '360');
      await tick();

      const content = modal.shadowRoot?.querySelector('.ew-modal__content') as HTMLElement;
      expect(content.style.width).toBe('360px');
    });

    it('应该支持 top 属性', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('top', '20vh');
      await tick();

      const content = modal.shadowRoot?.querySelector('.ew-modal__content') as HTMLElement;
      expect(content.style.marginTop).toBe('20vh');
    });

    it('默认 top 应该为 15vh', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();

      const content = modal.shadowRoot?.querySelector('.ew-modal__content') as HTMLElement;
      expect(content.style.marginTop).toBe('15vh');
    });

    it('应该支持 fullscreen 属性', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('fullscreen', '');
      await tick();

      const root = modal.shadowRoot?.querySelector('.ew-modal');
      const content = modal.shadowRoot?.querySelector('.ew-modal__content') as HTMLElement;
      expect(root?.classList.contains('ew-modal--full')).toBe(true);
      expect(content.style.marginTop).toBe('0px');
      expect(content.style.width).toBe('');
    });

    it('应该支持 center 属性', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('center', '');
      modal.setAttribute('show-confirm-button', '');
      await tick();

      const root = modal.shadowRoot?.querySelector('.ew-modal');
      const footer = modal.shadowRoot?.querySelector('.ew-modal__footer');
      expect(root?.classList.contains('ew-modal--center')).toBe(true);
      expect(footer?.classList.contains('ew-modal__footer--center')).toBe(true);
    });
  });

  describe('关闭按钮与底部按钮', () => {
    it('默认显示关闭按钮', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal__close')).toBeTruthy();
    });

    it('show-close="false" 时应该隐藏关闭按钮', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('show-close', 'false');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal__close')).toBeNull();
    });

    it('默认不显示底部按钮', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal__footer')).toBeNull();
      expect(modal.shadowRoot?.querySelector('.ew-modal__btn')).toBeNull();
    });

    it('应该显示取消和确认按钮及默认文案', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('show-cancel-button', '');
      modal.setAttribute('show-confirm-button', '');
      await tick();

      const cancelButton = modal.shadowRoot?.querySelector('.ew-modal__btn');
      const confirmButton = modal.shadowRoot?.querySelector('.ew-modal__btn--confirm');
      expect(cancelButton?.textContent).toBe('取消');
      expect(confirmButton?.textContent).toBe('确定');
    });

    it('应该支持自定义按钮文本', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('show-cancel-button', '');
      modal.setAttribute('show-confirm-button', '');
      modal.setAttribute('cancel-button-text', '取消操作');
      modal.setAttribute('confirm-button-text', '确认操作');
      await tick();

      const buttons = modal.shadowRoot?.querySelectorAll('.ew-modal__btn');
      expect(buttons?.[0]?.textContent).toBe('取消操作');
      expect(buttons?.[1]?.textContent).toBe('确认操作');
    });

    it('只显示确认按钮时底部只渲染一个按钮', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('show-confirm-button', '');
      await tick();

      const buttons = modal.shadowRoot?.querySelectorAll('.ew-modal__btn');
      expect(buttons).toHaveLength(1);
      expect(buttons?.[0]?.classList.contains('ew-modal__btn--confirm')).toBe(true);
    });
  });

  describe('关闭行为', () => {
    const openModal = async (attributes: Record<string, string> = {}) => {
      Object.entries({ 'model-value': 'true', ...attributes }).forEach(([name, value]) =>
        modal.setAttribute(name, value)
      );
      await tick();
    };

    it('点击关闭按钮应该关闭弹窗并派发事件', async () => {
      await openModal();
      const closeHandler = vi.fn();
      const updateHandler = vi.fn();
      modal.addEventListener('close', closeHandler);
      modal.addEventListener('update:model-value', updateHandler);

      (modal.shadowRoot?.querySelector('.ew-modal__close') as HTMLElement).dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
      await tick();

      expect(closeHandler).toHaveBeenCalledTimes(1);
      expect(updateHandler).toHaveBeenCalledTimes(1);
      expect((updateHandler.mock.calls[0][0] as CustomEvent).detail).toBe(false);
      expect(modal.getAttribute('model-value')).toBe('false');
      expect(modal.shadowRoot?.innerHTML).toBe('');
    });

    it('点击确认按钮应该派发 confirm 与 close 事件', async () => {
      await openModal({ 'show-confirm-button': '', 'show-cancel-button': '' });
      const confirmHandler = vi.fn();
      const closeHandler = vi.fn();
      modal.addEventListener('confirm', confirmHandler);
      modal.addEventListener('close', closeHandler);

      (modal.shadowRoot?.querySelector('.ew-modal__btn--confirm') as HTMLElement).dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
      await tick();

      expect(confirmHandler).toHaveBeenCalledTimes(1);
      expect(closeHandler).toHaveBeenCalledTimes(1);
      expect(modal.shadowRoot?.innerHTML).toBe('');
    });

    it('点击取消按钮应该派发 cancel 与 close 事件', async () => {
      await openModal({ 'show-confirm-button': '', 'show-cancel-button': '' });
      const cancelHandler = vi.fn();
      const closeHandler = vi.fn();
      modal.addEventListener('cancel', cancelHandler);
      modal.addEventListener('close', closeHandler);

      (modal.shadowRoot?.querySelector('.ew-modal__btn') as HTMLElement).dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
      await tick();

      expect(cancelHandler).toHaveBeenCalledTimes(1);
      expect(closeHandler).toHaveBeenCalledTimes(1);
    });

    it('点击遮罩应该关闭弹窗', async () => {
      await openModal();
      (modal.shadowRoot?.querySelector('.ew-modal__overlay') as HTMLElement).dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
      await tick();
      expect(modal.shadowRoot?.innerHTML).toBe('');
    });

    it('点击弹窗内容不应该关闭弹窗', async () => {
      await openModal();
      (modal.shadowRoot?.querySelector('.ew-modal__content') as HTMLElement).dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();
    });

    it('close-on-click-modal="false" 时点击遮罩不关闭', async () => {
      await openModal({ 'close-on-click-modal': 'false' });
      (modal.shadowRoot?.querySelector('.ew-modal__overlay') as HTMLElement).dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();
    });

    it('按下 Esc 应该关闭弹窗', async () => {
      await openModal();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await tick();
      expect(modal.shadowRoot?.innerHTML).toBe('');
    });

    it('close-on-press-escape="false" 时 Esc 不关闭', async () => {
      await openModal({ 'close-on-press-escape': 'false' });
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();
    });

    it('非 Esc 按键不应该关闭弹窗', async () => {
      await openModal();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();
    });

    it('弹窗隐藏时按下 Esc 不应该报错', async () => {
      await tick();
      expect(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))).not.toThrow();
    });
  });

  describe('滚动锁定', () => {
    it('打开弹窗时应该锁定页面滚动，关闭后恢复', async () => {
      document.body.style.overflow = 'auto';
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(document.body.style.overflow).toBe('hidden');

      modal.setAttribute('model-value', 'false');
      await tick();
      expect(document.body.style.overflow).toBe('auto');
    });

    it('lock-scroll="false" 时不应该锁定页面滚动', async () => {
      document.body.style.overflow = 'auto';
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('lock-scroll', 'false');
      await tick();
      expect(document.body.style.overflow).toBe('auto');
    });

    it('组件移除时应该恢复页面滚动', async () => {
      document.body.style.overflow = 'auto';
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(document.body.style.overflow).toBe('hidden');

      modal.remove();
      expect(document.body.style.overflow).toBe('auto');
    });
  });

  describe('append-to-body', () => {
    it('打开后应该挂载到 body', async () => {
      const container = document.createElement('div');
      const appendModal = document.createElement('ew-modal') as EwModal;
      appendModal.setAttribute('model-value', 'true');
      appendModal.setAttribute('append-to-body', '');
      container.appendChild(appendModal);
      document.body.appendChild(container);
      await tick();

      expect(appendModal.parentElement).toBe(document.body);
      expect(appendModal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();

      appendModal.remove();
      container.remove();
    });
  });

  describe('公共方法', () => {
    it('应该响应 showModal 方法', async () => {
      await tick();
      expect(modal.shadowRoot?.innerHTML).toBe('');

      modal.showModal();
      await tick();

      expect(modal.getAttribute('model-value')).toBe('true');
      expect(modal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();
    });

    it('应该响应 hideModal 方法', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')).toBeTruthy();

      modal.hideModal();
      await tick();

      expect(modal.getAttribute('model-value')).toBe('false');
      expect(modal.shadowRoot?.innerHTML).toBe('');
    });

    it('重复调用 showModal 应该保持显示状态', async () => {
      modal.showModal();
      modal.showModal();
      await tick();
      expect(modal.shadowRoot?.querySelectorAll('.ew-modal')).toHaveLength(1);
    });
  });

  describe('属性监听与生命周期', () => {
    it('应该监听 title 属性变化', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('title', '标题一');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal__title')?.textContent).toBe('标题一');

      modal.setAttribute('title', '标题二');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal__title')?.textContent).toBe('标题二');
    });

    it('应该监听 fullscreen 属性变化', async () => {
      modal.setAttribute('model-value', 'true');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')?.classList.contains('ew-modal--full')).toBe(false);

      modal.setAttribute('fullscreen', '');
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal')?.classList.contains('ew-modal--full')).toBe(true);
    });

    it('重复渲染不应该重复绑定键盘事件', async () => {
      const spy = vi.spyOn(document, 'addEventListener');
      modal.setAttribute('model-value', 'true');
      await tick();
      modal.setAttribute('title', '新标题');
      await tick();

      const keydownCalls = spy.mock.calls.filter(([name]) => name === 'keydown');
      expect(keydownCalls).toHaveLength(0);

      spy.mockRestore();
    });

    it('组件移除时应该解绑键盘事件', async () => {
      const spy = vi.spyOn(document, 'removeEventListener');
      modal.remove();

      const removedEvents = spy.mock.calls.map(([name]) => name);
      expect(removedEvents).toContain('keydown');

      spy.mockRestore();
    });
  });

  describe('组合使用', () => {
    it('应该支持多个属性组合', async () => {
      modal.setAttribute('model-value', 'true');
      modal.setAttribute('title', '组合弹窗');
      modal.setAttribute('width', '480px');
      modal.setAttribute('top', '10vh');
      modal.setAttribute('center', '');
      modal.setAttribute('show-cancel-button', '');
      modal.setAttribute('show-confirm-button', '');
      modal.setAttribute('cancel-button-text', '关闭');
      modal.setAttribute('confirm-button-text', '保存');
      await tick();

      const root = modal.shadowRoot?.querySelector('.ew-modal');
      const content = modal.shadowRoot?.querySelector('.ew-modal__content') as HTMLElement;
      const buttons = modal.shadowRoot?.querySelectorAll('.ew-modal__btn');

      expect(root?.classList.contains('ew-modal--center')).toBe(true);
      expect(content.style.width).toBe('480px');
      expect(content.style.marginTop).toBe('10vh');
      expect(modal.shadowRoot?.querySelector('.ew-modal__title')?.textContent).toBe('组合弹窗');
      expect(buttons?.[0]?.textContent).toBe('关闭');
      expect(buttons?.[1]?.textContent).toBe('保存');
    });

    it('打开再关闭后应该保持属性与状态一致', async () => {
      modal.setAttribute('title', '状态测试');
      modal.showModal();
      await tick();
      expect(modal.getAttribute('model-value')).toBe('true');

      modal.hideModal();
      await tick();
      expect(modal.getAttribute('model-value')).toBe('false');
      expect(modal.shadowRoot?.innerHTML).toBe('');

      modal.showModal();
      await tick();
      expect(modal.shadowRoot?.querySelector('.ew-modal__title')?.textContent).toBe('状态测试');
    });
  });
});
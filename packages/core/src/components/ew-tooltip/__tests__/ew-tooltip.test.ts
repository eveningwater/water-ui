import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwTooltip } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

const createRect = (rect: Partial<DOMRect>): DOMRect =>
  ({
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0,
    toJSON: () => ({}),
    ...rect
  }) as DOMRect;

describe('EwTooltip', () => {
  let tooltip: EwTooltip;

  const createTooltip = async (attributes: Record<string, string> = {}) => {
    tooltip = document.createElement('ew-tooltip') as EwTooltip;
    Object.entries(attributes).forEach(([name, value]) => tooltip.setAttribute(name, value));
    document.body.appendChild(tooltip);
    await tick();
    return tooltip;
  };

  const getPopper = () =>
    tooltip.shadowRoot?.querySelector('.ew-tooltip__popper') as HTMLElement;

  const getArrow = () => tooltip.shadowRoot?.querySelector('.ew-tooltip__arrow') as HTMLElement;

  /** 固定触发元素与浮层的尺寸，便于断言定位结果 */
  const mockRects = (
    hostRect: Partial<DOMRect> = { top: 300, left: 300, right: 400, bottom: 340, width: 100, height: 40 },
    popperRect: Partial<DOMRect> = { width: 120, height: 40 }
  ) => {
    vi.spyOn(tooltip, 'getBoundingClientRect').mockReturnValue(createRect(hostRect));
    const popper = getPopper();
    vi.spyOn(popper, 'getBoundingClientRect').mockReturnValue(createRect(popperRect));
    return popper;
  };

  beforeEach(async () => {
    await createTooltip({ content: '提示内容' });
  });

  afterEach(() => {
    if (tooltip && tooltip.parentNode) {
      tooltip.parentNode.removeChild(tooltip);
    }
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  describe('基础渲染', () => {
    it('应该正确渲染插槽与浮层', () => {
      expect(tooltip.shadowRoot).toBeTruthy();
      expect(tooltip.shadowRoot?.querySelector('slot')).toBeTruthy();
      expect(getPopper()).toBeTruthy();
    });

    it('浮层应该具备无障碍属性', () => {
      const popper = getPopper();
      expect(popper.getAttribute('role')).toBe('tooltip');
      expect(popper.getAttribute('aria-hidden')).toBe('true');
      expect(popper.id).toMatch(/^ew-tooltip-\d+$/);
    });

    it('应该注入样式', () => {
      expect(tooltip.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-tooltip__popper');
    });

    it('默认效果为暗色', () => {
      expect(getPopper().classList.contains('is-dark')).toBe(true);
    });

    it('默认位置为 bottom', () => {
      expect(getPopper().getAttribute('data-placement')).toBe('bottom');
    });

    it('默认不可见', () => {
      expect(getPopper().classList.contains('is-visible')).toBe(false);
      expect(tooltip.hasAttribute('visible')).toBe(false);
      expect(tooltip.hasAttribute('aria-describedby')).toBe(false);
    });
  });

  describe('内容', () => {
    it('content 属性应该作为默认内容', () => {
      const contentSlot = tooltip.shadowRoot?.querySelector('slot[name="content"]') as HTMLSlotElement;
      expect(contentSlot).toBeTruthy();
      expect(contentSlot.textContent).toBe('提示内容');
    });

    it('修改 content 后应该更新内容', async () => {
      tooltip.setAttribute('content', '新的提示');
      await tick();
      const contentSlot = tooltip.shadowRoot?.querySelector('slot[name="content"]') as HTMLSlotElement;
      expect(contentSlot.textContent).toBe('新的提示');
    });

    it('应该支持 content 插槽自定义内容', () => {
      const custom = document.createElement('strong');
      custom.setAttribute('slot', 'content');
      custom.textContent = '自定义内容';
      tooltip.appendChild(custom);

      const contentSlot = tooltip.shadowRoot?.querySelector('slot[name="content"]') as HTMLSlotElement;
      expect(contentSlot.assignedNodes().length).toBe(1);
      expect(contentSlot.assignedNodes()[0].textContent).toBe('自定义内容');
    });

    it('应该支持 max-width 数字与字符串', async () => {
      tooltip.setAttribute('max-width', '200');
      await tick();
      expect(getPopper().style.maxWidth).toBe('200px');

      tooltip.setAttribute('max-width', '50%');
      await tick();
      expect(getPopper().style.maxWidth).toBe('50%');
    });
  });

  describe('效果与位置', () => {
    it('应该支持 light 效果', async () => {
      tooltip.setAttribute('effect', 'light');
      await tick();
      expect(getPopper().classList.contains('is-light')).toBe(true);
      expect(getPopper().classList.contains('is-dark')).toBe(false);
    });

    it('非法效果值应该回退为暗色', async () => {
      tooltip.setAttribute('effect', 'unknown');
      await tick();
      expect(getPopper().classList.contains('is-dark')).toBe(true);
    });

    it('非法位置值应该回退为 bottom', async () => {
      tooltip.setAttribute('placement', 'unknown');
      await tick();
      expect(getPopper().getAttribute('data-placement')).toBe('bottom');
    });

    it.each([
      ['top', '252px', '290px'],
      ['bottom', '348px', '290px'],
      ['top-start', '252px', '300px'],
      ['top-end', '252px', '280px'],
      ['bottom-start', '348px', '300px'],
      ['bottom-end', '348px', '280px'],
      ['left', '300px', '172px'],
      ['right', '300px', '408px']
    ])('placement="%s" 应该定位到 top=%s left=%s', async (placement, top, left) => {
      tooltip.setAttribute('placement', placement);
      await tick();
      mockRects();

      tooltip.show();

      expect(getPopper().getAttribute('data-placement')).toBe(placement);
      expect(getPopper().style.top).toBe(top);
      expect(getPopper().style.left).toBe(left);
    });

    it('应该支持 offset 偏移', async () => {
      tooltip.setAttribute('placement', 'top');
      tooltip.setAttribute('offset', '10');
      await tick();
      mockRects();

      tooltip.show();

      expect(getPopper().style.top).toBe('250px');
    });

    it('非法 offset 应该回退为默认 8px', async () => {
      tooltip.setAttribute('placement', 'top');
      tooltip.setAttribute('offset', 'invalid');
      await tick();
      mockRects();

      tooltip.show();

      expect(getPopper().style.top).toBe('252px');
    });

    it('空间不足时应该翻转到另一侧', async () => {
      tooltip.setAttribute('placement', 'top');
      await tick();
      mockRects({ top: 10, left: 300, right: 400, bottom: 50, width: 100, height: 40 });

      tooltip.show();

      expect(getPopper().getAttribute('data-placement')).toBe('bottom');
      expect(getPopper().style.top).toBe('58px');
    });

    it('超出视口时应该平移回视口内', async () => {
      tooltip.setAttribute('placement', 'top-start');
      await tick();
      mockRects({ top: 300, left: 0, right: 100, bottom: 340, width: 100, height: 40 });

      tooltip.show();

      expect(getPopper().style.left).toBe('5px');
    });

    it('箭头应该指向触发元素中心', async () => {
      tooltip.setAttribute('placement', 'top');
      await tick();
      mockRects();

      tooltip.show();

      expect(getArrow().style.left).toBe('60px');
    });

    it('update() 应该重新计算位置', async () => {
      tooltip.setAttribute('placement', 'bottom');
      await tick();
      mockRects();
      tooltip.show();
      expect(getPopper().style.top).toBe('348px');

      vi.spyOn(tooltip, 'getBoundingClientRect').mockReturnValue(
        createRect({ top: 400, left: 300, right: 400, bottom: 440, width: 100, height: 40 })
      );
      tooltip.update();

      expect(getPopper().style.top).toBe('448px');
    });
  });

  describe('显示与隐藏', () => {
    it('show() 应该显示浮层并派发事件', () => {
      const onShow = vi.fn();
      const onUpdate = vi.fn();
      tooltip.addEventListener('show', onShow);
      tooltip.addEventListener('update:visible', onUpdate);

      tooltip.show();

      expect(tooltip.hasAttribute('visible')).toBe(true);
      expect(getPopper().classList.contains('is-visible')).toBe(true);
      expect(getPopper().getAttribute('aria-hidden')).toBe('false');
      expect(tooltip.getAttribute('aria-describedby')).toBe(getPopper().id);
      expect(onShow).toHaveBeenCalledTimes(1);
      expect((onShow.mock.calls[0][0] as CustomEvent).detail).toEqual({ placement: 'bottom' });
      expect((onUpdate.mock.calls[0][0] as CustomEvent).detail).toBe(true);
    });

    it('hide() 应该隐藏浮层并派发事件', () => {
      tooltip.show();

      const onHide = vi.fn();
      const onUpdate = vi.fn();
      tooltip.addEventListener('hide', onHide);
      tooltip.addEventListener('update:visible', onUpdate);

      tooltip.hide();

      expect(tooltip.hasAttribute('visible')).toBe(false);
      expect(getPopper().classList.contains('is-visible')).toBe(false);
      expect(getPopper().getAttribute('aria-hidden')).toBe('true');
      expect(tooltip.hasAttribute('aria-describedby')).toBe(false);
      expect(onHide).toHaveBeenCalledTimes(1);
      expect((onUpdate.mock.calls[0][0] as CustomEvent).detail).toBe(false);
    });

    it('重复调用 show() 不应该重复派发事件', () => {
      const onShow = vi.fn();
      tooltip.addEventListener('show', onShow);

      tooltip.show();
      tooltip.show();

      expect(onShow).toHaveBeenCalledTimes(1);
    });

    it('visible 属性初始存在时应该直接显示且不派发事件', async () => {
      if (tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);

      const onShow = vi.fn();
      tooltip = document.createElement('ew-tooltip') as EwTooltip;
      tooltip.setAttribute('content', '默认显示');
      tooltip.setAttribute('visible', '');
      tooltip.addEventListener('show', onShow);
      document.body.appendChild(tooltip);
      await tick();

      expect(getPopper().classList.contains('is-visible')).toBe(true);
      expect(onShow).not.toHaveBeenCalled();
    });

    it('disabled 时 show() 不应该生效', async () => {
      tooltip.setAttribute('disabled', '');
      await tick();

      tooltip.show();

      expect(tooltip.hasAttribute('visible')).toBe(false);
      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });

    it('显示状态下添加 disabled 应该隐藏浮层', async () => {
      tooltip.show();
      expect(getPopper().classList.contains('is-visible')).toBe(true);

      tooltip.setAttribute('disabled', '');
      await tick();

      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });
  });

  describe('hover 触发', () => {
    it('鼠标移入应该显示，移出延迟隐藏', () => {
      vi.useFakeTimers();

      tooltip.dispatchEvent(new MouseEvent('mouseenter'));
      expect(getPopper().classList.contains('is-visible')).toBe(true);

      tooltip.dispatchEvent(new MouseEvent('mouseleave'));
      vi.advanceTimersByTime(199);
      expect(getPopper().classList.contains('is-visible')).toBe(true);

      vi.advanceTimersByTime(1);
      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });

    it('show-after 应该延迟显示', () => {
      vi.useFakeTimers();
      tooltip.setAttribute('show-after', '100');

      tooltip.dispatchEvent(new MouseEvent('mouseenter'));
      expect(getPopper().classList.contains('is-visible')).toBe(false);

      vi.advanceTimersByTime(100);
      expect(getPopper().classList.contains('is-visible')).toBe(true);
    });

    it('延迟期间移出应该取消显示', () => {
      vi.useFakeTimers();
      tooltip.setAttribute('show-after', '100');

      tooltip.dispatchEvent(new MouseEvent('mouseenter'));
      tooltip.dispatchEvent(new MouseEvent('mouseleave'));
      vi.advanceTimersByTime(200);

      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });

    it('非法 hide-after 应该使用默认延迟', () => {
      vi.useFakeTimers();
      tooltip.setAttribute('hide-after', 'invalid');

      tooltip.show();
      tooltip.dispatchEvent(new MouseEvent('mouseleave'));
      vi.advanceTimersByTime(200);

      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });
  });

  describe('click 触发', () => {
    it('点击应该切换显示与隐藏', async () => {
      tooltip.setAttribute('trigger', 'click');
      await tick();

      tooltip.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(getPopper().classList.contains('is-visible')).toBe(true);

      tooltip.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });

    it('点击外部应该关闭浮层', async () => {
      tooltip.setAttribute('trigger', 'click');
      await tick();
      tooltip.show();
      expect(getPopper().classList.contains('is-visible')).toBe(true);

      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });

    it('hover 触发时点击不应该切换', () => {
      tooltip.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });
  });

  describe('focus 触发', () => {
    it('聚焦显示，失焦隐藏', async () => {
      tooltip.setAttribute('trigger', 'focus');
      tooltip.setAttribute('hide-after', '0');
      await tick();

      tooltip.dispatchEvent(new FocusEvent('focusin'));
      expect(getPopper().classList.contains('is-visible')).toBe(true);

      tooltip.dispatchEvent(new FocusEvent('focusout'));
      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });
  });

  describe('manual 触发', () => {
    it('手动模式下鼠标与点击都不应该触发', async () => {
      tooltip.setAttribute('trigger', 'manual');
      await tick();

      tooltip.dispatchEvent(new MouseEvent('mouseenter'));
      tooltip.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });

    it('手动模式下方法依然可用', async () => {
      tooltip.setAttribute('trigger', 'manual');
      await tick();

      tooltip.show();
      expect(getPopper().classList.contains('is-visible')).toBe(true);

      tooltip.hide();
      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });
  });

  describe('属性变更', () => {
    it('显示状态下修改 content 应该保持显示并更新内容', async () => {
      tooltip.show();
      tooltip.setAttribute('content', '更新后的内容');
      await tick();

      expect(getPopper().classList.contains('is-visible')).toBe(true);
      const contentSlot = tooltip.shadowRoot?.querySelector('slot[name="content"]') as HTMLSlotElement;
      expect(contentSlot.textContent).toBe('更新后的内容');
    });

    it('显示状态下修改 placement 应该重新定位', async () => {
      tooltip.show();
      mockRects();
      tooltip.setAttribute('placement', 'top');
      await tick();

      expect(getPopper().getAttribute('data-placement')).toBe('top');
    });

    it('trigger 变更后应该使用新的触发方式', async () => {
      tooltip.setAttribute('trigger', 'click');
      await tick();
      tooltip.dispatchEvent(new MouseEvent('mouseenter'));
      expect(getPopper().classList.contains('is-visible')).toBe(false);

      tooltip.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(getPopper().classList.contains('is-visible')).toBe(true);
    });
  });

  describe('生命周期', () => {
    it('移除组件时应该关闭浮层', () => {
      tooltip.show();
      tooltip.remove();

      expect(getPopper().classList.contains('is-visible')).toBe(false);
    });

    it('移除组件后外部点击不应该报错', () => {
      tooltip.setAttribute('trigger', 'click');
      tooltip.remove();

      expect(() =>
        document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      ).not.toThrow();
    });
  });
});

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { EwScrollbar } from '../index';

const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

class ResizeObserverMock {
  static instances: ResizeObserverMock[] = [];

  callback: ResizeObserverCallback;
  observed: Element[] = [];
  disconnected = false;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    ResizeObserverMock.instances.push(this);
  }

  observe(target: Element): void {
    this.observed.push(target);
  }

  unobserve(): void {}

  disconnect(): void {
    this.disconnected = true;
  }

  trigger(): void {
    this.callback([], this as unknown as ResizeObserver);
  }
}

describe('EwScrollbar', () => {
  let scrollbar: EwScrollbar;

  beforeEach(() => {
    scrollbar = document.createElement('ew-scrollbar') as EwScrollbar;
    document.body.appendChild(scrollbar);
  });

  afterEach(() => {
    if (scrollbar && scrollbar.parentNode) {
      scrollbar.parentNode.removeChild(scrollbar);
    }
  });

  describe('基础功能', () => {
    it('应该正确渲染滚动条组件', async () => {
      await tick();
      expect(scrollbar.shadowRoot?.querySelector('.ew-scrollbar')).toBeTruthy();
      expect(scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap')).toBeTruthy();
      expect(scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view')).toBeTruthy();
    });

    it('应该注入组件样式与默认插槽', async () => {
      await tick();
      expect(scrollbar.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-scrollbar');
      expect(scrollbar.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该默认隐藏原生滚动条并保证视图位于包裹容器内', async () => {
      await tick();
      const wrap = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap');
      const view = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view');
      expect(wrap?.classList.contains('ew-scrollbar__wrap--hidden-default')).toBe(true);
      expect(view?.parentElement).toBe(wrap);
    });

    it('应该使用默认的 div 标签', async () => {
      await tick();
      const viewElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view');
      expect(viewElement?.tagName.toLowerCase()).toBe('div');
    });

    it('应该支持自定义标签', async () => {
      scrollbar.setAttribute('tag', 'section');
      await tick();
      const viewElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view');
      expect(viewElement?.tagName.toLowerCase()).toBe('section');
    });

    it('切换 tag 后应该重新渲染视图容器', async () => {
      await tick();
      scrollbar.setAttribute('tag', 'ul');
      await tick();
      expect(scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view')?.tagName.toLowerCase()).toBe('ul');

      scrollbar.setAttribute('tag', 'div');
      await tick();
      expect(scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view')?.tagName.toLowerCase()).toBe('div');
    });
  });

  describe('高度设置', () => {
    it('应该支持 height 属性', async () => {
      scrollbar.setAttribute('height', '300px');
      await tick();
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.height).toBe('300px');
    });

    it('应该支持数字类型的 height', async () => {
      scrollbar.setAttribute('height', '200');
      await tick();
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.height).toBe('200px');
    });

    it('应该把 height 同步到包裹容器', async () => {
      scrollbar.setAttribute('height', '260px');
      await tick();
      const wrapElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap') as HTMLElement;
      expect(wrapElement.style.height).toBe('260px');
    });

    it('应该支持 max-height 属性', async () => {
      scrollbar.setAttribute('max-height', '400px');
      await tick();
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.maxHeight).toBe('400px');
    });

    it('应该支持数字类型的 max-height', async () => {
      scrollbar.setAttribute('max-height', '320');
      await tick();
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      const wrapElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap') as HTMLElement;
      expect(scrollbarElement.style.maxHeight).toBe('320px');
      expect(wrapElement.style.maxHeight).toBe('320px');
    });
  });

  describe('样式类名', () => {
    it('应该支持 wrap-class 属性', async () => {
      scrollbar.setAttribute('wrap-class', 'custom-wrap');
      await tick();
      const wrapElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap');
      expect(wrapElement?.classList.contains('custom-wrap')).toBe(true);
    });

    it('应该支持 view-class 属性', async () => {
      scrollbar.setAttribute('view-class', 'custom-view');
      await tick();
      const viewElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view');
      expect(viewElement?.classList.contains('custom-view')).toBe(true);
    });
  });

  describe('样式属性', () => {
    it('应该支持 wrap-style 属性', async () => {
      scrollbar.setAttribute('wrap-style', 'background: red;');
      await tick();
      const wrapElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap') as HTMLElement;
      expect(wrapElement.style.background).toBe('red');
    });

    it('应该支持 view-style 属性', async () => {
      scrollbar.setAttribute('view-style', 'color: blue;');
      await tick();
      const viewElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view') as HTMLElement;
      expect(viewElement.style.color).toBe('blue');
    });
  });

  describe('滚动条行为', () => {
    it('应该支持 always 属性', async () => {
      scrollbar.setAttribute('always', '');
      await tick();
      const verticalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical');
      const horizontalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-horizontal');
      expect(verticalBar?.classList.contains('is-visible')).toBe(true);
      expect(horizontalBar?.classList.contains('is-visible')).toBe(true);
      expect(verticalBar?.classList.contains('is-always')).toBe(true);
      expect(horizontalBar?.classList.contains('is-always')).toBe(true);
    });

    it('内容未超出时默认隐藏滚动条', async () => {
      await tick();
      const verticalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical');
      const horizontalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-horizontal');
      expect(verticalBar?.classList.contains('is-visible')).toBe(false);
      expect(horizontalBar?.classList.contains('is-visible')).toBe(false);
      expect(verticalBar?.classList.contains('is-always')).toBe(false);
    });

    it('应该支持 min-size 属性', async () => {
      scrollbar.setAttribute('min-size', '30');
      await tick();
      expect(scrollbar.getAttribute('min-size')).toBe('30');
    });

    it('min-size 应该作为滑块的尺寸下限', async () => {
      scrollbar.setAttribute('min-size', '40');
      await tick();
      scrollbar.forceUpdateScrollbar();
      const verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      const horizontalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-horizontal .ew-scrollbar__thumb'
      ) as HTMLElement;
      expect(verticalThumb.style.height).toBe('40px');
      expect(horizontalThumb.style.width).toBe('40px');
    });

    it('未设置 min-size 时滑块最小尺寸为 20px', async () => {
      await tick();
      scrollbar.forceUpdateScrollbar();
      const verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      expect(verticalThumb.style.height).toBe('20px');
    });
  });

  describe('滚动条元素', () => {
    it('应该包含垂直滚动条', async () => {
      await tick();
      const verticalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical');
      const verticalThumb = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb');
      expect(verticalBar).toBeTruthy();
      expect(verticalThumb).toBeTruthy();
    });

    it('应该包含水平滚动条', async () => {
      await tick();
      const horizontalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-horizontal');
      const horizontalThumb = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-horizontal .ew-scrollbar__thumb');
      expect(horizontalBar).toBeTruthy();
      expect(horizontalThumb).toBeTruthy();
    });
  });

  describe('scroll 事件', () => {
    it('滚动包裹容器时应该触发 scroll 事件并携带滚动位置', async () => {
      await tick();
      const wrap = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap') as HTMLElement;
      const handler = vi.fn();
      scrollbar.addEventListener('scroll', handler);

      scrollbar.scrollTo({ top: 40, left: 12 });
      wrap.dispatchEvent(new Event('scroll'));

      expect(handler).toHaveBeenCalledTimes(1);
      const detail = (handler.mock.calls[0][0] as CustomEvent).detail;
      expect(detail).toEqual({ scrollTop: 40, scrollLeft: 12 });

      scrollbar.removeEventListener('scroll', handler);
    });

    it('scroll 事件应该更新滚动条滑块位置', async () => {
      await tick();
      const wrap = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap') as HTMLElement;
      const handler = vi.fn();
      scrollbar.addEventListener('scroll', handler);

      wrap.dispatchEvent(new Event('scroll'));

      expect(handler).toHaveBeenCalledTimes(1);
      const verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      expect(verticalThumb.style.transform).toBe('translateY(0px)');

      scrollbar.removeEventListener('scroll', handler);
    });
  });

  describe('拖拽交互', () => {
    it('拖拽垂直滑块时应该添加拖拽状态，松开后移除', async () => {
      await tick();
      const verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;

      verticalThumb.dispatchEvent(new MouseEvent('mousedown', { clientY: 10, bubbles: true }));
      expect(verticalThumb.classList.contains('is-dragging')).toBe(true);
      expect(document.body.style.cursor).toBe('grabbing');

      document.dispatchEvent(new MouseEvent('mousemove', { clientY: 20 }));
      document.dispatchEvent(new MouseEvent('mouseup'));

      expect(verticalThumb.classList.contains('is-dragging')).toBe(false);
      expect(document.body.style.cursor).toBe('');
    });

    it('拖拽水平滑块时应该添加拖拽状态，松开后移除', async () => {
      await tick();
      const horizontalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-horizontal .ew-scrollbar__thumb'
      ) as HTMLElement;

      horizontalThumb.dispatchEvent(new MouseEvent('mousedown', { clientX: 10, bubbles: true }));
      expect(horizontalThumb.classList.contains('is-dragging')).toBe(true);

      document.dispatchEvent(new MouseEvent('mousemove', { clientX: 20 }));
      document.dispatchEvent(new MouseEvent('mouseup'));

      expect(horizontalThumb.classList.contains('is-dragging')).toBe(false);
    });
  });

  describe('尺寸监听', () => {
    const originalResizeObserver = (globalThis as { ResizeObserver?: unknown }).ResizeObserver;

    afterEach(() => {
      (globalThis as { ResizeObserver?: unknown }).ResizeObserver = originalResizeObserver;
      ResizeObserverMock.instances = [];
    });

    const createWithObserver = async (attributes: Record<string, string> = {}) => {
      (globalThis as { ResizeObserver?: unknown }).ResizeObserver = ResizeObserverMock;
      ResizeObserverMock.instances = [];
      const element = document.createElement('ew-scrollbar') as EwScrollbar;
      Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
      document.body.appendChild(element);
      await tick();
      return element;
    };

    it('默认应该监听包裹容器的尺寸变化', async () => {
      const element = await createWithObserver();
      expect(ResizeObserverMock.instances).toHaveLength(1);
      expect(ResizeObserverMock.instances[0].observed[0]).toBe(
        element.shadowRoot?.querySelector('.ew-scrollbar__wrap')
      );
      element.remove();
    });

    it('尺寸变化时应该重新计算滑块尺寸', async () => {
      const element = await createWithObserver({ 'min-size': '36' });
      const verticalThumb = element.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      verticalThumb.style.height = '';

      ResizeObserverMock.instances[0].trigger();
      expect(verticalThumb.style.height).toBe('36px');
      element.remove();
    });

    it('noresize 应该关闭尺寸监听', async () => {
      const element = await createWithObserver({ noresize: '' });
      expect(ResizeObserverMock.instances).toHaveLength(0);
      element.remove();
    });

    it('移除 noresize 后应该重新开启尺寸监听', async () => {
      const element = await createWithObserver({ noresize: '' });
      element.removeAttribute('noresize');
      await tick();
      expect(ResizeObserverMock.instances).toHaveLength(1);
      element.remove();
    });

    it('添加 noresize 后应该断开已有监听', async () => {
      const element = await createWithObserver();
      element.setAttribute('noresize', '');
      await tick();
      expect(ResizeObserverMock.instances[0].disconnected).toBe(true);
      expect(ResizeObserverMock.instances).toHaveLength(1);
      element.remove();
    });

    it('组件移除时应该断开尺寸监听', async () => {
      const element = await createWithObserver();
      element.remove();
      expect(ResizeObserverMock.instances[0].disconnected).toBe(true);
    });
  });

  describe('公共方法', () => {
    it('应该支持 setHeight 方法', async () => {
      await tick();
      scrollbar.setHeight('250px');
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.height).toBe('250px');
    });

    it('setHeight 应该支持数字参数', async () => {
      await tick();
      scrollbar.setHeight(180);
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.height).toBe('180px');
    });

    it('已有 height 属性时 setHeight 应该正确覆盖', async () => {
      scrollbar.setAttribute('height', '300px');
      await tick();
      scrollbar.setHeight(400);
      await tick();
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.height).toBe('400px');
    });

    it('应该支持 setMaxHeight 方法', async () => {
      await tick();
      scrollbar.setMaxHeight('350px');
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.maxHeight).toBe('350px');
    });

    it('已有 max-height 属性时 setMaxHeight 应该正确覆盖', async () => {
      scrollbar.setAttribute('max-height', '300px');
      await tick();
      scrollbar.setMaxHeight(360);
      await tick();
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.maxHeight).toBe('360px');
    });

    it('应该支持 setAlways 方法', async () => {
      await tick();
      scrollbar.setAlways(true);
      const verticalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical');
      expect(verticalBar?.classList.contains('is-visible')).toBe(true);
    });

    it('setAlways(false) 应该恢复隐藏状态', async () => {
      await tick();
      scrollbar.setAlways(true);
      scrollbar.setAlways(false);
      const verticalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical');
      expect(verticalBar?.classList.contains('is-visible')).toBe(false);
      expect(verticalBar?.classList.contains('is-always')).toBe(false);
    });

    it('应该支持 setMinSize 方法', async () => {
      await tick();
      scrollbar.setMinSize(25);
      expect(scrollbar.getAttribute('min-size')).toBe('25');
      const verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      expect(verticalThumb.style.height).toBe('25px');
    });

    it('应该支持 forceUpdateScrollbar 方法', async () => {
      await tick();
      const verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      verticalThumb.style.height = '';
      scrollbar.scrollTo({ top: 30 });
      scrollbar.forceUpdateScrollbar();
      expect(verticalThumb.style.height).toBe('20px');
      expect(verticalThumb.style.transform).toBe('translateY(0px)');
    });
  });

  describe('滚动方法', () => {
    it('应该支持 scrollToTop 方法', async () => {
      await tick();
      scrollbar.scrollToTop();
      expect(scrollbar.getScrollTop()).toBe(0);
    });

    it('应该支持 scrollToBottom 方法', async () => {
      await tick();
      const scrollHeight = scrollbar.getScrollHeight();
      scrollbar.scrollToBottom();
      expect(scrollbar.getScrollTop()).toBe(scrollHeight);
    });

    it('应该支持 scrollToLeft 方法', async () => {
      await tick();
      scrollbar.scrollToLeft();
      expect(scrollbar.getScrollLeft()).toBe(0);
    });

    it('应该支持 scrollToRight 方法', async () => {
      await tick();
      const scrollWidth = scrollbar.getScrollWidth();
      scrollbar.scrollToRight();
      expect(scrollbar.getScrollLeft()).toBe(scrollWidth);
    });

    it('应该支持 scrollTo 方法（对象参数）', async () => {
      await tick();
      scrollbar.scrollTo({ top: 100, left: 50 });
      expect(scrollbar.getScrollTop()).toBe(100);
      expect(scrollbar.getScrollLeft()).toBe(50);
    });

    it('scrollTo 只传入 top 时不应该修改 left', async () => {
      await tick();
      scrollbar.scrollTo({ left: 30 });
      scrollbar.scrollTo({ top: 60 });
      expect(scrollbar.getScrollTop()).toBe(60);
      expect(scrollbar.getScrollLeft()).toBe(30);
    });

    it('应该支持 scrollTo 方法（数字参数）', async () => {
      await tick();
      scrollbar.scrollTo(200, 150);
      expect(scrollbar.getScrollTop()).toBe(200);
      expect(scrollbar.getScrollLeft()).toBe(150);
    });
  });

  describe('获取滚动信息', () => {
    it('应该支持 getScrollTop 方法', async () => {
      await tick();
      expect(typeof scrollbar.getScrollTop()).toBe('number');
    });

    it('应该支持 getScrollLeft 方法', async () => {
      await tick();
      expect(typeof scrollbar.getScrollLeft()).toBe('number');
    });

    it('应该支持 getScrollHeight 方法', async () => {
      await tick();
      expect(typeof scrollbar.getScrollHeight()).toBe('number');
    });

    it('应该支持 getScrollWidth 方法', async () => {
      await tick();
      expect(typeof scrollbar.getScrollWidth()).toBe('number');
    });

    it('应该支持 getClientHeight 方法', async () => {
      await tick();
      expect(typeof scrollbar.getClientHeight()).toBe('number');
    });

    it('应该支持 getClientWidth 方法', async () => {
      await tick();
      expect(typeof scrollbar.getClientWidth()).toBe('number');
    });

    it('get 方法应该返回当前滚动位置', async () => {
      await tick();
      scrollbar.scrollTo({ top: 88, left: 24 });
      expect(scrollbar.getScrollTop()).toBe(88);
      expect(scrollbar.getScrollLeft()).toBe(24);
    });
  });

  describe('生命周期', () => {
    it('组件移除时应该解绑 document 上的鼠标事件', async () => {
      await tick();
      const spy = vi.spyOn(document, 'removeEventListener');
      scrollbar.remove();

      const removedEvents = spy.mock.calls.map(([name]) => name);
      expect(removedEvents).toContain('mousemove');
      expect(removedEvents).toContain('mouseup');

      spy.mockRestore();
    });

    it('重复渲染不应该累积 document 监听', async () => {
      await tick();
      const spy = vi.spyOn(document, 'addEventListener');
      scrollbar.setAttribute('height', '300px');
      await tick();
      scrollbar.setAttribute('max-height', '400px');
      await tick();

      const mouseEvents = spy.mock.calls.filter(([name]) => name === 'mousemove' || name === 'mouseup');
      expect(mouseEvents).toHaveLength(0);

      spy.mockRestore();
    });
  });

  describe('属性监听', () => {
    it('应该监听 height 属性变化', async () => {
      scrollbar.setAttribute('height', '300px');
      await tick();
      let scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.height).toBe('300px');

      scrollbar.setAttribute('height', '400px');
      await tick();
      scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.height).toBe('400px');
    });

    it('应该监听 max-height 属性变化', async () => {
      scrollbar.setAttribute('max-height', '300px');
      await tick();
      scrollbar.setAttribute('max-height', '380px');
      await tick();
      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      expect(scrollbarElement.style.maxHeight).toBe('380px');
    });

    it('应该监听 min-size 属性变化', async () => {
      scrollbar.setAttribute('min-size', '30');
      await tick();
      scrollbar.forceUpdateScrollbar();
      let verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      expect(verticalThumb.style.height).toBe('30px');

      scrollbar.setAttribute('min-size', '50');
      await tick();
      scrollbar.forceUpdateScrollbar();
      verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      expect(verticalThumb.style.height).toBe('50px');
    });

    it('应该监听 always 属性的移除', async () => {
      scrollbar.setAttribute('always', '');
      await tick();
      expect(
        scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical')?.classList.contains('is-visible')
      ).toBe(true);

      scrollbar.removeAttribute('always');
      await tick();
      expect(
        scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical')?.classList.contains('is-visible')
      ).toBe(false);
    });

    it('应该监听 wrap-class 与 view-class 属性变化', async () => {
      scrollbar.setAttribute('wrap-class', 'wrap-a');
      scrollbar.setAttribute('view-class', 'view-a');
      await tick();
      expect(
        scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap')?.classList.contains('wrap-a')
      ).toBe(true);
      expect(
        scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view')?.classList.contains('view-a')
      ).toBe(true);

      scrollbar.setAttribute('wrap-class', 'wrap-b');
      scrollbar.setAttribute('view-class', 'view-b');
      await tick();
      expect(
        scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap')?.classList.contains('wrap-b')
      ).toBe(true);
      expect(
        scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view')?.classList.contains('view-b')
      ).toBe(true);
    });
  });

  describe('组合使用', () => {
    it('应该支持多个属性组合', async () => {
      scrollbar.setAttribute('height', '300px');
      scrollbar.setAttribute('max-height', '500px');
      scrollbar.setAttribute('wrap-class', 'custom-wrap');
      scrollbar.setAttribute('view-class', 'custom-view');
      scrollbar.setAttribute('always', '');
      await tick();

      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      const wrapElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__wrap');
      const viewElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__view');
      const verticalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical');

      expect(scrollbarElement.style.height).toBe('300px');
      expect(scrollbarElement.style.maxHeight).toBe('500px');
      expect(wrapElement?.classList.contains('custom-wrap')).toBe(true);
      expect(viewElement?.classList.contains('custom-view')).toBe(true);
      expect(verticalBar?.classList.contains('is-visible')).toBe(true);
    });

    it('方法与属性混合使用时应该保持状态一致', async () => {
      scrollbar.setHeight(240);
      scrollbar.setAttribute('min-size', '36');
      scrollbar.setAlways(true);
      await tick();

      scrollbar.setMinSize(44);
      scrollbar.scrollTo({ top: 20 });
      scrollbar.forceUpdateScrollbar();
      await tick();

      const scrollbarElement = scrollbar.shadowRoot?.querySelector('.ew-scrollbar') as HTMLElement;
      const verticalThumb = scrollbar.shadowRoot?.querySelector(
        '.ew-scrollbar__bar.is-vertical .ew-scrollbar__thumb'
      ) as HTMLElement;
      const verticalBar = scrollbar.shadowRoot?.querySelector('.ew-scrollbar__bar.is-vertical');

      expect(scrollbarElement.style.height).toBe('240px');
      expect(scrollbar.getAttribute('min-size')).toBe('44');
      expect(verticalThumb.style.height).toBe('44px');
      expect(verticalBar?.classList.contains('is-visible')).toBe(true);
    });
  });
});
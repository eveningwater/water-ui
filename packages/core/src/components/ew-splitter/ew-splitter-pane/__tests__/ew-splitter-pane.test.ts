import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwSplitterPane } from '../index';

const wait = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

function createMouseEvent(type: string, pageX: number, pageY = 0): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'pageX', { value: pageX });
  Object.defineProperty(event, 'pageY', { value: pageY });
  return event;
}

describe('EwSplitterPane', () => {
  let pane: EwSplitterPane;

  beforeEach(async () => {
    pane = document.createElement('ew-splitter-pane') as EwSplitterPane;
    pane.innerHTML = '<div>面板内容</div>';
    document.body.appendChild(pane);
    await wait();
  });

  afterEach(() => {
    pane?.parentNode?.removeChild(pane);
  });

  it('应该正确渲染面板内容容器与分割条', async () => {
    expect(pane.shadowRoot).toBeTruthy();
    const panelElement = pane.shadowRoot?.querySelector('.ew-splitter-panel');
    const barElement = pane.shadowRoot?.querySelector('.ew-splitter-bar');
    expect(panelElement).toBeTruthy();
    expect(barElement).toBeTruthy();
    expect(pane.splitterPanelRef).toBe(panelElement);
  });

  it('默认隐藏分割条', async () => {
    const bar = pane.shadowRoot?.querySelector('.ew-splitter-bar') as HTMLElement;
    expect(bar.style.display).toBe('none');
  });

  it('configureBar 应该正确更新水平分割条状态', async () => {
    pane.configureBar({
      index: 0,
      layout: 'horizontal',
      lazy: false,
      showBar: true,
      resizable: true,
      startCollapsible: true,
      endCollapsible: true
    });

    const bar = pane.shadowRoot?.querySelector('.ew-splitter-bar') as HTMLElement;
    const dragger = bar.querySelector('.ew-splitter-bar__dragger') as HTMLElement;
    const startIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-start'
    ) as HTMLElement;
    const endIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-end'
    ) as HTMLElement;

    expect(bar.style.display).toBe('');
    expect(bar.classList.contains('ew-splitter-bar--horizontal')).toBe(true);
    expect(dragger.classList.contains('ew-splitter-bar__dragger-horizontal')).toBe(true);
    expect(dragger.style.cursor).toBe('ew-resize');
    expect(startIcon.style.display).toBe('');
    expect(endIcon.style.display).toBe('');
    expect(startIcon.querySelector('svg')).toBeTruthy();
    expect(endIcon.querySelector('svg')).toBeTruthy();
  });

  it('configureBar 应该正确更新垂直分割条与禁用/懒加载状态', async () => {
    pane.configureBar({
      layout: 'vertical',
      lazy: true,
      showBar: true,
      resizable: true,
      startCollapsible: false,
      endCollapsible: false
    });

    const bar = pane.shadowRoot?.querySelector('.ew-splitter-bar') as HTMLElement;
    const dragger = bar.querySelector('.ew-splitter-bar__dragger') as HTMLElement;
    expect(bar.classList.contains('ew-splitter-bar--vertical')).toBe(true);
    expect(dragger.classList.contains('ew-splitter-bar__dragger-vertical')).toBe(true);
    expect(dragger.classList.contains('is-lazy')).toBe(true);
    expect(dragger.style.cursor).toBe('ns-resize');

    pane.configureBar({ resizable: false });
    expect(dragger.classList.contains('is-disabled')).toBe(true);
    expect(dragger.classList.contains('is-lazy')).toBe(false);
    expect(dragger.style.cursor).toBe('auto');
  });

  it('拖拽分割条应该触发回调并传递偏移量', async () => {
    const calls: any[] = [];
    pane.configureBar({
      index: 0,
      layout: 'horizontal',
      showBar: true,
      resizable: true,
      onMoveStart: (index) => calls.push(['start', index]),
      onMoving: (index, offset) => calls.push(['moving', index, offset]),
      onMoveEnd: (index) => calls.push(['end', index])
    });

    const dragger = pane.shadowRoot?.querySelector(
      '.ew-splitter-bar__dragger'
    ) as HTMLElement;
    dragger.dispatchEvent(createMouseEvent('mousedown', 100));
    window.dispatchEvent(createMouseEvent('mousemove', 150));
    window.dispatchEvent(createMouseEvent('mouseup', 150));

    expect(calls).toEqual([
      ['start', 0],
      ['moving', 0, 50],
      ['end', 0]
    ]);
  });

  it('垂直布局拖拽时使用 pageY 计算偏移量', async () => {
    const offsets: number[] = [];
    pane.configureBar({
      index: 0,
      layout: 'vertical',
      showBar: true,
      resizable: true,
      onMoving: (_index, offset) => offsets.push(offset)
    });

    const dragger = pane.shadowRoot?.querySelector(
      '.ew-splitter-bar__dragger'
    ) as HTMLElement;
    dragger.dispatchEvent(createMouseEvent('mousedown', 0, 100));
    window.dispatchEvent(createMouseEvent('mousemove', 0, 140));
    window.dispatchEvent(createMouseEvent('mouseup', 0, 140));

    expect(offsets).toEqual([40]);
  });

  it('resizable 为 false 时应该忽略拖拽', async () => {
    let started = false;
    pane.configureBar({
      index: 0,
      showBar: true,
      resizable: false,
      onMoveStart: () => {
        started = true;
      }
    });

    const dragger = pane.shadowRoot?.querySelector(
      '.ew-splitter-bar__dragger'
    ) as HTMLElement;
    dragger.dispatchEvent(createMouseEvent('mousedown', 100));
    window.dispatchEvent(createMouseEvent('mousemove', 200));

    expect(started).toBe(false);
  });

  it('点击折叠按钮应该触发 onCollapse 回调', async () => {
    const collapses: any[] = [];
    pane.configureBar({
      index: 1,
      layout: 'horizontal',
      showBar: true,
      startCollapsible: true,
      endCollapsible: true,
      onCollapse: (index, type) => collapses.push([index, type])
    });

    const startIcon = pane.shadowRoot?.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-start'
    ) as HTMLElement;
    const endIcon = pane.shadowRoot?.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-end'
    ) as HTMLElement;
    startIcon.click();
    endIcon.click();

    expect(collapses).toEqual([
      [1, 'start'],
      [1, 'end']
    ]);
  });

  it('notifySizeChange 应该派发 update:size 事件', async () => {
    let detail: any = null;
    pane.addEventListener('update:size', (e: any) => {
      detail = e.detail;
    });

    pane.notifySizeChange(240);
    expect(detail).toBe(240);
  });

  it('应该支持 start-collapsible 与 end-collapsible 自定义插槽', async () => {
    pane.innerHTML =
      '<div>内容</div><span slot="start-collapsible">←</span><span slot="end-collapsible">→</span>';
    pane.configureBar({
      showBar: true,
      layout: 'horizontal',
      startCollapsible: true,
      endCollapsible: true
    });

    const startIcon = pane.shadowRoot?.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-start'
    ) as HTMLElement;
    const endIcon = pane.shadowRoot?.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-end'
    ) as HTMLElement;

    expect(startIcon.querySelector('slot')?.getAttribute('name')).toBe(
      'start-collapsible'
    );
    expect(endIcon.querySelector('slot')?.getAttribute('name')).toBe(
      'end-collapsible'
    );
  });
});

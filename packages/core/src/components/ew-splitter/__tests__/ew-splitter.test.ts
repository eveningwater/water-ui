import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwSplitter } from '../index';
import { EwSplitterPane } from '../ew-splitter-pane';

const wait = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

function setContainerSize(splitter: EwSplitter, width: number, height = width): void {
  const container = splitter.shadowRoot!.querySelector('.ew-splitter') as HTMLElement;
  Object.defineProperty(container, 'clientWidth', {
    configurable: true,
    get: () => width
  });
  Object.defineProperty(container, 'clientHeight', {
    configurable: true,
    get: () => height
  });
  window.dispatchEvent(new Event('resize'));
}

function createMouseEvent(type: string, pageX: number, pageY = 0): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'pageX', { value: pageX });
  Object.defineProperty(event, 'pageY', { value: pageY });
  return event;
}

function getBar(splitter: EwSplitter, index: number): HTMLElement {
  const panes = splitter.querySelectorAll('ew-splitter-pane');
  const pane = panes[index] as EwSplitterPane;
  return pane.shadowRoot!.querySelector('.ew-splitter-bar') as HTMLElement;
}

function getDragger(splitter: EwSplitter, index: number): HTMLElement {
  return getBar(splitter, index).querySelector('.ew-splitter-bar__dragger') as HTMLElement;
}

function dragBar(splitter: EwSplitter, index: number, from: number, to: number): void {
  const dragger = getDragger(splitter, index);
  dragger.dispatchEvent(createMouseEvent('mousedown', from));
  window.dispatchEvent(createMouseEvent('mousemove', to));
  window.dispatchEvent(createMouseEvent('mouseup', to));
}

describe('EwSplitter', () => {
  let splitter: EwSplitter;
  let pane1: EwSplitterPane;
  let pane2: EwSplitterPane;

  beforeEach(async () => {
    splitter = document.createElement('ew-splitter') as EwSplitter;
    pane1 = document.createElement('ew-splitter-pane') as EwSplitterPane;
    pane2 = document.createElement('ew-splitter-pane') as EwSplitterPane;

    pane1.innerHTML = '<div>面板1内容</div>';
    pane2.innerHTML = '<div>面板2内容</div>';

    splitter.appendChild(pane1);
    splitter.appendChild(pane2);
    document.body.appendChild(splitter);
    await wait();
  });

  afterEach(() => {
    splitter?.parentNode?.removeChild(splitter);
  });

  it('应该正确渲染分割面板容器与默认水平布局', async () => {
    expect(splitter.shadowRoot).toBeTruthy();
    const container = splitter.shadowRoot?.querySelector('.ew-splitter');
    expect(container).toBeTruthy();
    expect(container?.classList.contains('ew-splitter--horizontal')).toBe(true);
  });

  it('应该支持 vertical 布局', async () => {
    splitter.setAttribute('layout', 'vertical');
    await wait();

    const container = splitter.shadowRoot?.querySelector('.ew-splitter');
    expect(container?.classList.contains('ew-splitter--vertical')).toBe(true);

    setContainerSize(splitter, 0, 400);
    expect(pane1.style.flexBasis).toBe('200px');
    expect(pane2.style.flexBasis).toBe('200px');

    const bar = getBar(splitter, 0);
    expect(bar.classList.contains('ew-splitter-bar--vertical')).toBe(true);
    expect(
      bar.querySelector('.ew-splitter-bar__dragger-vertical')
    ).toBeTruthy();
  });

  it('未设置 size 时应该均分容器空间', async () => {
    setContainerSize(splitter, 600);
    expect(pane1.style.flexBasis).toBe('300px');
    expect(pane2.style.flexBasis).toBe('300px');
  });

  it('应该支持百分比、像素与数字 size，并自动分配剩余空间', async () => {
    pane1.setAttribute('size', '30%');
    await wait();
    setContainerSize(splitter, 600);
    expect(pane1.style.flexBasis).toBe('180px');
    expect(pane2.style.flexBasis).toBe('420px');

    pane1.setAttribute('size', '100px');
    await wait();
    setContainerSize(splitter, 600);
    expect(pane1.style.flexBasis).toBe('100px');
    expect(pane2.style.flexBasis).toBe('500px');

    pane1.setAttribute('size', '120');
    await wait();
    setContainerSize(splitter, 600);
    expect(pane1.style.flexBasis).toBe('120px');
    expect(pane2.style.flexBasis).toBe('480px');
  });

  it('当所有面板尺寸总和超过容器时应该按比例缩放', async () => {
    pane1.setAttribute('size', '60%');
    pane2.setAttribute('size', '60%');
    await wait();
    setContainerSize(splitter, 600);

    expect(pane1.style.flexBasis).toBe('300px');
    expect(pane2.style.flexBasis).toBe('300px');
  });

  it('拖拽分割条时应该更新面板尺寸并派发 resize 相关事件', async () => {
    setContainerSize(splitter, 600);

    const events: { type: string; detail: any }[] = [];
    splitter.addEventListener('resize-start', (e: any) =>
      events.push({ type: 'resize-start', detail: e.detail })
    );
    splitter.addEventListener('resize', (e: any) =>
      events.push({ type: 'resize', detail: e.detail })
    );
    splitter.addEventListener('resize-end', (e: any) =>
      events.push({ type: 'resize-end', detail: e.detail })
    );

    const sizeEvents: number[] = [];
    pane1.addEventListener('update:size', (e: any) => sizeEvents.push(e.detail));

    dragBar(splitter, 0, 100, 160);

    expect(pane1.style.flexBasis).toBe('360px');
    expect(pane2.style.flexBasis).toBe('240px');
    expect(events.map((item) => item.type)).toEqual([
      'resize-start',
      'resize',
      'resize-end'
    ]);
    expect(events[0].detail).toEqual({ index: 0, sizes: [300, 300] });
    expect(events[1].detail).toEqual({ index: 0, sizes: [360, 240] });
    expect(events[2].detail).toEqual({ index: 0, sizes: [360, 240] });
    expect(sizeEvents).toEqual([360]);
  });

  it('拖拽时应该遵守 min 与 max 限制', async () => {
    pane1.setAttribute('min', '100px');
    pane1.setAttribute('max', '350px');
    pane2.setAttribute('min', '200px');
    await wait();
    setContainerSize(splitter, 600);

    let resizeDetail: any = null;
    splitter.addEventListener('resize', (e: any) => {
      resizeDetail = e.detail;
    });

    dragBar(splitter, 0, 100, 300);
    expect(pane1.style.flexBasis).toBe('350px');
    expect(pane2.style.flexBasis).toBe('250px');
    expect(resizeDetail.sizes).toEqual([350, 250]);

    dragBar(splitter, 0, 100, -500);
    expect(pane1.style.flexBasis).toBe('100px');
    expect(pane2.style.flexBasis).toBe('500px');
  });

  it('任意面板 resizable="false" 时应该禁用拖拽', async () => {
    pane2.setAttribute('resizable', 'false');
    await wait();
    setContainerSize(splitter, 600);

    let resized = false;
    splitter.addEventListener('resize', () => {
      resized = true;
    });

    dragBar(splitter, 0, 100, 200);
    expect(resized).toBe(false);
    expect(pane1.style.flexBasis).toBe('300px');
    expect(pane2.style.flexBasis).toBe('300px');

    const dragger = getDragger(splitter, 0);
    expect(dragger.classList.contains('is-disabled')).toBe(true);
  });

  it('lazy 模式下拖拽过程中不更新面板尺寸，松手后统一更新', async () => {
    splitter.setAttribute('lazy', '');
    await wait();
    setContainerSize(splitter, 600);

    let resizeCount = 0;
    let resizeEndDetail: any = null;
    splitter.addEventListener('resize', () => {
      resizeCount += 1;
    });
    splitter.addEventListener('resize-end', (e: any) => {
      resizeEndDetail = e.detail;
    });

    const dragger = getDragger(splitter, 0);
    expect(dragger.classList.contains('is-lazy')).toBe(true);

    dragger.dispatchEvent(createMouseEvent('mousedown', 100));
    window.dispatchEvent(createMouseEvent('mousemove', 160));

    expect(pane1.style.flexBasis).toBe('300px');
    expect(pane2.style.flexBasis).toBe('300px');
    expect(resizeCount).toBe(0);

    window.dispatchEvent(createMouseEvent('mouseup', 160));
    expect(pane1.style.flexBasis).toBe('360px');
    expect(pane2.style.flexBasis).toBe('240px');
    expect(resizeEndDetail).toEqual({ index: 0, sizes: [360, 240] });
  });

  it('collapsible 面板应该支持点击按钮折叠与展开', async () => {
    pane1.setAttribute('collapsible', '');
    pane2.setAttribute('collapsible', '');
    await wait();
    setContainerSize(splitter, 600);

    const collapseEvents: any[] = [];
    splitter.addEventListener('collapse', (e: any) => collapseEvents.push(e.detail));

    const bar = getBar(splitter, 0);
    const startIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-start'
    ) as HTMLElement;
    const endIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-end'
    ) as HTMLElement;
    expect(startIcon).toBeTruthy();
    expect(endIcon).toBeTruthy();

    startIcon.click();
    expect(pane1.style.flexBasis).toBe('0px');
    expect(pane2.style.flexBasis).toBe('600px');
    expect(collapseEvents[0]).toEqual({ index: 0, type: 'start', sizes: [0, 600] });

    // 折叠后仅保留用于展开的按钮
    expect(startIcon.style.display).toBe('none');
    expect(endIcon.style.display).toBe('');

    endIcon.click();
    expect(pane1.style.flexBasis).toBe('300px');
    expect(pane2.style.flexBasis).toBe('300px');
    expect(collapseEvents[1]).toEqual({ index: 0, type: 'end', sizes: [300, 300] });
  });

  it('应该支持 collapsible="start" / "end" 配置', async () => {
    pane1.setAttribute('collapsible', 'end');
    await wait();
    setContainerSize(splitter, 600);

    const bar = getBar(splitter, 0);
    const startIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-start'
    ) as HTMLElement;
    const endIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-end'
    ) as HTMLElement;

    expect(startIcon.style.display).toBe('');
    expect(endIcon.style.display).toBe('none');

    pane2.setAttribute('collapsible', 'end');
    await wait();
    expect(endIcon.style.display).toBe('');

    pane1.setAttribute('collapsible', 'false');
    await wait();
    expect(startIcon.style.display).toBe('none');
  });

  it('应该动态响应子面板的增删', async () => {
    setContainerSize(splitter, 600);
    expect(getBar(splitter, 0).style.display).not.toBe('none');
    expect(getBar(splitter, 1).style.display).toBe('none');

    const pane3 = document.createElement('ew-splitter-pane') as EwSplitterPane;
    pane3.innerHTML = '<div>面板3内容</div>';
    splitter.appendChild(pane3);
    await wait();

    expect(pane1.style.flexBasis).toBe('200px');
    expect(pane2.style.flexBasis).toBe('200px');
    expect(pane3.style.flexBasis).toBe('200px');
    expect(getBar(splitter, 1).style.display).not.toBe('none');
    expect(getBar(splitter, 2).style.display).toBe('none');

    splitter.removeChild(pane3);
    await wait();
    expect(pane1.style.flexBasis).toBe('300px');
    expect(pane2.style.flexBasis).toBe('300px');
  });

  it('应该渲染插槽、遮罩与样式', async () => {
    expect(splitter.shadowRoot?.querySelector('slot')).toBeTruthy();
    const mask = splitter.shadowRoot?.querySelector('.ew-splitter__mask') as HTMLElement;
    expect(mask).toBeTruthy();
    expect(mask.style.display).toBe('none');
    expect(splitter.shadowRoot?.querySelector('style')?.textContent).toContain('.ew-splitter');
  });

  it('单个面板时不应该显示分割条', async () => {
    const single = document.createElement('ew-splitter') as EwSplitter;
    const pane = document.createElement('ew-splitter-pane') as EwSplitterPane;
    single.appendChild(pane);
    document.body.appendChild(single);
    await wait();

    setContainerSize(single, 400);
    expect(getBar(single, 0).style.display).toBe('none');
    expect(pane.style.flexBasis).toBe('400px');

    single.remove();
  });

  it('应该支持 layout 动态切换与非法值回退', async () => {
    splitter.setAttribute('layout', 'vertical');
    await wait();
    expect(
      splitter.shadowRoot?.querySelector('.ew-splitter')?.classList.contains('ew-splitter--vertical')
    ).toBe(true);

    splitter.setAttribute('layout', 'horizontal');
    await wait();
    expect(
      splitter.shadowRoot?.querySelector('.ew-splitter')?.classList.contains('ew-splitter--horizontal')
    ).toBe(true);

    splitter.setAttribute('layout', 'diagonal');
    await wait();
    expect(
      splitter.shadowRoot?.querySelector('.ew-splitter')?.classList.contains('ew-splitter--horizontal')
    ).toBe(true);
  });

  it('lazy="false" 时不应该处于 lazy 拖拽状态', async () => {
    splitter.setAttribute('lazy', 'false');
    await wait();
    setContainerSize(splitter, 600);

    expect(getDragger(splitter, 0).classList.contains('is-lazy')).toBe(false);
  });

  it('拖拽时应该显示遮罩并锁定光标，结束后恢复', async () => {
    setContainerSize(splitter, 600);
    const mask = splitter.shadowRoot?.querySelector('.ew-splitter__mask') as HTMLElement;
    const dragger = getDragger(splitter, 0);

    dragger.dispatchEvent(createMouseEvent('mousedown', 100));
    expect(mask.style.display).toBe('block');
    expect(document.body.style.cursor).toBe('ew-resize');
    expect(document.body.style.userSelect).toBe('none');

    window.dispatchEvent(createMouseEvent('mouseup', 100));
    expect(mask.style.display).toBe('none');
    expect(document.body.style.cursor).toBe('');
    expect(document.body.style.userSelect).toBe('');
  });

  it('三面板时第二根分割条应该正确调整相邻面板', async () => {
    const pane3 = document.createElement('ew-splitter-pane') as EwSplitterPane;
    pane3.innerHTML = '<div>面板3内容</div>';
    splitter.appendChild(pane3);
    await wait();
    setContainerSize(splitter, 600);

    let resizeDetail: any = null;
    splitter.addEventListener('resize', (event: any) => {
      resizeDetail = event.detail;
    });

    dragBar(splitter, 1, 100, 160);

    expect(pane1.style.flexBasis).toBe('200px');
    expect(pane2.style.flexBasis).toBe('260px');
    expect(pane3.style.flexBasis).toBe('140px');
    expect(resizeDetail.index).toBe(1);
    expect(resizeDetail.sizes).toEqual([200, 260, 140]);
  });

  it('拖拽时应该遵守百分比 min 限制', async () => {
    pane1.setAttribute('min', '20%');
    pane2.setAttribute('min', '20%');
    await wait();
    setContainerSize(splitter, 600);

    dragBar(splitter, 0, 100, -500);
    expect(pane1.style.flexBasis).toBe('120px');
    expect(pane2.style.flexBasis).toBe('480px');
  });

  it('拖拽时应该遵守百分比 max 限制', async () => {
    pane1.setAttribute('max', '50%');
    await wait();
    setContainerSize(splitter, 600);

    dragBar(splitter, 0, 100, 500);
    expect(pane1.style.flexBasis).toBe('300px');
    expect(pane2.style.flexBasis).toBe('300px');
  });

  it('应该支持 collapsible="start end" 与 "both" 配置', async () => {
    pane1.setAttribute('collapsible', 'start end');
    pane2.setAttribute('collapsible', 'false');
    await wait();
    setContainerSize(splitter, 600);

    const bar = getBar(splitter, 0);
    const startIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-start'
    ) as HTMLElement;
    const endIcon = bar.querySelector(
      '.ew-splitter-bar__horizontal-collapse-icon-end'
    ) as HTMLElement;

    expect(startIcon.style.display).toBe('');
    expect(endIcon.style.display).toBe('none');

    pane2.setAttribute('collapsible', 'both');
    await wait();
    expect(endIcon.style.display).toBe('');
  });

  it('collapsible="false" 时不应该显示折叠按钮', async () => {
    pane1.setAttribute('collapsible', 'false');
    pane2.setAttribute('collapsible', 'false');
    await wait();
    setContainerSize(splitter, 600);

    const bar = getBar(splitter, 0);
    expect(
      (bar.querySelector('.ew-splitter-bar__horizontal-collapse-icon-start') as HTMLElement).style.display
    ).toBe('none');
    expect(
      (bar.querySelector('.ew-splitter-bar__horizontal-collapse-icon-end') as HTMLElement).style.display
    ).toBe('none');
  });

  it('应该暴露 splitterPanelRef 面板容器', () => {
    expect(pane1.splitterPanelRef).toBe(pane1.shadowRoot?.querySelector('.ew-splitter-panel'));
  });

  it('size 属性变化后应该重新计算面板尺寸', async () => {
    setContainerSize(splitter, 600);

    pane1.setAttribute('size', '40%');
    await wait();
    expect(pane1.style.flexBasis).toBe('240px');
    expect(pane2.style.flexBasis).toBe('360px');

    pane1.setAttribute('size', '60%');
    await wait();
    expect(pane1.style.flexBasis).toBe('360px');
    expect(pane2.style.flexBasis).toBe('240px');
  });

  it('应该支持嵌套分割面板', async () => {
    const inner = document.createElement('ew-splitter') as EwSplitter;
    inner.setAttribute('layout', 'vertical');
    const innerPane1 = document.createElement('ew-splitter-pane') as EwSplitterPane;
    const innerPane2 = document.createElement('ew-splitter-pane') as EwSplitterPane;
    innerPane1.setAttribute('size', '50%');
    inner.appendChild(innerPane1);
    inner.appendChild(innerPane2);
    pane2.appendChild(inner);
    await wait();

    expect(
      inner.shadowRoot?.querySelector('.ew-splitter')?.classList.contains('ew-splitter--vertical')
    ).toBe(true);
    expect(innerPane1.style.flexBasis).toBe('50%');
    expect(innerPane2.style.flexBasis).toBe('50%');
  });
});

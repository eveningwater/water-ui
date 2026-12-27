import { BaseComponent } from '../../utils/base-component';
import { SplitterProps } from '../../types';
import { splitterStyles } from './style';
import type { EwSplitterPane } from './ew-splitter-pane';
import './ew-splitter-pane';

type CollapseType = 'start' | 'end';

interface CollapsibleState {
  start: boolean;
  end: boolean;
}

interface PanelState {
  element: EwSplitterPane;
  size?: string | number;
  lastSizeAttr: string | null;
  min?: string | number;
  max?: string | number;
  resizable: boolean;
  collapsible: CollapsibleState;
  appliedPx?: number;
}

const isPercent = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().endsWith('%');

const percentToRatio = (value: string): number => parseFloat(value) / 100;

const isPx = (value: unknown): value is string =>
  typeof value === 'string' && /^-?\d+(\.\d+)?px$/.test(value.trim());

const parsePx = (value: string): number => parseFloat(value);

const parseCollapsible = (value: string | null): CollapsibleState => {
  if (value === null) return { start: false, end: false };

  const normalized = value.trim().toLowerCase();
  if (normalized === 'false') return { start: false, end: false };
  if (normalized === '' || normalized === 'true' || normalized === 'both') {
    return { start: true, end: true };
  }

  const parts = normalized.split(/[\s,]+/);
  return {
    start: parts.includes('start') || parts.includes('both') || parts.includes('true'),
    end: parts.includes('end') || parts.includes('both') || parts.includes('true')
  };
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const isCollapsible = (
  panel: PanelState | undefined,
  size: number,
  nextPanel: PanelState | undefined,
  nextSize: number
): boolean => {
  if (panel?.collapsible.end && size > 0) return true;
  if (nextPanel?.collapsible.start && nextSize === 0 && size > 0) return true;
  return false;
};

export class EwSplitter extends BaseComponent {
  private splitterProps: Required<Pick<SplitterProps, 'layout' | 'lazy'>> = {
    layout: 'horizontal',
    lazy: false
  };
  private splitterElement: HTMLElement | null = null;
  private maskElement: HTMLElement | null = null;
  private panels: PanelState[] = [];
  private containerSize = 0;
  private percentSizes: number[] = [];
  private pxSizes: number[] = [];
  private movingIndex: { index: number; confirmed: boolean } | null = null;
  private cachePxSizes: number[] = [];
  private pendingPxSizes: number[] | null = null;
  private cacheCollapsedSize: number[] = [];
  private mutationObserver: MutationObserver | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private initialMeasureTimer: ReturnType<typeof setTimeout> | null = null;
  private windowResizeHandler = (): void => {
    this.measureContainer(true);
  };

  protected initProps(): void {
    super.initProps();
    this.splitterProps = {
      layout: this.getAttribute('layout') === 'vertical' ? 'vertical' : 'horizontal',
      lazy: this.hasAttribute('lazy') && this.getAttribute('lazy') !== 'false'
    };
  }

  protected render(): void {
    if (!this.splitterElement) {
      this.shadow.innerHTML = '';
      this.injectStyles(splitterStyles);

      this.splitterElement = this.createElement('div', { class: 'ew-splitter' });
      this.splitterElement.appendChild(this.createElement('slot'));

      // 拖拽时覆盖在面板上，避免 iframe 吞掉鼠标事件
      this.maskElement = this.createElement('div', { class: 'ew-splitter__mask' });
      this.maskElement.style.display = 'none';
      this.splitterElement.appendChild(this.maskElement);

      this.shadow.appendChild(this.splitterElement);
    }

    this.ensureObservers();
    this.updateClasses();
    this.refreshPanels();
    this.measureContainer(true);

    if (!this.initialMeasureTimer) {
      this.initialMeasureTimer = setTimeout(() => {
        this.initialMeasureTimer = null;
        if (this.isConnected) {
          this.measureContainer(true);
        }
      }, 0);
    }
  }

  private ensureObservers(): void {
    if (!this.mutationObserver && typeof MutationObserver !== 'undefined') {
      this.mutationObserver = new MutationObserver((mutations) => {
        let shouldRefresh = false;
        for (const mutation of mutations) {
          if (mutation.type === 'childList' && mutation.target === this) {
            shouldRefresh = true;
            break;
          }
          if (mutation.type === 'attributes' && mutation.target.parentElement === this) {
            shouldRefresh = true;
            break;
          }
        }
        if (shouldRefresh) {
          this.refreshPanels();
        }
      });
      this.mutationObserver.observe(this, {
        childList: true,
        attributes: true,
        attributeFilter: ['size', 'min', 'max', 'resizable', 'collapsible'],
        subtree: true
      });
    }

    if (!this.resizeObserver && typeof ResizeObserver !== 'undefined' && this.splitterElement) {
      this.resizeObserver = new ResizeObserver(() => {
        this.measureContainer(true);
      });
      this.resizeObserver.observe(this.splitterElement);
    }

    window.removeEventListener('resize', this.windowResizeHandler);
    window.addEventListener('resize', this.windowResizeHandler);
  }

  private updateClasses(): void {
    if (!this.splitterElement) return;
    this.splitterElement.className = `ew-splitter ew-splitter--${this.splitterProps.layout}`;
  }

  private refreshPanels(): void {
    const paneElements = Array.from(this.children).filter(
      (element) => element.tagName === 'EW-SPLITTER-PANE'
    ) as EwSplitterPane[];

    // 通过 innerHTML 解析时子元素可能尚未完成升级，主动升级确保实例方法可用
    paneElements.forEach((element) => {
      if (
        typeof element.configureBar !== 'function' &&
        typeof customElements !== 'undefined' &&
        typeof customElements.upgrade === 'function'
      ) {
        customElements.upgrade(element);
      }
    });

    const previous = new Map(this.panels.map((panel) => [panel.element, panel]));
    const previousCount = this.panels.length;
    const nextPanels: PanelState[] = [];

    paneElements.forEach((element) => {
      const sizeAttr = element.getAttribute('size');
      const minAttr = element.getAttribute('min');
      const maxAttr = element.getAttribute('max');
      const resizable = element.getAttribute('resizable') !== 'false';
      const collapsible = parseCollapsible(element.getAttribute('collapsible'));
      const existing = previous.get(element);

      if (existing) {
        existing.min = minAttr ?? undefined;
        existing.max = maxAttr ?? undefined;
        existing.resizable = resizable;
        existing.collapsible = collapsible;
        if (existing.lastSizeAttr !== sizeAttr) {
          existing.size = sizeAttr ?? undefined;
          existing.lastSizeAttr = sizeAttr;
        }
        nextPanels.push(existing);
      } else {
        nextPanels.push({
          element,
          size: sizeAttr ?? undefined,
          lastSizeAttr: sizeAttr,
          min: minAttr ?? undefined,
          max: maxAttr ?? undefined,
          resizable,
          collapsible
        });
      }
    });

    // 清理已移除面板的样式与分割条
    this.panels.forEach((panel) => {
      if (!nextPanels.includes(panel)) {
        panel.element.style.flexBasis = '';
        if (typeof panel.element.configureBar === 'function') {
          panel.element.configureBar({ showBar: false });
        }
      }
    });

    if (nextPanels.length !== previousCount) {
      this.cacheCollapsedSize = [];
    }

    this.panels = nextPanels;
    this.movingIndex = null;
    this.cachePxSizes = [];
    this.pendingPxSizes = null;
    this.resetLazyOffset();
    this.updateMask();

    this.calculateSizes();
    this.applySizes(false);
  }

  private measureContainer(force = false): void {
    if (!this.splitterElement) return;

    const rect = this.splitterElement.getBoundingClientRect();
    const size =
      this.splitterProps.layout === 'horizontal'
        ? this.splitterElement.clientWidth || rect.width
        : this.splitterElement.clientHeight || rect.height;

    if (!force && size === this.containerSize) return;

    this.containerSize = size;
    this.calculateSizes();
    this.applySizes(false);
  }

  private calculateSizes(): void {
    const count = this.panels.length;
    const ratios: (number | undefined)[] = new Array(count);
    const container = this.containerSize;
    let emptyCount = 0;

    for (let i = 0; i < count; i += 1) {
      const itemSize = this.panels[i].size;

      if (isPercent(itemSize)) {
        ratios[i] = percentToRatio(itemSize);
      } else if (isPx(itemSize)) {
        if (container > 0) {
          ratios[i] = parsePx(itemSize) / container;
        } else {
          ratios[i] = undefined;
          emptyCount += 1;
        }
      } else if (itemSize !== undefined && itemSize !== null) {
        const num = Number(itemSize);
        if (!Number.isNaN(num) && container > 0) {
          ratios[i] = num / container;
        } else {
          ratios[i] = undefined;
          emptyCount += 1;
        }
      } else {
        ratios[i] = undefined;
        emptyCount += 1;
      }
    }

    const totalRatio = ratios.reduce<number>((acc, ratio) => acc + (ratio || 0), 0);

    let finalRatios: number[];
    if (totalRatio > 1 || emptyCount === 0) {
      // 超出容器或无空余面板时按比例缩放
      const scale = totalRatio > 0 ? 1 / totalRatio : 0;
      finalRatios = ratios.map((ratio) => (ratio === undefined ? 0 : ratio * scale));
    } else {
      // 剩余空间均分给未设置尺寸的面板
      const avgRest = (1 - totalRatio) / emptyCount;
      finalRatios = ratios.map((ratio) => (ratio === undefined ? avgRest : ratio));
    }

    this.percentSizes = finalRatios;
    this.pxSizes = finalRatios.map((ratio) => ratio * container);
  }

  private applySizes(emit: boolean): void {
    this.panels.forEach((panel, index) => {
      const px = this.pxSizes[index] ?? 0;
      const basis =
        this.containerSize > 0
          ? `${px}px`
          : `${(this.percentSizes[index] ?? 0) * 100}%`;

      panel.element.style.flexBasis = basis;

      const previousPx = panel.appliedPx;
      panel.appliedPx = px;
      if (
        emit &&
        previousPx !== undefined &&
        Math.abs(previousPx - px) > 0.01 &&
        typeof panel.element.notifySizeChange === 'function'
      ) {
        panel.element.notifySizeChange(px);
      }
    });

    this.updateBars();
  }

  private applyPanelSizes(pxSizes: number[], emit: boolean): void {
    this.panels.forEach((panel, index) => {
      panel.size = pxSizes[index] ?? 0;
    });
    this.calculateSizes();
    this.applySizes(emit);
  }

  private updateBars(): void {
    const count = this.panels.length;

    this.panels.forEach((panel, index) => {
      const nextPanel = this.panels[index + 1];
      const showBar = index !== count - 1;
      const panelSize = this.pxSizes[index] ?? 0;
      const nextSize = nextPanel ? this.pxSizes[index + 1] ?? 0 : 0;

      const resizable = nextPanel
        ? panel.resizable &&
          nextPanel.resizable &&
          (panelSize !== 0 || !panel.min) &&
          (nextSize !== 0 || !nextPanel.min)
        : false;

      const startCollapsible = isCollapsible(panel, panelSize, nextPanel, nextSize);
      const endCollapsible = isCollapsible(nextPanel, nextSize, panel, panelSize);

      if (typeof panel.element.configureBar === 'function') {
        panel.element.configureBar({
          index,
          layout: this.splitterProps.layout,
          lazy: this.splitterProps.lazy,
          showBar,
          resizable,
          startCollapsible,
          endCollapsible,
          onMoveStart: (barIndex) => this.handleMoveStart(barIndex),
          onMoving: (barIndex, offset) => this.handleMoving(barIndex, offset),
          onMoveEnd: (barIndex) => this.handleMoveEnd(barIndex),
          onCollapse: (barIndex, type) => this.handleCollapse(barIndex, type)
        });
      }
    });
  }

  private updateMask(): void {
    if (!this.maskElement) return;

    const moving = this.movingIndex !== null;
    this.maskElement.style.display = moving ? 'block' : 'none';
    this.maskElement.className = `ew-splitter__mask ew-splitter__mask--${this.splitterProps.layout}`;
  }

  private setLazyOffset(offset: number): void {
    this.style.setProperty('--ew-splitter-bar-offset', `${offset}px`);
  }

  private resetLazyOffset(): void {
    this.style.removeProperty('--ew-splitter-bar-offset');
  }

  private handleMoveStart(index: number): void {
    this.resetLazyOffset();
    this.movingIndex = { index, confirmed: false };
    this.cachePxSizes = [...this.pxSizes];
    this.pendingPxSizes = null;
    this.updateMask();

    document.body.style.cursor =
      this.splitterProps.layout === 'horizontal' ? 'ew-resize' : 'ns-resize';
    document.body.style.userSelect = 'none';

    this.dispatchCustomEvent('resize-start', {
      index,
      sizes: [...this.pxSizes]
    });
  }

  private handleMoving(index: number, offset: number): void {
    if (!this.movingIndex || !this.cachePxSizes.length) return;

    let confirmedIndex: number | null = null;

    // 相邻面板折叠后重叠时，找到最近的可拖拽分割条
    if (!this.movingIndex.confirmed && offset !== 0) {
      if (offset > 0) {
        confirmedIndex = index;
        this.movingIndex = { index, confirmed: true };
      } else {
        for (let i = index; i >= 0; i -= 1) {
          if ((this.cachePxSizes[i] ?? 0) > 0) {
            confirmedIndex = i;
            this.movingIndex = { index: i, confirmed: true };
            break;
          }
        }
      }
    }

    const mergedIndex = confirmedIndex ?? this.movingIndex.index;
    const nextIndex = mergedIndex + 1;
    if (nextIndex >= this.panels.length) return;

    const startPanel = this.panels[mergedIndex];
    const endPanel = this.panels[nextIndex];
    if (!startPanel || !endPanel) return;

    const numSizes = [...this.cachePxSizes];
    const startSize = numSizes[mergedIndex] ?? 0;
    const endSize = numSizes[nextIndex] ?? 0;

    const startMinSize = this.getLimitSize(startPanel.min, 0);
    const endMinSize = this.getLimitSize(endPanel.min, 0);
    const startMaxSize = this.getLimitSize(startPanel.max, this.containerSize || 0);
    const endMaxSize = this.getLimitSize(endPanel.max, this.containerSize || 0);

    let mergedOffset = offset;

    if (startSize + mergedOffset < startMinSize) {
      mergedOffset = startMinSize - startSize;
    }
    if (endSize - mergedOffset < endMinSize) {
      mergedOffset = endSize - endMinSize;
    }
    if (startSize + mergedOffset > startMaxSize) {
      mergedOffset = startMaxSize - startSize;
    }
    if (endSize - mergedOffset > endMaxSize) {
      mergedOffset = endMaxSize - endSize;
    }

    numSizes[mergedIndex] = startSize + mergedOffset;
    numSizes[nextIndex] = endSize - mergedOffset;
    this.pendingPxSizes = numSizes;
    this.setLazyOffset(mergedOffset);

    if (!this.splitterProps.lazy) {
      this.applyPanelSizes(numSizes, true);
      this.dispatchCustomEvent('resize', {
        index,
        sizes: [...this.pxSizes]
      });
    }
  }

  private handleMoveEnd(index: number): void {
    if (!this.movingIndex) return;

    if (this.splitterProps.lazy && this.pendingPxSizes) {
      this.applyPanelSizes(this.pendingPxSizes, true);
    }

    this.movingIndex = null;
    this.cachePxSizes = [];
    this.pendingPxSizes = null;
    this.resetLazyOffset();
    this.updateMask();

    document.body.style.cursor = '';
    document.body.style.userSelect = '';

    this.dispatchCustomEvent('resize-end', {
      index,
      sizes: [...this.pxSizes]
    });
  }

  private handleCollapse(index: number, type: CollapseType): void {
    if (!this.panels.length) return;

    const currentSizes = [...this.pxSizes];

    if (!this.cacheCollapsedSize.length) {
      currentSizes.forEach((size, i) => {
        this.cacheCollapsedSize.push(
          size <= 0 ? this.getLimitSize(this.panels[i]?.min, 0) : size
        );
      });
    }

    const currentIndex = type === 'start' ? index : index + 1;
    const targetIndex = type === 'start' ? index + 1 : index;
    if (currentIndex >= this.panels.length || targetIndex >= this.panels.length) return;

    const currentSize = currentSizes[currentIndex] ?? 0;
    const targetSize = currentSizes[targetIndex] ?? 0;

    if (currentSize !== 0 && targetSize !== 0) {
      currentSizes[currentIndex] = 0;
      currentSizes[targetIndex] = targetSize + currentSize;
      this.cacheCollapsedSize[index] = currentSize;
    } else {
      const totalSize = currentSize + targetSize;
      const targetCacheCollapsedSize = clamp(this.cacheCollapsedSize[index] ?? 0, 0, totalSize);
      const currentCacheCollapsedSize = totalSize - targetCacheCollapsedSize;

      currentSizes[targetIndex] = targetCacheCollapsedSize;
      currentSizes[currentIndex] = currentCacheCollapsedSize;
    }

    this.applyPanelSizes(currentSizes, true);

    this.dispatchCustomEvent('collapse', {
      index,
      type,
      sizes: [...this.pxSizes]
    });
  }

  private getLimitSize(value: string | number | undefined, defaultLimit: number): number {
    if (isPercent(value)) {
      return percentToRatio(value) * this.containerSize || 0;
    }
    if (isPx(value)) {
      return parsePx(value);
    }
    if (value === undefined || value === null) {
      return defaultLimit;
    }
    const num = Number(value);
    return Number.isNaN(num) ? defaultLimit : num;
  }

  disconnectedCallback(): void {
    this.mutationObserver?.disconnect();
    this.mutationObserver = null;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    window.removeEventListener('resize', this.windowResizeHandler);

    if (this.initialMeasureTimer) {
      clearTimeout(this.initialMeasureTimer);
      this.initialMeasureTimer = null;
    }

    this.movingIndex = null;
    this.cachePxSizes = [];
    this.pendingPxSizes = null;
    this.resetLazyOffset();
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }

  static get observedAttributes(): string[] {
    return ['layout', 'lazy'];
  }
}

// 注册组件
if (!customElements.get('ew-splitter')) {
  customElements.define('ew-splitter', EwSplitter);
}

import { BaseComponent } from '../../../utils/base-component';
import { ArrowIcon } from '@water-ui/icons';
import { splitterPaneStyles } from './style';

export interface SplitterBarConfig {
  index: number;
  layout: 'horizontal' | 'vertical';
  lazy: boolean;
  showBar: boolean;
  resizable: boolean;
  startCollapsible: boolean;
  endCollapsible: boolean;
  onMoveStart?: (index: number) => void;
  onMoving?: (index: number, offset: number) => void;
  onMoveEnd?: (index: number) => void;
  onCollapse?: (index: number, type: 'start' | 'end') => void;
}

export class EwSplitterPane extends BaseComponent {
  private panelElement: HTMLElement | null = null;
  private barElement: HTMLElement | null = null;
  private draggerElement: HTMLElement | null = null;
  private startIconElement: HTMLElement | null = null;
  private endIconElement: HTMLElement | null = null;
  private startSlotElement: HTMLSlotElement | null = null;
  private endSlotElement: HTMLSlotElement | null = null;
  private startPos: [number, number] | null = null;
  private renderedLayout: 'horizontal' | 'vertical' | null = null;
  private mouseMoveHandler: ((event: MouseEvent) => void) | null = null;
  private mouseUpHandler: (() => void) | null = null;
  private touchMoveHandler: ((event: TouchEvent) => void) | null = null;
  private touchEndHandler: (() => void) | null = null;
  private barConfig: SplitterBarConfig = {
    index: 0,
    layout: 'horizontal',
    lazy: false,
    showBar: false,
    resizable: true,
    startCollapsible: false,
    endCollapsible: false
  };

  protected render(): void {
    if (!this.panelElement) {
      this.shadow.innerHTML = '';
      this.injectStyles(splitterPaneStyles);

      // 面板内容
      this.panelElement = this.createElement('div', { class: 'ew-splitter-panel' });
      this.panelElement.appendChild(this.createElement('slot'));
      this.shadow.appendChild(this.panelElement);

      // 分割条
      this.barElement = this.createElement('div', { class: 'ew-splitter-bar' });
      this.barElement.style.display = 'none';

      const startIcon = this.createCollapseIcon('start');
      this.startIconElement = startIcon.icon;
      this.startSlotElement = startIcon.slot;

      this.draggerElement = this.createElement('div', {
        class: 'ew-splitter-bar__dragger'
      });
      this.draggerElement.addEventListener('mousedown', (event) =>
        this.handleMouseDown(event)
      );
      this.draggerElement.addEventListener(
        'touchstart',
        (event) => this.handleTouchStart(event),
        { passive: false }
      );

      const endIcon = this.createCollapseIcon('end');
      this.endIconElement = endIcon.icon;
      this.endSlotElement = endIcon.slot;

      this.barElement.appendChild(this.startIconElement);
      this.barElement.appendChild(this.draggerElement);
      this.barElement.appendChild(this.endIconElement);
      this.shadow.appendChild(this.barElement);
    }

    this.updateBar();
  }

  private createCollapseIcon(type: 'start' | 'end'): {
    icon: HTMLElement;
    slot: HTMLSlotElement;
  } {
    const icon = this.createElement('div', {
      class: 'ew-splitter-bar__collapse-icon',
      role: 'button'
    });
    const slot = this.createElement('slot', {
      name: type === 'start' ? 'start-collapsible' : 'end-collapsible'
    }) as HTMLSlotElement;
    icon.appendChild(slot);

    icon.addEventListener('click', (event) => {
      event.stopPropagation();
      this.handleCollapseClick(type);
    });

    return { icon, slot };
  }

  /** 由父级 ew-splitter 调用，更新分割条状态 */
  public configureBar(config: Partial<SplitterBarConfig>): void {
    this.barConfig = { ...this.barConfig, ...config };
    this.updateBar();
  }

  private updateBar(): void {
    if (
      !this.barElement ||
      !this.draggerElement ||
      !this.startIconElement ||
      !this.endIconElement ||
      !this.startSlotElement ||
      !this.endSlotElement
    ) {
      return;
    }

    const { layout, lazy, showBar, resizable, startCollapsible, endCollapsible } =
      this.barConfig;
    const isHorizontal = layout === 'horizontal';

    this.barElement.style.display = showBar ? '' : 'none';
    this.barElement.classList.toggle('ew-splitter-bar--horizontal', isHorizontal);
    this.barElement.classList.toggle('ew-splitter-bar--vertical', !isHorizontal);

    this.draggerElement.classList.toggle(
      'ew-splitter-bar__dragger-horizontal',
      isHorizontal
    );
    this.draggerElement.classList.toggle(
      'ew-splitter-bar__dragger-vertical',
      !isHorizontal
    );
    this.draggerElement.classList.toggle('is-disabled', !resizable);
    this.draggerElement.classList.toggle('is-lazy', resizable && lazy);
    this.draggerElement.style.width = isHorizontal ? '16px' : '100%';
    this.draggerElement.style.height = isHorizontal ? '100%' : '16px';
    this.draggerElement.style.cursor = !resizable
      ? 'auto'
      : isHorizontal
        ? 'ew-resize'
        : 'ns-resize';

    this.startIconElement.className = `ew-splitter-bar__collapse-icon ew-splitter-bar__${layout}-collapse-icon-start`;
    this.endIconElement.className = `ew-splitter-bar__collapse-icon ew-splitter-bar__${layout}-collapse-icon-end`;
    this.startIconElement.style.display = startCollapsible ? '' : 'none';
    this.endIconElement.style.display = endCollapsible ? '' : 'none';

    // 未提供自定义插槽内容时展示默认箭头
    if (this.renderedLayout !== layout) {
      this.renderedLayout = layout;
      this.startSlotElement.innerHTML = ArrowIcon({
        direction: isHorizontal ? 'left' : 'up',
        size: '12px'
      });
      this.endSlotElement.innerHTML = ArrowIcon({
        direction: isHorizontal ? 'right' : 'down',
        size: '12px'
      });
    }
  }

  private handleCollapseClick(type: 'start' | 'end'): void {
    if (!this.barConfig.showBar) return;
    this.barConfig.onCollapse?.(this.barConfig.index, type);
  }

  private handleMouseDown(event: MouseEvent): void {
    if (!this.barConfig.resizable || !this.barConfig.showBar) return;

    this.startPos = [event.pageX, event.pageY];
    this.setDraggerActive(true);
    this.barConfig.onMoveStart?.(this.barConfig.index);

    this.mouseMoveHandler = (e: MouseEvent) => this.handleMouseMove(e);
    this.mouseUpHandler = () => this.handleMouseUp();
    window.addEventListener('mouseup', this.mouseUpHandler);
    window.addEventListener('mousemove', this.mouseMoveHandler);
  }

  private handleMouseMove(event: MouseEvent): void {
    if (!this.startPos) return;

    const offset =
      this.barConfig.layout === 'horizontal'
        ? event.pageX - this.startPos[0]
        : event.pageY - this.startPos[1];
    this.barConfig.onMoving?.(this.barConfig.index, offset);
  }

  private handleMouseUp(): void {
    this.cleanupMouseListeners();
    this.startPos = null;
    this.setDraggerActive(false);
    this.barConfig.onMoveEnd?.(this.barConfig.index);
  }

  private handleTouchStart(event: TouchEvent): void {
    if (!this.barConfig.resizable || !this.barConfig.showBar) return;
    if (event.touches.length !== 1) return;

    event.preventDefault();
    const touch = event.touches[0];
    this.startPos = [touch.pageX, touch.pageY];
    this.setDraggerActive(true);
    this.barConfig.onMoveStart?.(this.barConfig.index);

    this.touchMoveHandler = (e: TouchEvent) => {
      if (!this.startPos || e.touches.length !== 1) return;
      e.preventDefault();
      const currentTouch = e.touches[0];
      const offset =
        this.barConfig.layout === 'horizontal'
          ? currentTouch.pageX - this.startPos[0]
          : currentTouch.pageY - this.startPos[1];
      this.barConfig.onMoving?.(this.barConfig.index, offset);
    };
    this.touchEndHandler = () => {
      this.cleanupTouchListeners();
      this.startPos = null;
      this.setDraggerActive(false);
      this.barConfig.onMoveEnd?.(this.barConfig.index);
    };

    window.addEventListener('touchend', this.touchEndHandler);
    window.addEventListener('touchmove', this.touchMoveHandler, { passive: false });
  }

  private cleanupMouseListeners(): void {
    if (this.mouseMoveHandler) {
      window.removeEventListener('mousemove', this.mouseMoveHandler);
    }
    if (this.mouseUpHandler) {
      window.removeEventListener('mouseup', this.mouseUpHandler);
    }
    this.mouseMoveHandler = null;
    this.mouseUpHandler = null;
  }

  private cleanupTouchListeners(): void {
    if (this.touchMoveHandler) {
      window.removeEventListener('touchmove', this.touchMoveHandler);
    }
    if (this.touchEndHandler) {
      window.removeEventListener('touchend', this.touchEndHandler);
    }
    this.touchMoveHandler = null;
    this.touchEndHandler = null;
  }

  private setDraggerActive(active: boolean): void {
    this.draggerElement?.classList.toggle(
      'ew-splitter-bar__dragger-active',
      active
    );
  }

  /** 由父级 ew-splitter 调用，派发 update:size 事件 */
  public notifySizeChange(size: number): void {
    this.dispatchCustomEvent('update:size', size);
  }

  /** 面板内容容器，对应 Element Plus 的 splitterPanelRef */
  public get splitterPanelRef(): HTMLElement | null {
    return this.panelElement;
  }

  disconnectedCallback(): void {
    this.cleanupMouseListeners();
    this.cleanupTouchListeners();
    this.startPos = null;
    this.setDraggerActive(false);
  }

  static get observedAttributes(): string[] {
    return ['size', 'min', 'max', 'resizable', 'collapsible'];
  }
}

// 注册组件
if (!customElements.get('ew-splitter-pane')) {
  customElements.define('ew-splitter-pane', EwSplitterPane);
}

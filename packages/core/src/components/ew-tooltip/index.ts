import { BaseComponent } from '../../utils/base-component';
import { TooltipPlacement, TooltipProps } from '../../types';
import { applyPosition, computePosition } from '../../utils/position';
import { tooltipStyles } from './style';

const PLACEMENTS: TooltipPlacement[] = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'left',
  'left-start',
  'left-end',
  'right',
  'right-start',
  'right-end'
];

const TRIGGERS: Array<TooltipProps['trigger']> = ['hover', 'click', 'focus', 'manual'];

let tooltipId = 0;

export class EwTooltip extends BaseComponent {
  private tooltipProps: TooltipProps = {};
  private popper: HTMLElement | null = null;
  private arrow: HTMLElement | null = null;
  private popperId = `ew-tooltip-${++tooltipId}`;
  private isOpen = false;
  private currentPlacement: TooltipPlacement = 'bottom';
  private showTimer: number | null = null;
  private hideTimer: number | null = null;
  private listenersBound = false;

  protected initProps(): void {
    super.initProps();

    const placementAttr = this.getAttribute('placement') as TooltipPlacement | null;
    const triggerAttr = this.getAttribute('trigger') as TooltipProps['trigger'] | null;
    const maxWidthAttr = this.getAttribute('max-width');

    this.tooltipProps = {
      content: this.getAttribute('content') || '',
      placement: placementAttr && PLACEMENTS.includes(placementAttr) ? placementAttr : 'bottom',
      effect: this.getAttribute('effect') === 'light' ? 'light' : 'dark',
      trigger: triggerAttr && TRIGGERS.includes(triggerAttr) ? triggerAttr : 'hover',
      offset: this.parseNumber(this.getAttribute('offset'), 8),
      showAfter: this.parseNumber(this.getAttribute('show-after'), 0),
      hideAfter: this.parseNumber(this.getAttribute('hide-after'), 200),
      disabled: this.hasAttribute('disabled'),
      maxWidth: maxWidthAttr || undefined,
      visible: this.hasAttribute('visible')
    };
  }

  private parseNumber(value: string | null, fallback: number): number {
    if (value === null || value === '') return fallback;

    const parsed = parseFloat(value);
    return Number.isNaN(parsed) ? fallback : parsed;
  }

  protected render(): void {
    const { content, effect, maxWidth, placement } = this.tooltipProps;

    this.shadow.innerHTML = '';
    this.injectStyles(tooltipStyles);

    // 触发元素插槽
    const slot = this.createElement('slot');

    // 浮层容器
    const popper = this.createElement('div', {
      class: `ew-tooltip__popper ${effect === 'light' ? 'is-light' : 'is-dark'}`,
      role: 'tooltip',
      id: this.popperId,
      'aria-hidden': 'true',
      'data-placement': placement || 'bottom'
    });

    if (maxWidth !== undefined) {
      popper.style.maxWidth =
        typeof maxWidth === 'number'
          ? `${maxWidth}px`
          : /^\d+(\.\d+)?$/.test(maxWidth)
            ? `${maxWidth}px`
            : maxWidth;
    }

    // 内容区域，支持 content 插槽覆盖 content 属性
    const contentWrapper = this.createElement('div', { class: 'ew-tooltip__content' });
    const contentSlot = this.createElement('slot', { name: 'content' });
    contentSlot.textContent = content || '';
    contentWrapper.appendChild(contentSlot);

    // 箭头
    const arrow = this.createElement('span', { class: 'ew-tooltip__arrow', 'aria-hidden': 'true' });

    popper.appendChild(contentWrapper);
    popper.appendChild(arrow);

    this.shadow.appendChild(slot);
    this.shadow.appendChild(popper);

    this.popper = popper;
    this.arrow = arrow;
    this.currentPlacement = this.tooltipProps.placement || 'bottom';

    // 重新渲染后保持显示状态
    if (this.isOpen) {
      popper.classList.add('is-visible');
      popper.setAttribute('aria-hidden', 'false');
      this.updatePosition();
    }
  }

  /** 计算并应用浮层位置 */
  private updatePosition(): void {
    if (!this.popper || !this.isOpen) return;

    const hostRect = this.getBoundingClientRect();
    const popperRect = this.popper.getBoundingClientRect();
    const result = computePosition({
      anchor: hostRect,
      popper: { width: popperRect.width, height: popperRect.height },
      placement: this.tooltipProps.placement || 'bottom',
      offset: this.tooltipProps.offset ?? 8,
      arrowSize: 6
    });

    this.currentPlacement = result.placement;
    applyPosition(this.popper, result, this.arrow);
  }

  private setOpen(open: boolean, emit: boolean): void {
    if (this.isOpen === open) return;

    this.isOpen = open;

    if (!this.popper) return;

    if (open) {
      this.updatePosition();
      this.popper.classList.add('is-visible');
      this.popper.setAttribute('aria-hidden', 'false');
      this.setAttribute('aria-describedby', this.popperId);
    } else {
      this.popper.classList.remove('is-visible');
      this.popper.setAttribute('aria-hidden', 'true');
      this.removeAttribute('aria-describedby');
    }

    if (emit) {
      this.dispatchCustomEvent(open ? 'show' : 'hide', { placement: this.currentPlacement });
      this.dispatchCustomEvent('update:visible', open);
    }
  }

  private scheduleShow(): void {
    this.clearTimers();
    const delay = this.tooltipProps.showAfter ?? 0;

    if (delay > 0) {
      this.showTimer = window.setTimeout(() => this.show(), delay);
    } else {
      this.show();
    }
  }

  private scheduleHide(): void {
    this.clearTimers();
    const delay = this.tooltipProps.hideAfter ?? 200;

    if (delay > 0) {
      this.hideTimer = window.setTimeout(() => this.hide(), delay);
    } else {
      this.hide();
    }
  }

  private clearTimers(): void {
    if (this.showTimer !== null) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }
    if (this.hideTimer !== null) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }

  private handleMouseEnter = (): void => {
    if (this.tooltipProps.trigger !== 'hover' || this.tooltipProps.disabled) return;
    this.scheduleShow();
  };

  private handleMouseLeave = (): void => {
    if (this.tooltipProps.trigger !== 'hover') return;
    this.scheduleHide();
  };

  private handleHostClick = (): void => {
    if (this.tooltipProps.trigger !== 'click' || this.tooltipProps.disabled) return;

    if (this.isOpen) {
      this.hide();
    } else {
      this.show();
    }
  };

  private handleFocusIn = (): void => {
    if (this.tooltipProps.trigger !== 'focus' || this.tooltipProps.disabled) return;
    this.scheduleShow();
  };

  private handleFocusOut = (): void => {
    if (this.tooltipProps.trigger !== 'focus') return;
    this.scheduleHide();
  };

  private handleDocumentClick = (event: MouseEvent): void => {
    if (this.tooltipProps.trigger !== 'click' || !this.isOpen) return;

    if (!event.composedPath().includes(this)) {
      this.hide();
    }
  };

  private handleViewportChange = (): void => {
    if (this.isOpen) this.updatePosition();
  };

  private bindListeners(): void {
    if (this.listenersBound) return;

    this.addEventListener('mouseenter', this.handleMouseEnter);
    this.addEventListener('mouseleave', this.handleMouseLeave);
    this.addEventListener('click', this.handleHostClick);
    this.addEventListener('focusin', this.handleFocusIn);
    this.addEventListener('focusout', this.handleFocusOut);
    document.addEventListener('click', this.handleDocumentClick);
    window.addEventListener('scroll', this.handleViewportChange, true);
    window.addEventListener('resize', this.handleViewportChange);
    this.listenersBound = true;
  }

  private unbindListeners(): void {
    if (!this.listenersBound) return;

    this.removeEventListener('mouseenter', this.handleMouseEnter);
    this.removeEventListener('mouseleave', this.handleMouseLeave);
    this.removeEventListener('click', this.handleHostClick);
    this.removeEventListener('focusin', this.handleFocusIn);
    this.removeEventListener('focusout', this.handleFocusOut);
    document.removeEventListener('click', this.handleDocumentClick);
    window.removeEventListener('scroll', this.handleViewportChange, true);
    window.removeEventListener('resize', this.handleViewportChange);
    this.listenersBound = false;
  }

  // 公共方法
  public show(): void {
    if (this.tooltipProps.disabled) return;

    this.clearTimers();

    if (this.hasAttribute('visible')) {
      this.setOpen(true, false);
      return;
    }

    this.setAttribute('visible', '');
  }

  public hide(): void {
    this.clearTimers();

    if (!this.hasAttribute('visible')) {
      this.setOpen(false, false);
      return;
    }

    this.removeAttribute('visible');
  }

  public update(): void {
    this.updatePosition();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.bindListeners();

    if (this.tooltipProps.visible && !this.tooltipProps.disabled) {
      this.setOpen(true, false);
    }
  }

  disconnectedCallback(): void {
    this.unbindListeners();
    this.clearTimers();
    this.setOpen(false, false);
  }

  static get observedAttributes(): string[] {
    return [
      'content',
      'placement',
      'effect',
      'trigger',
      'offset',
      'show-after',
      'hide-after',
      'disabled',
      'max-width',
      'visible'
    ];
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue === newValue) return;

    // visible 只切换显示状态，无需重建浮层
    if (name === 'visible') {
      this.tooltipProps.visible = newValue !== null;
      this.setOpen(newValue !== null && !this.tooltipProps.disabled, true);
      return;
    }

    this.initProps();
    this.render();
    this.setOpen(this.tooltipProps.visible === true && !this.tooltipProps.disabled, false);

    if (this.tooltipProps.disabled) {
      this.clearTimers();
    }
  }
}

// 注册组件
customElements.define('ew-tooltip', EwTooltip);

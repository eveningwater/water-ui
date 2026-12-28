import { BaseComponent } from '../../utils/base-component';
import { SpaceProps } from '../../types';
import { spaceStyles } from './style';
import { EwSpaceItem } from './ew-space-item';

const ALIGNMENTS = ['start', 'end', 'center', 'baseline', 'stretch'];

export class EwSpace extends BaseComponent {
  private spaceProps: SpaceProps = {};
  private spacerElements: HTMLElement[] = [];
  static ewSpaceItem: typeof EwSpaceItem;

  private handleSlotChangeBound = () => this.syncSpacer();

  protected initProps(): void {
    super.initProps();

    const directionAttr = this.getAttribute('direction');
    const alignmentAttr = this.getAttribute('alignment');
    const fillRatioAttr = this.getAttribute('fill-ratio');

    this.spaceProps = {
      direction: directionAttr === 'vertical' ? 'vertical' : 'horizontal',
      alignment: (ALIGNMENTS.includes(alignmentAttr || '')
        ? alignmentAttr
        : 'start') as SpaceProps['alignment'],
      size: this.parseSize(this.getAttribute('size')),
      wrap: this.hasAttribute('wrap'),
      fill: this.hasAttribute('fill'),
      fillRatio: fillRatioAttr !== null && !isNaN(parseFloat(fillRatioAttr)) ? parseFloat(fillRatioAttr) : undefined,
      spacer: this.getAttribute('spacer') || undefined,
      tag: this.getAttribute('tag') || 'div'
    };
  }

  private parseSize(sizeAttr: string | null): number | 'small' | 'default' | 'large' | [number, number] | undefined {
    if (!sizeAttr) return 'default';

    if (sizeAttr === 'small' || sizeAttr === 'default' || sizeAttr === 'large') {
      return sizeAttr;
    }

    if (sizeAttr.includes(',')) {
      const parts = sizeAttr.split(',').map((s) => s.trim());
      if (parts.length === 2) {
        const x = parseInt(parts[0]);
        const y = parseInt(parts[1]);
        if (!isNaN(x) && !isNaN(y)) {
          return [x, y];
        }
      }
    }

    const num = parseInt(sizeAttr);
    return isNaN(num) ? 'default' : num;
  }

  protected render(): void {
    const { tag, size, fillRatio } = this.spaceProps;

    // 清空并重新渲染
    this.shadow.innerHTML = '';

    // 注入样式
    this.injectStyles(spaceStyles);

    // 创建空间容器
    const space = this.createElement(tag || 'div', {
      class: this.getSpaceClasses()
    });

    // 设置 CSS 变量
    if (typeof size === 'number') {
      space.style.setProperty('--ew-space-gap', `${size}px`);
    } else if (Array.isArray(size)) {
      const [x, y] = size;
      space.style.setProperty('--ew-space-gap-x', `${x}px`);
      space.style.setProperty('--ew-space-gap-y', `${y}px`);
    }

    if (fillRatio !== undefined) {
      space.style.setProperty('--ew-space-fill-ratio', String(fillRatio));
    }

    // 添加插槽内容
    const slot = this.createElement('slot');
    slot.addEventListener('slotchange', this.handleSlotChangeBound);
    space.appendChild(slot);

    // 添加到 Shadow DOM
    this.shadow.appendChild(space);

    // 同步自定义间隔元素
    this.syncSpacer();
  }

  /** 按照 spacer 配置在子元素之间插入间隔元素 */
  private syncSpacer(): void {
    // 组件未挂载时只做清理，避免反复插入触发 slotchange
    if (!this.isConnected) {
      this.spacerElements.forEach((element) => element.remove());
      this.spacerElements = [];
      return;
    }

    const { spacer } = this.spaceProps;
    const items = Array.from(this.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && !child.hasAttribute('data-ew-space-spacer')
    );
    const expected = spacer === undefined ? 0 : Math.max(items.length - 1, 0);
    const spacerText = spacer === undefined ? '' : String(spacer);

    const isUpToDate =
      this.spacerElements.length === expected &&
      this.spacerElements.every((element) => element.isConnected && element.textContent === spacerText);

    if (isUpToDate) return;

    this.spacerElements.forEach((element) => element.remove());
    this.spacerElements = [];

    if (expected === 0) return;

    items.slice(0, -1).forEach((item) => {
      const spacerElement = document.createElement('span');
      spacerElement.className = 'ew-space__spacer';
      spacerElement.setAttribute('data-ew-space-spacer', '');
      spacerElement.setAttribute('aria-hidden', 'true');
      spacerElement.textContent = spacerText;
      item.insertAdjacentElement('afterend', spacerElement);
      this.spacerElements.push(spacerElement);
    });
  }

  private getSpaceClasses(): string {
    const { direction, alignment, size, wrap, fill } = this.spaceProps;
    const classes = ['ew-space'];

    // 方向类
    classes.push(`ew-space--${direction || 'horizontal'}`);

    // 对齐类
    if (alignment) {
      classes.push(`ew-space--${alignment}`);
    }

    // 换行类
    if (wrap) {
      classes.push('ew-space--wrap');
    }

    // 填充类
    if (fill) {
      classes.push('ew-space--fill');
    }

    // 间距类
    if (typeof size === 'string') {
      classes.push(`ew-space--${size}`);
    } else if (typeof size === 'number' || Array.isArray(size)) {
      classes.push('ew-space--custom');
    }

    return classes.join(' ');
  }

  // 公共方法
  public setDirection(direction: 'horizontal' | 'vertical'): void {
    this.spaceProps.direction = direction;
    if (this.getAttribute('direction') === direction) {
      this.render();
    } else {
      this.setAttribute('direction', direction);
    }
  }

  public setAlignment(alignment: 'start' | 'end' | 'center' | 'baseline' | 'stretch'): void {
    this.spaceProps.alignment = alignment;
    if (this.getAttribute('alignment') === alignment) {
      this.render();
    } else {
      this.setAttribute('alignment', alignment);
    }
  }

  public setSize(size: number | 'small' | 'default' | 'large' | [number, number]): void {
    this.spaceProps.size = size;
    const value = Array.isArray(size) ? size.join(',') : String(size);
    if (this.getAttribute('size') === value) {
      this.render();
    } else {
      this.setAttribute('size', value);
    }
  }

  public setWrap(wrap: boolean): void {
    this.spaceProps.wrap = wrap;
    if (this.hasAttribute('wrap') === wrap) {
      this.render();
    } else {
      this.toggleAttribute('wrap', wrap);
    }
  }

  public setFill(fill: boolean): void {
    this.spaceProps.fill = fill;
    if (this.hasAttribute('fill') === fill) {
      this.render();
    } else {
      this.toggleAttribute('fill', fill);
    }
  }

  public setFillRatio(ratio: number): void {
    this.spaceProps.fillRatio = ratio;
    const value = String(ratio);
    if (this.getAttribute('fill-ratio') === value) {
      this.render();
    } else {
      this.setAttribute('fill-ratio', value);
    }
  }

  public setSpacer(spacer: string | number): void {
    this.spaceProps.spacer = String(spacer);
    const value = String(spacer);
    if (this.getAttribute('spacer') === value) {
      this.render();
    } else {
      this.setAttribute('spacer', value);
    }
  }

  disconnectedCallback(): void {
    this.spacerElements.forEach((element) => element.remove());
    this.spacerElements = [];
  }

  static get observedAttributes(): string[] {
    return ['direction', 'alignment', 'size', 'wrap', 'fill', 'fill-ratio', 'spacer', 'tag'];
  }

  attributeChangedCallback(_name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue === newValue) return;

    // 重新初始化属性并渲染
    this.initProps();
    this.render();
  }
}

// 注册组件
customElements.define('ew-space', EwSpace);

EwSpace.ewSpaceItem = EwSpaceItem;
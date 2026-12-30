import { BaseComponent } from '../../utils/base-component';
import { ProgressProps, ProgressStatus, ProgressType } from '../../types';
import { CheckIcon, ErrorIcon, WarningIcon } from '@water-ui/icons';
import { progressStyles } from './style';

const PROGRESS_TYPES: ProgressType[] = ['line', 'circle'];
const PROGRESS_STATUSES: ProgressStatus[] = ['success', 'warning', 'danger'];

/** 百分比统一裁剪到 0 - 100，非法值按 0 处理 */
const clampPercentage = (value: number | undefined): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value as number)));
};

const readNumberAttr = (value: string | null, fallback: number): number => {
  if (value === null || value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

export class EwProgress extends BaseComponent {
  private progressProps: ProgressProps = {};
  private formatter?: (percentage: number) => string;

  protected initProps(): void {
    super.initProps();

    const type = this.getAttribute('type') as ProgressType | null;
    const status = this.getAttribute('status') as ProgressStatus | null;

    this.progressProps = {
      percentage: readNumberAttr(this.getAttribute('percentage'), 0),
      type: type && PROGRESS_TYPES.includes(type) ? type : 'line',
      status: status && PROGRESS_STATUSES.includes(status) ? status : '',
      color: this.getAttribute('color') || '',
      strokeWidth: readNumberAttr(this.getAttribute('stroke-width'), 6),
      // 默认显示百分比文字，写 show-text="false" 关闭
      showText: this.getAttribute('show-text') === null ? true : readBooleanAttr(this.getAttribute('show-text')),
      textInside: readBooleanAttr(this.getAttribute('text-inside')),
      striped: readBooleanAttr(this.getAttribute('striped')),
      stripedFlow: readBooleanAttr(this.getAttribute('striped-flow'))
    };
  }

  protected render(): void {
    const {
      percentage,
      type = 'line',
      status = '',
      color,
      strokeWidth = 6,
      showText = true,
      textInside,
      striped,
      stripedFlow
    } = this.progressProps;

    const value = clampPercentage(percentage);
    const text = this.getText(value);
    const withStatusIcon = Boolean(status) && showText;

    this.shadow.innerHTML = '';
    this.injectStyles(progressStyles);

    const root = this.createElement('div', { class: 'ew-progress' });
    root.setAttribute('role', 'progressbar');
    root.setAttribute('aria-valuemin', '0');
    root.setAttribute('aria-valuemax', '100');
    root.setAttribute('aria-valuenow', String(value));
    root.setAttribute('aria-valuetext', text);

    const classes = ['ew-progress', `ew-progress--${type}`];
    if (status) classes.push(`ew-progress--${status}`);
    // 仅条形支持条纹，环形条纹没有意义
    if (type === 'line' && striped) classes.push('ew-progress--striped');
    if (type === 'line' && striped && stripedFlow) classes.push('ew-progress--striped-flow');
    if (type === 'line' && textInside && showText) classes.push('ew-progress--text-inside');
    root.className = classes.join(' ');

    // 自定义颜色优先落到内联自定义属性上，环形与条形共用
    if (color) root.style.setProperty('--ew-progress-color', color);

    if (type === 'circle') {
      this.renderCircle(root, value, strokeWidth, showText, withStatusIcon, status);
    } else {
      this.renderLine(root, value, strokeWidth, showText, textInside, withStatusIcon, status);
    }

    this.shadow.appendChild(root);
  }

  /** 条形进度条 */
  private renderLine(
    root: HTMLElement,
    value: number,
    strokeWidth: number,
    showText: boolean,
    textInside: boolean | undefined,
    withStatusIcon: boolean,
    status: ProgressStatus | ''
  ): void {
    const wrap = this.createElement('div', { class: 'ew-progress__bar-wrap' });
    wrap.style.setProperty('--ew-progress-height', `${Math.max(1, strokeWidth)}px`);

    const bar = this.createElement('div', { class: 'ew-progress__bar' });
    bar.style.width = `${value}%`;

    // 文字放内部时，进度条需要足够高才能容纳文字
    if (textInside && showText) {
      const inner = this.createElement('span', { class: 'ew-progress__inner-text' });
      inner.textContent = this.getText(value);
      bar.appendChild(inner);
    }

    wrap.appendChild(bar);
    root.appendChild(wrap);

    if (!showText || textInside) return;

    const label = this.createLabel(value, withStatusIcon, status, 'ew-progress__text');
    root.appendChild(label);
  }

  /** 环形进度条 */
  private renderCircle(
    root: HTMLElement,
    value: number,
    strokeWidth: number,
    showText: boolean,
    withStatusIcon: boolean,
    status: ProgressStatus | ''
  ): void {
    const size = 100;
    const stroke = Math.max(1, strokeWidth);
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;

    const wrap = this.createElement('div', { class: 'ew-progress__circle-wrap' });

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ew-progress__circle');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);

    const track = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    track.setAttribute('class', 'ew-progress__circle-track');
    track.setAttribute('cx', String(size / 2));
    track.setAttribute('cy', String(size / 2));
    track.setAttribute('r', String(radius));
    track.setAttribute('fill', 'none');
    track.setAttribute('stroke-width', String(stroke));

    const bar = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    bar.setAttribute('class', 'ew-progress__circle-bar');
    bar.setAttribute('cx', String(size / 2));
    bar.setAttribute('cy', String(size / 2));
    bar.setAttribute('r', String(radius));
    bar.setAttribute('fill', 'none');
    bar.setAttribute('stroke-width', String(stroke));
    bar.setAttribute('stroke-linecap', 'round');
    bar.setAttribute('stroke-dasharray', String(circumference));
    bar.setAttribute('stroke-dashoffset', String(circumference * (1 - value / 100)));
    // 让进度从 12 点方向开始顺时针增长
    bar.setAttribute('transform', `rotate(-90 ${size / 2} ${size / 2})`);

    svg.appendChild(track);
    svg.appendChild(bar);
    wrap.appendChild(svg);

    if (showText) {
      const label = this.createLabel(value, withStatusIcon, status, 'ew-progress__circle-text');
      wrap.appendChild(label);
    }

    root.appendChild(wrap);
  }

  /** 百分比文字（状态图标 + 文本） */
  private createLabel(
    value: number,
    withStatusIcon: boolean,
    status: ProgressStatus | '',
    baseClass: string
  ): HTMLElement {
    const label = this.createElement('span', { class: baseClass });
    if (status) label.classList.add(`${baseClass}--${status}`);

    if (withStatusIcon) {
      label.innerHTML = this.getStatusIcon(status);
      return label;
    }

    label.textContent = this.getText(value);
    return label;
  }

  private getStatusIcon(status: ProgressStatus | ''): string {
    if (status === 'success') return CheckIcon({ size: '16px' });
    if (status === 'warning') return WarningIcon({ size: '16px' });
    if (status === 'danger') return ErrorIcon({ size: '16px' });
    return '';
  }

  /** 百分比文字，支持通过 format 属性（方法）自定义 */
  private getText(value: number): string {
    if (typeof this.formatter === 'function') {
      const formatted = this.formatter(value);
      if (typeof formatted === 'string' && formatted !== '') return formatted;
    }
    return `${value}%`;
  }

  // ========== 公共方法 ==========

  /** 自定义百分比文字，传入 undefined 恢复默认的 「0%」 形式 */
  public set format(fn: ((percentage: number) => string) | undefined) {
    this.formatter = fn;
    if (this.isConnected) this.render();
  }

  public get format(): ((percentage: number) => string) | undefined {
    return this.formatter;
  }

  /** 当前百分比（已裁剪到 0 - 100） */
  public getPercentage(): number {
    return clampPercentage(this.progressProps.percentage);
  }

  /** 设置百分比，等价于修改 percentage 属性 */
  public setPercentage(value: number): void {
    const next = String(clampPercentage(value));
    if (this.getAttribute('percentage') === next) {
      this.initProps();
      this.render();
      return;
    }
    this.setAttribute('percentage', next);
  }

  static get observedAttributes(): string[] {
    return [
      'percentage',
      'type',
      'status',
      'color',
      'stroke-width',
      'show-text',
      'text-inside',
      'striped',
      'striped-flow'
    ];
  }
}

// 注册组件
if (!customElements.get('ew-progress')) {
  customElements.define('ew-progress', EwProgress);
}

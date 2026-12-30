import { BaseComponent } from '../../utils/base-component';
import { SkeletonProps } from '../../types';
import { skeletonStyles } from './style';

const DEFAULT_ROWS = 3;
const DEFAULT_AVATAR_SIZE = 40;

const readNumberAttr = (value: string | null, fallback: number): number => {
  if (value === null || value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
};

/** 布尔属性默认 true，显式写 "false" 时关闭 */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

export class EwSkeleton extends BaseComponent {
  private skeletonProps: SkeletonProps = {};

  protected initProps(): void {
    super.initProps();

    this.skeletonProps = {
      rows: Math.floor(readNumberAttr(this.getAttribute('rows'), DEFAULT_ROWS)),
      animated: readBooleanAttr(this.getAttribute('animated')),
      // 默认处于加载中，写 loading="false" 时展示真实内容
      loading: this.getAttribute('loading') === null ? true : readBooleanAttr(this.getAttribute('loading')),
      avatar: readBooleanAttr(this.getAttribute('avatar')),
      avatarSize: readNumberAttr(this.getAttribute('avatar-size'), DEFAULT_AVATAR_SIZE),
      // 默认展示标题占位，写 title="false" 关闭
      title: this.getAttribute('title') === null ? true : readBooleanAttr(this.getAttribute('title'))
    };
  }

  protected render(): void {
    const {
      rows = DEFAULT_ROWS,
      animated,
      loading = true,
      avatar,
      avatarSize = DEFAULT_AVATAR_SIZE,
      title = true
    } = this.skeletonProps;

    this.shadow.innerHTML = '';
    this.injectStyles(skeletonStyles);

    const classes = ['ew-skeleton'];
    if (animated) classes.push('ew-skeleton--animated');
    if (avatar) classes.push('ew-skeleton--with-avatar');
    if (!loading) classes.push('ew-skeleton--loaded');

    const root = this.createElement('div', { class: classes.join(' ') });
    root.setAttribute('role', 'status');
    root.setAttribute('aria-busy', String(Boolean(loading)));
    root.setAttribute('aria-label', loading ? '加载中' : '加载完成');

    const placeholder = this.createElement('div', { class: 'ew-skeleton__placeholder' });

    if (avatar) {
      const avatarElement = this.createElement('div', { class: 'ew-skeleton__avatar' });
      avatarElement.style.setProperty('--ew-skeleton-avatar-size', `${avatarSize}px`);
      placeholder.appendChild(avatarElement);
    }

    const body = this.createElement('div', { class: 'ew-skeleton__body' });

    if (title) {
      body.appendChild(this.createElement('div', { class: 'ew-skeleton__title' }));
    }

    for (let index = 0; index < rows; index += 1) {
      const row = this.createElement('div', { class: 'ew-skeleton__row' });
      // 最后一行留白，视觉上更接近真实文本段落
      if (index === rows - 1 && rows > 1) row.style.width = '60%';
      body.appendChild(row);
    }

    placeholder.appendChild(body);

    const content = this.createElement('div', { class: 'ew-skeleton__content' });
    content.appendChild(this.createElement('slot'));

    root.appendChild(placeholder);
    root.appendChild(content);
    this.shadow.appendChild(root);
  }

  // ========== 公共方法 ==========

  /** 是否处于加载中 */
  public getLoading(): boolean {
    return this.skeletonProps.loading ?? true;
  }

  /** 切换加载状态，等价于修改 loading 属性 */
  public setLoading(loading: boolean): void {
    this.setAttribute('loading', String(Boolean(loading)));
  }

  static get observedAttributes(): string[] {
    return ['rows', 'animated', 'loading', 'avatar', 'avatar-size', 'title'];
  }
}

// 注册组件
if (!customElements.get('ew-skeleton')) {
  customElements.define('ew-skeleton', EwSkeleton);
}

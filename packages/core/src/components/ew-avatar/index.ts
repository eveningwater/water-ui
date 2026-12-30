import { BaseComponent } from '../../utils/base-component';
import { AvatarProps, AvatarShape } from '../../types';
import { UserIcon } from '@water-ui/icons';
import { avatarStyles } from './style';

const NAMED_SIZES: Record<string, string> = {
  small: '24px',
  medium: '32px',
  large: '40px'
};

const AVATAR_FITS = ['fill', 'contain', 'cover', 'none', 'scale-down'];

/** 数字按像素处理，命名尺寸走内置映射，其余按原样交给 CSS */
const normalizeSize = (value: string | null): string => {
  const raw = (value ?? '').trim();
  if (!raw) return NAMED_SIZES.medium;
  if (NAMED_SIZES[raw]) return NAMED_SIZES[raw];

  const numeric = Number(raw);
  if (Number.isFinite(numeric) && numeric > 0) return `${numeric}px`;

  return raw;
};

const normalizeShape = (value: string | null): AvatarShape => (value === 'square' ? 'square' : 'circle');

export class EwAvatar extends BaseComponent {
  private avatarProps: AvatarProps = {};
  private rootElement: HTMLElement | null = null;
  private imageElement: HTMLImageElement | null = null;
  private fallbackElement: HTMLElement | null = null;
  private slotElement: HTMLSlotElement | null = null;
  /** 图片加载失败后切换到占位内容 */
  private imageError = false;
  /** 记录上一次的地址，地址变化时重置失败状态 */
  private lastSrc = '';
  private slotHasContent = false;

  protected initProps(): void {
    super.initProps();

    const fit = this.getAttribute('fit');

    this.avatarProps = {
      src: this.getAttribute('src') ?? '',
      alt: this.getAttribute('alt') ?? '',
      srcset: this.getAttribute('srcset') ?? '',
      size: this.getAttribute('size') ?? 'medium',
      shape: normalizeShape(this.getAttribute('shape')),
      fit: fit && AVATAR_FITS.includes(fit) ? fit : 'cover'
    };
  }

  protected render(): void {
    const { src = '', alt, srcset, size, shape = 'circle', fit = 'cover' } = this.avatarProps;

    // 地址变化后重新尝试加载图片
    if (src !== this.lastSrc) {
      this.imageError = false;
      this.lastSrc = src;
    }

    const hasImage = Boolean(src) && !this.imageError;
    this.slotHasContent = this.hasSlotContent();

    this.shadow.innerHTML = '';
    this.injectStyles(avatarStyles);

    const sizeValue = normalizeSize(typeof size === 'number' ? String(size) : size ?? null);

    const classes = ['ew-avatar', `ew-avatar--${shape}`];
    if (hasImage) classes.push('ew-avatar--with-image');
    this.rootElement = this.createElement('span', { class: classes.join(' ') });
    // 尺寸统一通过自定义属性下发，命名尺寸与自定义数值共用一套样式
    this.rootElement.style.setProperty('--ew-avatar-size', sizeValue);

    this.imageElement = this.createElement('img', {
      class: 'ew-avatar__image',
      alt: alt ?? ''
    }) as HTMLImageElement;
    // 加载失败后不再设置地址，避免相同地址反复触发 error
    if (hasImage) {
      this.imageElement.setAttribute('src', src);
      if (srcset) this.imageElement.setAttribute('srcset', srcset);
      this.imageElement.addEventListener('error', this.handleImageError);
    }
    this.imageElement.style.objectFit = fit ?? 'cover';

    this.fallbackElement = this.createElement('span', { class: 'ew-avatar__fallback' });
    if (this.slotHasContent) {
      this.slotElement = this.createElement('slot') as HTMLSlotElement;
      this.slotElement.addEventListener('slotchange', this.handleSlotChange);
      this.fallbackElement.appendChild(this.slotElement);
    } else {
      // 没有图片也没有内容时展示内置的用户图标占位
      this.fallbackElement.innerHTML = UserIcon({ size: '60%' });
      this.fallbackElement.setAttribute('aria-hidden', 'true');
    }

    this.rootElement.appendChild(this.imageElement);
    this.rootElement.appendChild(this.fallbackElement);
    this.shadow.appendChild(this.rootElement);
  }

  private handleImageError = (): void => {
    const src = this.avatarProps.src ?? '';
    this.imageError = true;
    this.render();
    this.dispatchCustomEvent('error', { src });
  };

  private handleSlotChange = (): void => {
    // 插槽内容从无到有（或反过来）时，需要在图标与插槽之间切换
    if (this.hasSlotContent() !== this.slotHasContent) this.render();
  };

  /** 默认插槽是否有可见内容 */
  private hasSlotContent(): boolean {
    return Array.from(this.childNodes).some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE ||
        (node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== '')
    );
  }

  // ========== 公共方法 ==========

  /** 当前图片地址 */
  public getSrc(): string {
    return this.avatarProps.src ?? '';
  }

  /** 设置图片地址，会自动重置加载失败状态 */
  public setSrc(src: string): void {
    this.setAttribute('src', src ?? '');
  }

  static get observedAttributes(): string[] {
    return ['src', 'alt', 'srcset', 'size', 'shape', 'fit'];
  }
}

// 注册组件
if (!customElements.get('ew-avatar')) {
  customElements.define('ew-avatar', EwAvatar);
}

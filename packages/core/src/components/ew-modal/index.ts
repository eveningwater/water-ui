import { BaseComponent } from '../../utils/base-component';
import { CloseIcon } from '@water-ui/icons';
import { ModalProps } from '../../types';
import { modalStyles } from './style';

export class EwModal extends BaseComponent {
  private modalProps: ModalProps = {};
  private keydownBound = false;
  private previousBodyOverflow: string | null = null;

  private handleKeydownBound = (event: KeyboardEvent) => this.handleKeydown(event);

  protected initProps(): void {
    super.initProps();
    this.modalProps = {
      modelValue: this.getAttribute('model-value') === 'true',
      title: this.getAttribute('title') || '',
      width: this.getAttribute('width') || '500px',
      fullscreen: this.hasAttribute('fullscreen'),
      top: this.getAttribute('top') || '15vh',
      center: this.hasAttribute('center'),
      showClose: this.getAttribute('show-close') !== 'false',
      showCancelButton: this.hasAttribute('show-cancel-button'),
      showConfirmButton: this.hasAttribute('show-confirm-button'),
      cancelButtonText: this.getAttribute('cancel-button-text') || '取消',
      confirmButtonText: this.getAttribute('confirm-button-text') || '确定',
      closeOnClickModal: this.getAttribute('close-on-click-modal') !== 'false',
      closeOnPressEscape: this.getAttribute('close-on-press-escape') !== 'false',
      lockScroll: this.getAttribute('lock-scroll') !== 'false',
      appendToBody: this.hasAttribute('append-to-body')
    };
  }

  protected render(): void {
    const { modelValue, title, fullscreen, center } = this.modalProps;

    if (!modelValue) {
      this.unlockBodyScroll();
      this.shadow.innerHTML = '';
      return;
    }

    // 清空并重新渲染
    this.shadow.innerHTML = '';

    // 注入样式
    this.injectStyles(modalStyles);

    // 遮罩层
    const rootClass = [
      'ew-modal',
      'ew-modal--visible',
      fullscreen ? 'ew-modal--full' : '',
      center ? 'ew-modal--center' : ''
    ]
      .filter(Boolean)
      .join(' ');
    const overlay = this.createElement('div', { class: rootClass });

    // 背景遮罩
    const mask = this.createElement('div', {
      class: 'ew-modal__overlay ew-modal__overlay--visible'
    });
    mask.addEventListener('click', this.handleOverlayClick.bind(this));
    overlay.appendChild(mask);

    // 弹窗内容
    const modal = this.createElement('div', {
      class: 'ew-modal__content',
      role: 'dialog',
      'aria-modal': 'true'
    });
    modal.style.cssText = this.getModalStyles();

    // 弹窗头部
    const header = this.createElement('div', { class: 'ew-modal__header' });
    const titleElement = this.createElement('h3', { class: 'ew-modal__title' });
    titleElement.textContent = title || '';
    header.appendChild(titleElement);

    // 关闭按钮
    if (this.modalProps.showClose) {
      const closeButton = this.createElement('button', { class: 'ew-modal__close' });
      closeButton.innerHTML = CloseIcon({ size: '18px' });
      closeButton.addEventListener('click', this.handleClose.bind(this));
      header.appendChild(closeButton);
    }

    modal.appendChild(header);

    // 弹窗主体
    const body = this.createElement('div', { class: 'ew-modal__body' });
    const slot = this.createElement('slot');
    body.appendChild(slot);
    modal.appendChild(body);

    // 弹窗底部
    if (this.modalProps.showCancelButton || this.modalProps.showConfirmButton) {
      const footer = this.createElement('div', {
        class: `ew-modal__footer ${center ? 'ew-modal__footer--center' : ''}`.trim()
      });

      if (this.modalProps.showCancelButton) {
        const cancelButton = this.createElement('button', { class: 'ew-modal__btn' });
        cancelButton.textContent = this.modalProps.cancelButtonText || '取消';
        cancelButton.addEventListener('click', this.handleCancel.bind(this));
        footer.appendChild(cancelButton);
      }

      if (this.modalProps.showConfirmButton) {
        const confirmButton = this.createElement('button', { class: 'ew-modal__btn ew-modal__btn--confirm' });
        confirmButton.textContent = this.modalProps.confirmButtonText || '确定';
        confirmButton.addEventListener('click', this.handleConfirm.bind(this));
        footer.appendChild(confirmButton);
      }

      modal.appendChild(footer);
    }

    overlay.appendChild(modal);

    // 添加遮罩层
    this.shadow.appendChild(overlay);

    // 锁定页面滚动
    if (this.modalProps.lockScroll) {
      this.lockBodyScroll();
    } else {
      this.unlockBodyScroll();
    }

    // 挂载到 body
    if (this.modalProps.appendToBody && this.isConnected && this.parentElement !== document.body) {
      document.body.appendChild(this);
    }
  }

  private normalizeSize(value: string | number): string {
    return typeof value === 'number' || !isNaN(Number(value)) ? `${value}px` : String(value);
  }

  private getModalStyles(): string {
    const { width, top, fullscreen } = this.modalProps;

    if (fullscreen) {
      return 'margin-top: 0;';
    }

    const styles: string[] = ['margin-top: ' + this.normalizeSize(top || '15vh')];
    if (width) {
      styles.push('width: ' + this.normalizeSize(width));
    }
    return styles.join('; ');
  }

  private lockBodyScroll(): void {
    if (!this.modalProps.lockScroll || typeof document === 'undefined') return;
    if (this.previousBodyOverflow !== null) return;

    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  private unlockBodyScroll(): void {
    if (this.previousBodyOverflow === null) return;

    document.body.style.overflow = this.previousBodyOverflow;
    this.previousBodyOverflow = null;
  }

  private handleClose(): void {
    this.modalProps.modelValue = false;
    if (this.getAttribute('model-value') !== 'false') {
      // 属性变更会触发重新渲染
      this.setAttribute('model-value', 'false');
    } else {
      this.render();
    }
    this.dispatchCustomEvent('close');
    this.dispatchCustomEvent('update:model-value', false);
  }

  private handleCancel(): void {
    this.dispatchCustomEvent('cancel');
    this.handleClose();
  }

  private handleConfirm(): void {
    this.dispatchCustomEvent('confirm');
    this.handleClose();
  }

  private handleOverlayClick(event: Event): void {
    if (event.target === event.currentTarget && this.modalProps.closeOnClickModal) {
      this.handleClose();
    }
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (!this.modalProps.modelValue) return;
    if (event.key === 'Escape' && this.modalProps.closeOnPressEscape) {
      this.handleClose();
    }
  }

  public showModal(): void {
    this.modalProps.modelValue = true;
    if (this.getAttribute('model-value') !== 'true') {
      this.setAttribute('model-value', 'true');
    } else {
      this.render();
    }
  }

  public hideModal(): void {
    this.modalProps.modelValue = false;
    if (this.getAttribute('model-value') !== 'false') {
      this.setAttribute('model-value', 'false');
    } else {
      this.render();
    }
  }

  connectedCallback(): void {
    super.connectedCallback();

    if (!this.keydownBound) {
      document.addEventListener('keydown', this.handleKeydownBound);
      this.keydownBound = true;
    }
  }

  disconnectedCallback(): void {
    if (this.keydownBound) {
      document.removeEventListener('keydown', this.handleKeydownBound);
      this.keydownBound = false;
    }
    this.unlockBodyScroll();
  }

  static get observedAttributes(): string[] {
    return [
      'model-value',
      'title',
      'width',
      'fullscreen',
      'top',
      'center',
      'show-close',
      'show-cancel-button',
      'show-confirm-button',
      'cancel-button-text',
      'confirm-button-text',
      'close-on-click-modal',
      'close-on-press-escape',
      'lock-scroll',
      'append-to-body'
    ];
  }

  attributeChangedCallback(_name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue !== newValue) {
      this.initProps();
      this.render();
    }
  }
}

// 注册组件
customElements.define('ew-modal', EwModal);
export const loadingStyles = `
  :host {
    display: block;
    --ew-loading-spinner-size: 24px;
    --ew-loading-color: var(--ew-color-primary, #0ea5e9);
    --ew-loading-text-color: var(--ew-text-color-regular, #475569);
    --ew-loading-mask-color: rgba(255, 255, 255, 0.9);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-loading {
    position: relative;
    box-sizing: border-box;
    min-height: 40px;
  }

  .ew-loading__mask {
    display: none;
    position: absolute;
    inset: 0;
    z-index: 2000;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-sizing: border-box;
    background: var(--ew-loading-mask-color);
    color: var(--ew-loading-color);
  }

  /* 只有加载中才展示遮罩 */
  .ew-loading--loading .ew-loading__mask {
    display: flex;
  }

  .ew-loading--fullscreen .ew-loading__mask {
    position: fixed;
  }

  .ew-loading__spinner {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--ew-loading-spinner-size);
    height: var(--ew-loading-spinner-size);
  }

  .ew-loading__spinner svg {
    display: block;
    width: 100%;
    height: 100%;
    animation: ew-loading-rotate 0.8s linear infinite;
  }

  .ew-loading__text {
    margin: 0;
    color: var(--ew-loading-text-color);
    font-size: var(--ew-font-size-base, 14px);
    line-height: 1.5;
  }

  .ew-loading--no-text .ew-loading__text {
    display: none;
  }

  :host([size='small']) {
    --ew-loading-spinner-size: 18px;
  }

  :host([size='large']) {
    --ew-loading-spinner-size: 32px;
  }

  @keyframes ew-loading-rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ew-loading__spinner svg {
      animation-duration: 2s;
    }
  }

  :host([data-ew-theme='dark']) {
    --ew-loading-mask-color: rgba(2, 6, 23, 0.75);
    --ew-loading-text-color: #cbd5e1;
  }
`;

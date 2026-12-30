export const alertStyles = `
  :host {
    display: block;
    box-sizing: border-box;
    --ew-alert-color: var(--ew-color-info, #909399);
    --ew-alert-bg: rgba(144, 147, 153, 0.08);
    --ew-alert-border: rgba(144, 147, 153, 0.24);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-alert {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    padding: 8px 12px;
    box-sizing: border-box;
    border: 1px solid var(--ew-alert-border);
    border-radius: var(--ew-border-radius, 6px);
    background: var(--ew-alert-bg);
    color: var(--ew-text-color-regular, #475569);
  }

  /* 类型配色 */
  .ew-alert--success {
    --ew-alert-color: var(--ew-color-success, #10b981);
    --ew-alert-bg: rgba(16, 185, 129, 0.08);
    --ew-alert-border: rgba(16, 185, 129, 0.24);
  }

  .ew-alert--info {
    --ew-alert-color: var(--ew-color-info, #909399);
    --ew-alert-bg: rgba(144, 147, 153, 0.08);
    --ew-alert-border: rgba(144, 147, 153, 0.24);
  }

  .ew-alert--warning {
    --ew-alert-color: var(--ew-color-warning, #e6a23c);
    --ew-alert-bg: rgba(230, 162, 60, 0.1);
    --ew-alert-border: rgba(230, 162, 60, 0.28);
  }

  .ew-alert--error {
    --ew-alert-color: var(--ew-color-danger, #ef4444);
    --ew-alert-bg: rgba(239, 68, 68, 0.08);
    --ew-alert-border: rgba(239, 68, 68, 0.24);
  }

  .ew-alert__icon {
    display: none;
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin-top: 1px;
    color: var(--ew-alert-color);
  }

  .ew-alert--with-icon .ew-alert__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ew-alert__icon svg {
    display: block;
  }

  .ew-alert__content {
    flex: 1 1 auto;
    min-width: 0;
  }

  .ew-alert__title {
    display: block;
    font-size: var(--ew-font-size-base, 14px);
    font-weight: var(--ew-font-weight-medium, 500);
    line-height: 20px;
    color: var(--ew-alert-color);
  }

  .ew-alert--with-description .ew-alert__title {
    font-weight: var(--ew-font-weight-bold, 600);
  }

  .ew-alert__description {
    margin: 4px 0 0;
    font-size: var(--ew-font-size-small, 13px);
    line-height: 1.5;
    color: var(--ew-text-color-regular, #475569);
  }

  .ew-alert__close-btn {
    display: none;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 20px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--ew-alert-color);
    font-family: inherit;
    font-size: var(--ew-font-size-small, 13px);
    line-height: 1;
    cursor: pointer;
    opacity: 0.72;
    transition: opacity var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  .ew-alert--closable .ew-alert__close-btn {
    display: inline-flex;
  }

  .ew-alert__close-btn:hover {
    opacity: 1;
  }

  .ew-alert__close-btn:focus-visible {
    outline: 2px solid var(--ew-alert-color);
    outline-offset: 2px;
    border-radius: 3px;
  }

  /* 深色背景主题 */
  .ew-alert--dark {
    background: var(--ew-alert-color);
    border-color: var(--ew-alert-color);
    color: #ffffff;
  }

  .ew-alert--dark .ew-alert__icon,
  .ew-alert--dark .ew-alert__title,
  .ew-alert--dark .ew-alert__description,
  .ew-alert--dark .ew-alert__close-btn {
    color: #ffffff;
  }

  .ew-alert--dark .ew-alert__description {
    color: rgba(255, 255, 255, 0.85);
  }

  /* 内容居中 */
  .ew-alert--center {
    justify-content: center;
    text-align: center;
  }

  /* 暗色主题下的浅色背景需要更高的对比度 */
  :host([data-ew-theme="dark"]) .ew-alert--success:not(.ew-alert--dark) {
    background: rgba(16, 185, 129, 0.16);
    border-color: rgba(16, 185, 129, 0.32);
  }

  :host([data-ew-theme="dark"]) .ew-alert--info:not(.ew-alert--dark) {
    background: rgba(148, 163, 184, 0.14);
    border-color: rgba(148, 163, 184, 0.28);
  }

  :host([data-ew-theme="dark"]) .ew-alert--warning:not(.ew-alert--dark) {
    background: rgba(230, 162, 60, 0.16);
    border-color: rgba(230, 162, 60, 0.32);
  }

  :host([data-ew-theme="dark"]) .ew-alert--error:not(.ew-alert--dark) {
    background: rgba(239, 68, 68, 0.16);
    border-color: rgba(239, 68, 68, 0.32);
  }

  :host([data-ew-theme="dark"]) .ew-alert:not(.ew-alert--dark) .ew-alert__description {
    color: #cbd5e1;
  }
`;

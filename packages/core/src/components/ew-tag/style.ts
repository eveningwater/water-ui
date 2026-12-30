export const tagStyles = `
  :host {
    display: inline-block;
    vertical-align: middle;
    --ew-tag-color: var(--ew-color-primary, #0ea5e9);
    --ew-tag-bg: rgba(14, 165, 233, 0.1);
    --ew-tag-border: rgba(14, 165, 233, 0.24);
    --ew-tag-height: 24px;
    --ew-tag-padding: 0 8px;
    --ew-tag-font-size: var(--ew-font-size-small, 13px);
    --ew-tag-radius: var(--ew-border-radius, 6px);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
    height: var(--ew-tag-height);
    padding: var(--ew-tag-padding);
    box-sizing: border-box;
    border: 1px solid var(--ew-tag-border);
    border-radius: var(--ew-tag-radius);
    background: var(--ew-tag-bg);
    color: var(--ew-tag-color);
    font-size: var(--ew-tag-font-size);
    line-height: 1;
    white-space: nowrap;
    transition:
      background-color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1)),
      color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1)),
      border-color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  /* 尺寸 */
  .ew-tag--small {
    --ew-tag-height: 20px;
    --ew-tag-padding: 0 6px;
    --ew-tag-font-size: var(--ew-font-size-small, 12px);
    --ew-tag-radius: 4px;
  }

  .ew-tag--large {
    --ew-tag-height: 32px;
    --ew-tag-padding: 0 12px;
    --ew-tag-font-size: var(--ew-font-size-base, 14px);
  }

  .ew-tag--round {
    --ew-tag-radius: 999px;
  }

  /* 类型配色 */
  .ew-tag--success {
    --ew-tag-color: var(--ew-color-success, #10b981);
    --ew-tag-bg: rgba(16, 185, 129, 0.1);
    --ew-tag-border: rgba(16, 185, 129, 0.24);
  }

  .ew-tag--info {
    --ew-tag-color: var(--ew-color-info, #909399);
    --ew-tag-bg: rgba(144, 147, 153, 0.1);
    --ew-tag-border: rgba(144, 147, 153, 0.24);
  }

  .ew-tag--warning {
    --ew-tag-color: var(--ew-color-warning, #e6a23c);
    --ew-tag-bg: rgba(230, 162, 60, 0.12);
    --ew-tag-border: rgba(230, 162, 60, 0.28);
  }

  .ew-tag--danger {
    --ew-tag-color: var(--ew-color-danger, #ef4444);
    --ew-tag-bg: rgba(239, 68, 68, 0.1);
    --ew-tag-border: rgba(239, 68, 68, 0.24);
  }

  /* 主题 */
  .ew-tag--plain {
    background: transparent;
    border-color: var(--ew-tag-color);
    color: var(--ew-tag-color);
  }

  .ew-tag--dark {
    background: var(--ew-tag-color);
    border-color: var(--ew-tag-color);
    color: #ffffff;
  }

  .ew-tag__content {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ew-tag__close {
    display: none;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: currentColor;
    line-height: 1;
    cursor: pointer;
    opacity: 0.7;
    transition:
      opacity var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1)),
      background-color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  .ew-tag--closable .ew-tag__close {
    display: inline-flex;
  }

  .ew-tag__close svg {
    display: block;
  }

  .ew-tag__close:hover {
    background: rgba(15, 23, 42, 0.12);
    opacity: 1;
  }

  .ew-tag--dark .ew-tag__close:hover {
    background: rgba(255, 255, 255, 0.24);
  }

  .ew-tag__close:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 1px;
  }

  .ew-tag--disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .ew-tag--disabled .ew-tag__close {
    display: none;
  }

  :host([data-ew-theme="dark"]) .ew-tag--info {
    --ew-tag-color: #cbd5e1;
    --ew-tag-bg: rgba(148, 163, 184, 0.16);
    --ew-tag-border: rgba(148, 163, 184, 0.32);
  }

  :host([data-ew-theme="dark"]) .ew-tag--light {
    --ew-tag-bg: rgba(148, 163, 184, 0.14);
  }

  :host([data-ew-theme="dark"]) .ew-tag--success.ew-tag--light {
    --ew-tag-bg: rgba(16, 185, 129, 0.2);
  }

  :host([data-ew-theme="dark"]) .ew-tag--warning.ew-tag--light {
    --ew-tag-bg: rgba(230, 162, 60, 0.2);
  }

  :host([data-ew-theme="dark"]) .ew-tag--danger.ew-tag--light {
    --ew-tag-bg: rgba(239, 68, 68, 0.2);
  }

  :host([data-ew-theme="dark"]) .ew-tag--primary.ew-tag--light {
    --ew-tag-bg: rgba(14, 165, 233, 0.2);
  }
`;

export const cardStyles = `
  :host {
    display: block;
    box-sizing: border-box;
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-card {
    box-sizing: border-box;
    border: 1px solid var(--ew-card-border, #e2e8f0);
    border-radius: var(--ew-card-radius, 8px);
    background: var(--ew-card-bg, #ffffff);
    color: var(--ew-text-color-regular, #475569);
    overflow: hidden;
    transition:
      box-shadow var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1)),
      border-color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  /* 阴影时机 */
  .ew-card--shadow-always {
    box-shadow: var(--ew-card-shadow, 0 6px 16px rgba(15, 23, 42, 0.08));
  }

  .ew-card--shadow-hover:hover {
    box-shadow: var(--ew-card-shadow, 0 6px 16px rgba(15, 23, 42, 0.08));
  }

  .ew-card__header {
    display: none;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 20px;
    border-bottom: 1px solid var(--ew-card-border, #e2e8f0);
    font-size: var(--ew-font-size-base, 14px);
    font-weight: var(--ew-font-weight-bold, 600);
    color: var(--ew-text-color-primary, #0f172a);
  }

  .ew-card--with-header .ew-card__header {
    display: flex;
  }

  .ew-card__body {
    padding: var(--ew-card-padding, 20px);
    box-sizing: border-box;
  }

  .ew-card__footer {
    display: none;
    align-items: center;
    gap: 8px;
    padding: 14px 20px;
    border-top: 1px solid var(--ew-card-border, #e2e8f0);
  }

  .ew-card--with-footer .ew-card__footer {
    display: flex;
  }

  :host([data-ew-theme="dark"]) .ew-card {
    --ew-card-bg: #1e293b;
    --ew-card-border: #334155;
    --ew-card-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
    color: #cbd5e1;
  }

  :host([data-ew-theme="dark"]) .ew-card__header {
    color: #e2e8f0;
  }
`;

export const formStyles = `
  :host {
    display: block;
    box-sizing: border-box;
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
    color: var(--ew-text-color, #334155);
  }

  .ew-form {
    display: block;
    width: 100%;
    box-sizing: border-box;
  }

  .ew-form--inline {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
  }

  :host([data-ew-theme="dark"]) .ew-form {
    color: #e2e8f0;
  }
`;

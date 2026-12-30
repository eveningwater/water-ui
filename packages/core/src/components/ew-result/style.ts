export const resultStyles = `
  :host {
    display: block;
    --ew-result-icon-size: 64px;
    --ew-result-icon-color: var(--ew-color-info, #0ea5e9);
    --ew-result-title-color: var(--ew-text-color-primary, #0f172a);
    --ew-result-sub-title-color: var(--ew-text-color-secondary, #64748b);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-result {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 32px 16px;
    text-align: center;
  }

  .ew-result__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--ew-result-icon-size);
    height: var(--ew-result-icon-size);
    color: var(--ew-result-icon-color);
  }

  .ew-result__icon-inner {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  .ew-result__icon-inner svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* 自定义图标插槽存在时隐藏内置图标 */
  .ew-result--with-icon-slot .ew-result__icon-inner {
    display: none;
  }

  .ew-result__title {
    margin: 16px 0 0;
    color: var(--ew-result-title-color);
    font-size: 20px;
    font-weight: 600;
    line-height: 1.4;
    word-break: break-word;
  }

  .ew-result__sub-title {
    margin: 8px 0 0;
    max-width: 560px;
    color: var(--ew-result-sub-title-color);
    font-size: var(--ew-font-size-base, 14px);
    line-height: 1.6;
    word-break: break-word;
  }

  .ew-result--no-title .ew-result__title,
  .ew-result--no-sub-title .ew-result__sub-title {
    display: none;
  }

  .ew-result__extra {
    display: none;
    margin-top: 20px;
  }

  /* 操作区在 extra 插槽有内容时才展示 */
  .ew-result--with-extra .ew-result__extra {
    display: block;
  }

  .ew-result--success {
    --ew-result-icon-color: var(--ew-color-success, #10b981);
  }

  .ew-result--warning {
    --ew-result-icon-color: var(--ew-color-warning, #e6a23c);
  }

  .ew-result--error {
    --ew-result-icon-color: var(--ew-color-danger, #ef4444);
  }
`;

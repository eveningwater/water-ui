export const formItemStyles = `
  :host {
    display: block;
    box-sizing: border-box;
    margin-bottom: var(--ew-form-item-margin-bottom, 18px);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
    color: var(--ew-text-color, #334155);
  }

  :host([hidden]) {
    display: none;
  }

  :host(.ew-form-item--inline) {
    display: inline-block;
    vertical-align: top;
    margin-right: 18px;
  }

  .ew-form-item {
    display: flex;
    align-items: flex-start;
    width: 100%;
    box-sizing: border-box;
  }

  .ew-form-item--top {
    display: block;
  }

  .ew-form-item__label {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    flex-shrink: 0;
    gap: 2px;
    padding-right: var(--ew-form-label-padding, 12px);
    box-sizing: border-box;
    max-width: 100%;
    line-height: var(--ew-form-control-height, 36px);
    color: var(--ew-text-color-regular, #475569);
    text-align: right;
    transition: color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  .ew-form-item--left .ew-form-item__label {
    justify-content: flex-start;
    text-align: left;
  }

  .ew-form-item--top .ew-form-item__label {
    display: flex;
    justify-content: flex-start;
    padding: 0 0 8px;
    line-height: 1.5;
    text-align: left;
  }

  .ew-form-item__label--hidden {
    display: none;
  }

  .ew-form-item__required {
    display: none;
    margin-right: 2px;
    font-family: inherit;
    color: var(--ew-color-danger, #ef4444);
  }

  :host(.ew-form-item--required) .ew-form-item__required {
    display: inline;
  }

  .ew-form-item__label-text {
    display: inline-block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ew-form-item__content {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    box-sizing: border-box;
  }

  /* 控件与标签共用同一行高，矮控件也能垂直居中对齐 */
  .ew-form-item__control {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    min-height: var(--ew-form-control-height, 36px);
    box-sizing: border-box;
  }

  .ew-form-item__error {
    margin-top: 4px;
    font-size: var(--ew-font-size-small, 12px);
    line-height: 1.4;
    color: var(--ew-color-danger, #ef4444);
    transition: color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  .ew-form-item__error:empty {
    display: none;
  }

  /* 暗色主题 */
  :host([data-ew-theme="dark"]) .ew-form-item__label {
    color: #cbd5e1;
  }

  :host([data-ew-theme="dark"]) .ew-form-item__error {
    color: #f87171;
  }

  /* 错误态标签颜色放在主题规则之后，保证暗色主题下同样生效 */
  :host(.ew-form-item--error) .ew-form-item__label {
    color: var(--ew-color-danger, #ef4444);
  }
`;

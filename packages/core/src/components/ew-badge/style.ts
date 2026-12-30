export const badgeStyles = `
  :host {
    display: inline-flex;
    vertical-align: middle;
    --ew-badge-color: var(--ew-color-danger, #ef4444);
    --ew-badge-border-color: var(--ew-bg-color, #ffffff);
    --ew-badge-height: 18px;
    --ew-badge-font-size: var(--ew-font-size-extra-small, 12px);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: 1;
  }

  /* hidden 只隐藏徽标本身，不能让宿主把包裹的元素一起隐藏 */
  :host([hidden]) {
    display: inline-flex;
  }

  .ew-badge {
    position: relative;
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
  }

  .ew-badge__content {
    position: absolute;
    top: 0;
    right: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: var(--ew-badge-height);
    height: var(--ew-badge-height);
    padding: 0 6px;
    border: 1px solid var(--ew-badge-border-color);
    border-radius: calc(var(--ew-badge-height) / 2);
    background-color: var(--ew-badge-color);
    color: #ffffff;
    font-size: var(--ew-badge-font-size);
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    transform: translate(50%, -50%) translateY(-1px);
    transition: background-color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  /* 小圆点只保留一个点，不带文字 */
  .ew-badge--dot .ew-badge__content {
    width: 8px;
    min-width: 8px;
    height: 8px;
    padding: 0;
    border-radius: 50%;
  }

  /* 没有包裹元素时独立展示，不偏移到右上角 */
  .ew-badge--standalone .ew-badge__content {
    position: static;
    transform: none;
  }

  .ew-badge__content--hidden {
    display: none;
  }

  /* 类型配色 */
  .ew-badge__content--primary {
    --ew-badge-color: var(--ew-color-primary, #0ea5e9);
  }

  .ew-badge__content--success {
    --ew-badge-color: var(--ew-color-success, #10b981);
  }

  .ew-badge__content--warning {
    --ew-badge-color: var(--ew-color-warning, #e6a23c);
  }

  .ew-badge__content--danger {
    --ew-badge-color: var(--ew-color-danger, #ef4444);
  }

  .ew-badge__content--info {
    --ew-badge-color: var(--ew-color-info, #909399);
  }

  /* 暗色主题下描边跟随深色背景，避免出现白色描边 */
  :host([data-ew-theme="dark"]) {
    --ew-badge-border-color: var(--ew-bg-color, #0f172a);
  }
`;

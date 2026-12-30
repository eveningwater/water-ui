export const progressStyles = `
  :host {
    display: block;
    box-sizing: border-box;
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
    /* 进度条颜色、轨道颜色与环形尺寸都可以通过自定义属性覆盖 */
    --ew-progress-color: var(--ew-color-primary, #0ea5e9);
    --ew-progress-track-color: var(--ew-fill-color, #e2e8f0);
    --ew-progress-circle-size: 100px;
    --ew-progress-text-color: var(--ew-text-color-secondary, #64748b);
  }

  :host([hidden]) {
    display: none;
  }

  /* 条形进度条 */
  .ew-progress {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
  }

  .ew-progress__bar-wrap {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    height: var(--ew-progress-height, 6px);
    border-radius: 100px;
    background-color: var(--ew-progress-track-color);
    overflow: hidden;
  }

  .ew-progress__bar {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    box-sizing: border-box;
    height: 100%;
    width: 0;
    border-radius: inherit;
    background-color: var(--ew-progress-color);
    transition:
      width var(--ew-transition-slow, 300ms) cubic-bezier(0.4, 0, 0.2, 1),
      background-color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  /* 条纹效果：用重复渐变绘制斜纹，striped-flow 时滚动背景 */
  .ew-progress--striped .ew-progress__bar {
    background-image: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.25) 25%,
      transparent 25%,
      transparent 50%,
      rgba(255, 255, 255, 0.25) 50%,
      rgba(255, 255, 255, 0.25) 75%,
      transparent 75%,
      transparent
    );
    background-size: 16px 16px;
  }

  .ew-progress--striped-flow .ew-progress__bar {
    animation: ew-progress-striped-flow 1s linear infinite;
  }

  @keyframes ew-progress-striped-flow {
    from {
      background-position: 0 0;
    }
    to {
      background-position: 16px 0;
    }
  }

  /* 条形内部的百分比文字 */
  .ew-progress__inner-text {
    padding: 0 6px;
    font-size: var(--ew-font-size-extra-small, 12px);
    line-height: 1;
    color: #ffffff;
    white-space: nowrap;
  }

  /* 条形右侧的百分比文字与状态图标 */
  .ew-progress__text {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: flex-end;
    min-width: 40px;
    font-size: var(--ew-font-size-small, 13px);
    color: var(--ew-progress-text-color);
    white-space: nowrap;
  }

  .ew-progress__text svg {
    width: 16px;
    height: 16px;
  }

  .ew-progress__text--success {
    color: var(--ew-color-success, #10b981);
  }

  .ew-progress__text--warning {
    color: var(--ew-color-warning, #f59e0b);
  }

  .ew-progress__text--danger {
    color: var(--ew-color-danger, #ef4444);
  }

  /* 状态色覆盖进度条本身的颜色 */
  .ew-progress--success {
    --ew-progress-color: var(--ew-color-success, #10b981);
  }

  .ew-progress--warning {
    --ew-progress-color: var(--ew-color-warning, #f59e0b);
  }

  .ew-progress--danger {
    --ew-progress-color: var(--ew-color-danger, #ef4444);
  }

  /* 环形进度条 */
  .ew-progress--circle {
    display: inline-flex;
    width: auto;
  }

  .ew-progress__circle-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--ew-progress-circle-size);
    height: var(--ew-progress-circle-size);
  }

  .ew-progress__circle {
    display: block;
    width: 100%;
    height: 100%;
  }

  .ew-progress__circle-track {
    stroke: var(--ew-progress-track-color);
  }

  .ew-progress__circle-bar {
    stroke: var(--ew-progress-color);
    transition:
      stroke-dashoffset var(--ew-transition-slow, 300ms) cubic-bezier(0.4, 0, 0.2, 1),
      stroke var(--ew-transition, 200ms) ;
  }

  .ew-progress__circle-text {
    position: absolute;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: var(--ew-font-size-base, 14px);
    color: var(--ew-progress-text-color);
  }

  .ew-progress__circle-text--success {
    color: var(--ew-color-success, #10b981);
  }

  .ew-progress__circle-text--warning {
    color: var(--ew-color-warning, #f59e0b);
  }

  .ew-progress__circle-text--danger {
    color: var(--ew-color-danger, #ef4444);
  }

  .ew-progress__circle-text svg {
    width: 28px;
    height: 28px;
  }

  /* 暗色主题下轨道颜色更深，文字更亮 */
  :host([data-ew-theme="dark"]) {
    --ew-progress-track-color: var(--ew-fill-color, #334155);
    --ew-progress-text-color: #94a3b8;
  }
`;

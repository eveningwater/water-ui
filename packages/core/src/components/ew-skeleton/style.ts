export const skeletonStyles = `
  :host {
    display: block;
    --ew-skeleton-color: var(--ew-fill-color, #e2e8f0);
    --ew-skeleton-highlight: rgba(255, 255, 255, 0.6);
    --ew-skeleton-radius: var(--ew-border-radius, 6px);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-skeleton {
    display: flex;
    align-items: flex-start;
    width: 100%;
  }

  .ew-skeleton__placeholder {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    width: 100%;
  }

  .ew-skeleton__avatar {
    flex: 0 0 auto;
    width: var(--ew-skeleton-avatar-size, 40px);
    height: var(--ew-skeleton-avatar-size, 40px);
    border-radius: 50%;
    background-color: var(--ew-skeleton-color);
  }

  .ew-skeleton__body {
    flex: 1 1 auto;
    min-width: 0;
  }

  .ew-skeleton__title,
  .ew-skeleton__row {
    width: 100%;
    height: 16px;
    margin-bottom: 12px;
    border-radius: var(--ew-skeleton-radius);
    background-color: var(--ew-skeleton-color);
  }

  .ew-skeleton__title {
    width: 35%;
    height: 20px;
  }

  .ew-skeleton__row:last-child {
    margin-bottom: 0;
  }

  /* 加载完成后隐藏占位、展示真实内容 */
  .ew-skeleton__content {
    display: none;
    width: 100%;
  }

  .ew-skeleton--loaded .ew-skeleton__placeholder {
    display: none;
  }

  .ew-skeleton--loaded .ew-skeleton__content {
    display: block;
  }

  /* 动画：用横向渐变扫过占位块 */
  .ew-skeleton--animated .ew-skeleton__avatar,
  .ew-skeleton--animated .ew-skeleton__title,
  .ew-skeleton--animated .ew-skeleton__row {
    background-image: linear-gradient(
      90deg,
      var(--ew-skeleton-color) 25%,
      var(--ew-skeleton-highlight) 37%,
      var(--ew-skeleton-color) 63%
    );
    background-size: 400% 100%;
    animation: ew-skeleton-loading 1.4s ease infinite;
  }

  @keyframes ew-skeleton-loading {
    from {
      background-position: 100% 50%;
    }
    to {
      background-position: 0 50%;
    }
  }

  :host([data-ew-theme="dark"]) {
    --ew-skeleton-color: var(--ew-fill-color, #334155);
    --ew-skeleton-highlight: rgba(148, 163, 184, 0.24);
  }
`;

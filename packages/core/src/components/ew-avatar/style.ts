export const avatarStyles = `
  :host {
    display: inline-block;
    vertical-align: middle;
    --ew-avatar-size: 32px;
    --ew-avatar-bg: var(--ew-fill-color, #e2e8f0);
    --ew-avatar-color: var(--ew-text-color-secondary, #64748b);
    --ew-avatar-radius: 50%;
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    line-height: 1;
  }

  :host([hidden]) {
    display: none;
  }

  .ew-avatar {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    flex-shrink: 0;
    width: var(--ew-avatar-size);
    height: var(--ew-avatar-size);
    border-radius: var(--ew-avatar-radius);
    background-color: var(--ew-avatar-bg);
    color: var(--ew-avatar-color);
    font-size: calc(var(--ew-avatar-size) * 0.4);
    overflow: hidden;
    vertical-align: middle;
  }

  /* 方形头像使用主题圆角，圆形为默认 */
  .ew-avatar--square {
    --ew-avatar-radius: var(--ew-border-radius, 6px);
  }

  .ew-avatar__image {
    display: none;
    width: 100%;
    height: 100%;
  }

  /* 有可用图片时展示图片，占位内容隐藏 */
  .ew-avatar--with-image .ew-avatar__image {
    display: block;
  }

  .ew-avatar--with-image .ew-avatar__fallback {
    display: none;
  }

  .ew-avatar__fallback {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ew-avatar__fallback svg {
    display: block;
    width: 60%;
    height: 60%;
  }

  :host([data-ew-theme="dark"]) {
    --ew-avatar-bg: var(--ew-fill-color, #334155);
    --ew-avatar-color: #cbd5e1;
  }
`;

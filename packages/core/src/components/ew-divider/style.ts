export const dividerStyles = `
  :host {
    display: block;
    box-sizing: border-box;
    /* 在 flex 容器（例如 align-items: flex-start 的纵向布局）里也占满整行，避免宽度塌缩为 0 */
    width: 100%;
    align-self: stretch;
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    line-height: var(--ew-line-height-normal, 1.5);
    /* 分割线使用比常规边框更深的颜色，保证在浅色底上清晰可见 */
    --ew-divider-color: var(--ew-divider-border-color, #cbd5e1);
    --ew-divider-style: solid;
    /* 线条粗细，虚线/点线在 1px 下不易分辨，可以调大 */
    --ew-divider-width: 1px;
  }

  :host([hidden]) {
    display: none;
  }

  .ew-divider {
    box-sizing: border-box;
  }

  /* 水平分割线 */
  .ew-divider--horizontal {
    display: flex;
    align-items: center;
    width: 100%;
    margin: var(--ew-divider-margin, 16px 0);
    border-top: var(--ew-divider-width, 1px) var(--ew-divider-style) var(--ew-divider-color);
  }

  .ew-divider--horizontal.ew-divider--with-text {
    border-top: none;
    gap: var(--ew-divider-gap, 12px);
  }

  .ew-divider__line {
    display: none;
    flex: 1 1 auto;
    min-width: 0;
    border-top: var(--ew-divider-width, 1px) var(--ew-divider-style) var(--ew-divider-color);
  }

  .ew-divider--with-text .ew-divider__line {
    display: block;
  }

  /* 文字位置：左对齐时左侧短线，右对齐时右侧短线 */
  .ew-divider--left .ew-divider__line--start {
    flex: 0 0 var(--ew-divider-short, 24px);
  }

  .ew-divider--right .ew-divider__line--end {
    flex: 0 0 var(--ew-divider-short, 24px);
  }

  .ew-divider__text {
    display: none;
    flex: 0 0 auto;
    font-size: var(--ew-font-size-small, 13px);
    color: var(--ew-text-color-secondary, #64748b);
    white-space: nowrap;
  }

  .ew-divider--with-text .ew-divider__text {
    display: block;
  }

  /* 垂直分割线 */
  .ew-divider--vertical {
    display: inline-block;
    height: 1em;
    margin: 0 var(--ew-divider-vertical-margin, 8px);
    vertical-align: middle;
    border-left: var(--ew-divider-width, 1px) var(--ew-divider-style) var(--ew-divider-color);
  }

  .ew-divider--vertical .ew-divider__line,
  .ew-divider--vertical .ew-divider__text {
    display: none;
  }

  :host([data-ew-theme="dark"]) {
    --ew-divider-color: var(--ew-divider-border-color, #64748b);
  }

  :host([data-ew-theme="dark"]) .ew-divider__text {
    color: #94a3b8;
  }

  /* 垂直分割线在暗色背景下使用宿主的 inline 布局 */
  :host(.ew-divider-vertical-host) {
    display: inline-block;
    width: auto;
    align-self: auto;
    vertical-align: middle;
  }
`;

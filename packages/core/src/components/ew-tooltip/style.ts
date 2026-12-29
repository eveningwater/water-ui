export const tooltipStyles = `
  :host {
    display: inline-flex;
    max-width: 100%;
    vertical-align: middle;
    box-sizing: border-box;
  }

  .ew-tooltip__popper {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2100;
    box-sizing: border-box;
    max-width: 320px;
    padding: 6px 10px;
    border-radius: 4px;
    font-size: 12px;
    line-height: 1.5;
    word-break: break-word;
    visibility: hidden;
    opacity: 0;
    transition: opacity 0.15s ease, visibility 0.15s ease;
    pointer-events: none;
  }

  .ew-tooltip__popper.is-visible {
    visibility: visible;
    opacity: 1;
  }

  /* 暗色效果 */
  .ew-tooltip__popper.is-dark {
    color: var(--ew-tooltip-color, #ffffff);
    background-color: var(--ew-tooltip-bg-color, #303133);
  }

  /* 浅色效果 */
  .ew-tooltip__popper.is-light {
    color: var(--ew-tooltip-light-color, #606266);
    background-color: var(--ew-tooltip-light-bg-color, #ffffff);
    border: 1px solid var(--ew-border-color, #e4e7ed);
    box-shadow: var(--ew-box-shadow-light, 0 2px 12px rgba(0, 0, 0, 0.12));
  }

  .ew-tooltip__content {
    display: block;
  }

  /* 箭头 */
  .ew-tooltip__arrow {
    position: absolute;
    width: 6px;
    height: 6px;
    background-color: inherit;
    transform: rotate(45deg);
  }

  .ew-tooltip__popper[data-placement^="top"] .ew-tooltip__arrow {
    bottom: -2px;
    transform: translateX(-50%) rotate(45deg);
  }

  .ew-tooltip__popper[data-placement^="bottom"] .ew-tooltip__arrow {
    top: -2px;
    transform: translateX(-50%) rotate(45deg);
  }

  .ew-tooltip__popper[data-placement^="left"] .ew-tooltip__arrow {
    right: -2px;
    transform: translateY(-50%) rotate(45deg);
  }

  .ew-tooltip__popper[data-placement^="right"] .ew-tooltip__arrow {
    left: -2px;
    transform: translateY(-50%) rotate(45deg);
  }

  /* 暗色主题下的浅色效果 */
  :host([data-ew-theme="dark"]) .ew-tooltip__popper.is-light {
    background-color: var(--ew-tooltip-light-bg-color-dark, #262727);
    border-color: var(--ew-border-color-dark, #414243);
    color: var(--ew-tooltip-light-color-dark, #e5eaf3);
  }
`;

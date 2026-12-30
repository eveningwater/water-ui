export const switchStyles = `
  :host {
    display: inline-block;
    box-sizing: border-box;
    --ew-switch-width: 40px;
    --ew-switch-height: 20px;
    --ew-switch-knob: 16px;
    --ew-switch-radius: calc(var(--ew-switch-height) / 2);
    --ew-switch-gap: 8px;
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
    color: var(--ew-text-color-regular, #475569);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-switch--small {
    --ew-switch-width: 32px;
    --ew-switch-height: 18px;
    --ew-switch-knob: 14px;
    --ew-switch-gap: 6px;
    font-size: var(--ew-font-size-small, 12px);
  }

  .ew-switch--large {
    --ew-switch-width: 48px;
    --ew-switch-height: 24px;
    --ew-switch-knob: 20px;
    --ew-switch-gap: 10px;
  }

  .ew-switch {
    display: inline-flex;
    align-items: center;
    gap: var(--ew-switch-gap);
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    font-family: inherit;
    font-size: inherit;
    color: inherit;
    line-height: inherit;
    cursor: pointer;
    vertical-align: middle;
  }

  .ew-switch:focus-visible {
    outline: 2px solid var(--ew-color-primary, #0ea5e9);
    outline-offset: 2px;
    border-radius: var(--ew-border-radius, 6px);
  }

  .ew-switch--disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .ew-switch--loading {
    cursor: progress;
  }

  .ew-switch__core {
    position: relative;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    width: var(--ew-switch-width);
    height: var(--ew-switch-height);
    border-radius: var(--ew-switch-radius);
    background: var(--ew-switch-inactive-color, #cbd5e1);
    transition: background-color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  .ew-switch--checked .ew-switch__core {
    background: var(--ew-switch-active-color, var(--ew-color-primary, #0ea5e9));
  }

  .ew-switch__action {
    position: absolute;
    top: 2px;
    left: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--ew-switch-knob);
    height: var(--ew-switch-knob);
    border-radius: 50%;
    background: var(--ew-switch-knob-color, #ffffff);
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.24);
    transition: transform var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  .ew-switch--checked .ew-switch__action {
    transform: translateX(calc(var(--ew-switch-width) - var(--ew-switch-knob) - 4px));
  }

  .ew-switch__action svg {
    display: block;
  }

  .ew-switch__label {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    font-size: inherit;
    color: var(--ew-text-color-regular, #475569);
    transition: color var(--ew-transition, 200ms cubic-bezier(0.4, 0, 0.2, 1));
  }

  .ew-switch__label--hidden {
    display: none;
  }

  /* 行内文字：打开时显示在左侧，关闭时显示在右侧，避让滑块 */
  .ew-switch__label--inner {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    max-width: calc(var(--ew-switch-width) - var(--ew-switch-knob) - 8px);
    overflow: hidden;
    font-size: var(--ew-font-size-small, 12px);
    line-height: 1;
    white-space: nowrap;
    color: var(--ew-switch-inner-color, #ffffff);
  }

  .ew-switch__label--inner-checked {
    left: 6px;
  }

  .ew-switch__label--inner-unchecked {
    right: 6px;
  }

  :host([data-ew-theme="dark"]) .ew-switch__label {
    color: #cbd5e1;
  }

  :host([data-ew-theme="dark"]) .ew-switch__core {
    background: var(--ew-switch-inactive-color, #475569);
  }

  :host([data-ew-theme="dark"]) .ew-switch--checked .ew-switch__core {
    background: var(--ew-switch-active-color, var(--ew-color-primary, #0ea5e9));
  }
`;

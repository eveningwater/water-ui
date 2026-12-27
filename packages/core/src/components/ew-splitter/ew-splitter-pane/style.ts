export const splitterPaneStyles = `
  :host {
    position: relative;
    display: block;
    box-sizing: border-box;
    min-width: 0;
    min-height: 0;
  }

  .ew-splitter-panel {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    overflow: auto;
    scrollbar-width: thin;
  }

  /* 分割条容器：水平布局贴在面板右边缘，垂直布局贴在面板下边缘 */
  .ew-splitter-bar {
    flex: none;
    position: absolute;
    user-select: none;
    z-index: 10;
  }

  .ew-splitter-bar--horizontal {
    top: 0;
    bottom: 0;
    right: 0;
    width: 0;
  }

  .ew-splitter-bar--vertical {
    left: 0;
    right: 0;
    bottom: 0;
    height: 0;
  }

  .ew-splitter-bar__dragger {
    z-index: 1;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: transparent;
    touch-action: none;
  }

  .ew-splitter-bar__dragger::before,
  .ew-splitter-bar__dragger::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: var(--ew-border-color-dark, #cbd5e1);
  }

  .ew-splitter-bar__dragger::after {
    opacity: 0.4;
  }

  .ew-splitter-bar__dragger:not(.is-lazy)::after {
    display: none;
  }

  .ew-splitter-bar__dragger:hover:not(.is-disabled)::before {
    background-color: var(--ew-color-primary-light, #38bdf8);
  }

  .ew-splitter-bar__dragger-horizontal::before,
  .ew-splitter-bar__dragger-horizontal::after {
    height: 100%;
    width: 2px;
  }

  .ew-splitter-bar__dragger-vertical::before,
  .ew-splitter-bar__dragger-vertical::after {
    height: 2px;
    width: 100%;
  }

  .ew-splitter-bar__dragger-active::before,
  .ew-splitter-bar__dragger-active::after {
    background-color: var(--ew-color-primary, #0ea5e9);
  }

  .ew-splitter-bar__dragger-active.ew-splitter-bar__dragger-horizontal::after {
    transform: translate(calc(-50% + var(--ew-splitter-bar-offset, 0px)), -50%);
  }

  .ew-splitter-bar__dragger-active.ew-splitter-bar__dragger-vertical::after {
    transform: translate(-50%, calc(-50% + var(--ew-splitter-bar-offset, 0px)));
  }

  /* 折叠按钮 */
  .ew-splitter-bar:hover .ew-splitter-bar__collapse-icon {
    opacity: 1;
  }

  .ew-splitter-bar__collapse-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    background: var(--ew-border-color, #e2e8f0);
    border-radius: var(--ew-border-radius-small, 4px);
    color: var(--ew-text-color-regular, #475569);
    cursor: pointer;
    opacity: 0;
    z-index: 9;
    transition: opacity var(--ew-transition-fast, 150ms), background-color var(--ew-transition-fast, 150ms);
  }

  .ew-splitter-bar__collapse-icon:hover {
    opacity: 1;
    background-color: var(--ew-color-primary-light, #38bdf8);
    color: var(--ew-color-white, #ffffff);
  }

  .ew-splitter-bar__collapse-icon slot {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ew-splitter-bar__horizontal-collapse-icon-start {
    left: -12px;
    top: 50%;
    height: 24px;
    width: 16px;
    transform: translate(-50%, -50%);
  }

  .ew-splitter-bar__horizontal-collapse-icon-end {
    left: 12px;
    top: 50%;
    height: 24px;
    width: 16px;
    transform: translate(-50%, -50%);
  }

  .ew-splitter-bar__vertical-collapse-icon-start {
    top: -12px;
    right: 50%;
    height: 16px;
    width: 24px;
    transform: translate(50%, -50%);
  }

  .ew-splitter-bar__vertical-collapse-icon-end {
    top: 12px;
    right: 50%;
    height: 16px;
    width: 24px;
    transform: translate(50%, -50%);
  }
`;

export const splitterStyles = `
  :host {
    display: block;
    width: 100%;
    height: 100%;
  }

  .ew-splitter {
    position: relative;
    display: flex;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .ew-splitter--horizontal {
    flex-direction: row;
  }

  .ew-splitter--vertical {
    flex-direction: column;
  }

  .ew-splitter__mask {
    position: absolute;
    z-index: 999;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
  }

  .ew-splitter__mask--horizontal {
    cursor: ew-resize;
  }

  .ew-splitter__mask--vertical {
    cursor: ns-resize;
  }

  ::slotted(ew-splitter-pane) {
    flex: 0 0 auto;
    min-width: 0;
    min-height: 0;
  }
`;

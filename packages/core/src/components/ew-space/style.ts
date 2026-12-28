export const spaceStyles = `
  /* Space 基础样式 */
  :host {
    display: inline-flex;
    box-sizing: border-box;
  }

  .ew-space {
    display: inline-flex;
    box-sizing: border-box;
  }

  /* 方向样式 */
  .ew-space--horizontal {
    flex-direction: row;
  }

  .ew-space--vertical {
    flex-direction: column;
  }

  /* 对齐样式 */
  .ew-space--start {
    align-items: flex-start;
  }

  .ew-space--end {
    align-items: flex-end;
  }

  .ew-space--center {
    align-items: center;
  }

  .ew-space--baseline {
    align-items: baseline;
  }

  .ew-space--stretch {
    align-items: stretch;
  }

  /* 换行样式 */
  .ew-space--wrap {
    flex-wrap: wrap;
  }

  /* 填充样式 */
  .ew-space--fill {
    width: 100%;
  }

  :host([fill]) {
    display: flex;
    width: 100%;
  }

  /* 填充比例：子元素按比例分配剩余空间 */
  .ew-space--fill slot::slotted(*) {
    flex-grow: var(--ew-space-fill-ratio, 1);
    flex-shrink: 1;
    flex-basis: 0%;
    min-width: 0;
  }

  /* 间距样式 */
  .ew-space--small {
    gap: 8px;
  }

  .ew-space--default {
    gap: 12px;
  }

  .ew-space--large {
    gap: 16px;
  }

  /* 自定义间距，支持水平 / 垂直分别设置 */
  .ew-space--custom {
    column-gap: var(--ew-space-gap-x, var(--ew-space-gap, 12px));
    row-gap: var(--ew-space-gap-y, var(--ew-space-gap, 12px));
  }

  /* 自定义间隔元素（间隔元素插入在宿主元素的子节点之间） */
  .ew-space slot::slotted(.ew-space__spacer) {
    display: inline-flex;
    align-items: center;
    color: var(--ew-text-color-secondary, #909399);
    user-select: none;
  }

  /* 响应式间距 */
  @media (max-width: 767px) {
    .ew-space--small {
      gap: 6px;
    }
    
    .ew-space--default {
      gap: 8px;
    }
    
    .ew-space--large {
      gap: 12px;
    }
  }

  /* 暗色主题 */
  :host([data-ew-theme="dark"]) .ew-space {
    color: var(--ew-color-text-primary-dark, #e5e7eb);
  }
`; 
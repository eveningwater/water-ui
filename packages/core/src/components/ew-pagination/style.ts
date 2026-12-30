export const paginationStyles = `
  :host {
    display: block;
    --ew-pagination-item-size: 32px;
    --ew-pagination-gap: 8px;
    --ew-pagination-radius: var(--ew-border-radius-small, 4px);
    --ew-pagination-bg-color: var(--ew-bg-color, #ffffff);
    --ew-pagination-fill-color: var(--ew-fill-color-light, #f5f7fa);
    --ew-pagination-border-color: var(--ew-border-color, #e2e8f0);
    --ew-pagination-text-color: var(--ew-text-color-regular, #475569);
    --ew-pagination-muted-color: var(--ew-text-color-secondary, #64748b);
    --ew-pagination-active-color: var(--ew-color-primary, #0ea5e9);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-pagination {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ew-pagination-gap);
    box-sizing: border-box;
    color: var(--ew-pagination-text-color);
  }

  .ew-pagination__total {
    color: var(--ew-pagination-muted-color);
    font-variant-numeric: tabular-nums;
  }

  .ew-pagination__sizes {
    box-sizing: border-box;
    height: var(--ew-pagination-item-size);
    padding: 0 8px;
    color: var(--ew-pagination-text-color);
    font-family: inherit;
    font-size: inherit;
    background: var(--ew-pagination-bg-color);
    border: 1px solid var(--ew-pagination-border-color);
    border-radius: var(--ew-pagination-radius);
    outline: none;
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  .ew-pagination__sizes:hover:not(:disabled) {
    border-color: var(--ew-pagination-active-color);
  }

  .ew-pagination__sizes:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .ew-pagination__sizes option {
    color: var(--ew-pagination-text-color);
    background: var(--ew-pagination-bg-color);
  }

  .ew-pagination__btn,
  .ew-pagination__item {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: var(--ew-pagination-item-size);
    height: var(--ew-pagination-item-size);
    padding: 0 6px;
    color: var(--ew-pagination-text-color);
    font-family: inherit;
    font-size: inherit;
    font-variant-numeric: tabular-nums;
    background: var(--ew-pagination-bg-color);
    border: 1px solid var(--ew-pagination-border-color);
    border-radius: var(--ew-pagination-radius);
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
  }

  .ew-pagination__btn:hover:not(:disabled),
  .ew-pagination__item:hover:not(:disabled) {
    color: var(--ew-pagination-active-color);
    border-color: var(--ew-pagination-active-color);
  }

  .ew-pagination__btn:disabled,
  .ew-pagination__item:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .ew-pagination__btn svg {
    display: block;
    width: 14px;
    height: 14px;
  }

  .ew-pagination__pager {
    display: flex;
    align-items: center;
    gap: var(--ew-pagination-gap);
  }

  .ew-pagination__item--active {
    color: var(--ew-pagination-active-color);
    border-color: var(--ew-pagination-active-color);
    font-weight: 600;
  }

  .ew-pagination__ellipsis {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: var(--ew-pagination-item-size);
    height: var(--ew-pagination-item-size);
    color: var(--ew-pagination-muted-color);
    user-select: none;
  }

  /* background 模式下所有页码带底色，激活项用主色填充 */
  .ew-pagination--background .ew-pagination__btn,
  .ew-pagination--background .ew-pagination__item {
    background: var(--ew-pagination-fill-color);
    border-color: transparent;
  }

  .ew-pagination--background .ew-pagination__btn:hover:not(:disabled),
  .ew-pagination--background .ew-pagination__item:hover:not(:disabled) {
    color: var(--ew-pagination-active-color);
  }

  .ew-pagination--background .ew-pagination__item--active {
    color: #ffffff;
    background: var(--ew-pagination-active-color);
  }

  .ew-pagination__jumper {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--ew-pagination-muted-color);
  }

  .ew-pagination__jumper-input {
    box-sizing: border-box;
    width: 52px;
    height: var(--ew-pagination-item-size);
    padding: 0 6px;
    color: var(--ew-pagination-text-color);
    font-family: inherit;
    font-size: inherit;
    text-align: center;
    background: var(--ew-pagination-bg-color);
    border: 1px solid var(--ew-pagination-border-color);
    border-radius: var(--ew-pagination-radius);
    outline: none;
    appearance: textfield;
    -moz-appearance: textfield;
    transition: border-color 0.2s ease;
  }

  .ew-pagination__jumper-input:focus {
    border-color: var(--ew-pagination-active-color);
  }

  .ew-pagination__jumper-input::-webkit-outer-spin-button,
  .ew-pagination__jumper-input::-webkit-inner-spin-button {
    margin: 0;
    appearance: none;
  }

  .ew-pagination--small {
    --ew-pagination-item-size: 24px;
    --ew-pagination-gap: 6px;
    font-size: var(--ew-font-size-small, 12px);
  }
`;

export const emptyStyles = `
  :host {
    display: block;
    --ew-empty-image-size: 100px;
    --ew-empty-illustration-color: var(--ew-text-color-placeholder, #cbd5e1);
    --ew-empty-description-color: var(--ew-text-color-secondary, #64748b);
    font-family: var(--ew-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  :host([hidden]) {
    display: none;
  }

  .ew-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 32px 0;
    text-align: center;
  }

  .ew-empty__image {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--ew-empty-image-size);
    height: var(--ew-empty-image-size);
    color: var(--ew-empty-illustration-color);
  }

  .ew-empty__img {
    display: none;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  /* 自定义图片地址与插槽内容都会覆盖内置插画 */
  .ew-empty--with-image .ew-empty__img {
    display: block;
  }

  .ew-empty--with-image .ew-empty__illustration,
  .ew-empty--with-image-slot .ew-empty__illustration {
    display: none;
  }

  .ew-empty__illustration {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  .ew-empty__illustration svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .ew-empty__description {
    margin: 12px 0 0;
    color: var(--ew-empty-description-color);
    font-size: var(--ew-font-size-base, 14px);
    line-height: var(--ew-line-height-normal, 1.5);
  }

  /* 没有描述文字时整行隐藏 */
  .ew-empty--no-description .ew-empty__description {
    display: none;
  }

  .ew-empty__bottom {
    display: none;
    margin-top: 16px;
  }

  /* 默认插槽有内容时才展示底部区域 */
  .ew-empty--with-bottom .ew-empty__bottom {
    display: block;
  }

  :host([data-ew-theme="dark"]) {
    --ew-empty-illustration-color: #475569;
    --ew-empty-description-color: #94a3b8;
  }
`;

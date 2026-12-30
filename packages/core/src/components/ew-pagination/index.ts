import { BaseComponent } from '../../utils/base-component';
import { PaginationProps } from '../../types';
import { ChevronLeftIcon, ChevronRightIcon } from '@water-ui/icons';
import '../ew-select';
import '../ew-select/ew-select-option';
import { paginationStyles } from './style';

const DEFAULT_LAYOUT = ['prev', 'pager', 'next'];
const SUPPORTED_LAYOUT = ['total', 'sizes', 'prev', 'pager', 'next', 'jumper'];
const DEFAULT_PAGE_SIZES = [10, 20, 30, 40];
const MIN_PAGER_COUNT = 5;
const MAX_PAGER_COUNT = 21;

type PagerItem = number | 'prev-ellipsis' | 'next-ellipsis';

const readNumberAttr = (value: string | null, fallback: number): number => {
  if (value === null || value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

/** 布尔属性默认 false，显式写 "true" 或空值时开启（与 HTML 布尔属性语义一致） */
const readBooleanAttr = (value: string | null): boolean => value !== null && value !== 'false';

const normalizePageSize = (value: number): number =>
  Number.isFinite(value) && value > 0 ? Math.floor(value) : 10;

const normalizePagerCount = (value: number): number => {
  if (!Number.isFinite(value)) return 7;
  const count = Math.min(MAX_PAGER_COUNT, Math.max(MIN_PAGER_COUNT, Math.floor(value)));
  // 页码数量需要是奇数，保证当前页居中
  return count % 2 === 0 ? count - 1 : count;
};

const parseLayout = (value: string | null): string[] => {
  if (!value) return DEFAULT_LAYOUT;
  const items = [
    ...new Set(
      value
        .split(',')
        .map((item) => item.trim().toLowerCase())
        .filter((item) => SUPPORTED_LAYOUT.includes(item))
    )
  ];
  return items.length ? items : DEFAULT_LAYOUT;
};

const parsePageSizes = (value: string | null): number[] => {
  const sizes = [
    ...new Set(
      (value ?? '')
        .split(',')
        .map((item) => Number(item.trim()))
        .filter((size) => Number.isFinite(size) && size > 0)
        .map((size) => Math.floor(size))
    )
  ];
  return sizes.length ? sizes : DEFAULT_PAGE_SIZES;
};

/** 生成页码序列，超出 pager-count 时用省略号占位 */
const buildPagerItems = (
  currentPage: number,
  pageCount: number,
  pagerCount: number
): PagerItem[] => {
  if (pageCount <= pagerCount) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const windowSize = pagerCount - 2;
  let start = currentPage - Math.floor(windowSize / 2);
  let end = start + windowSize - 1;

  if (start < 2) {
    start = 2;
    end = start + windowSize - 1;
  }

  if (end > pageCount - 1) {
    end = pageCount - 1;
    start = end - windowSize + 1;
  }

  const items: PagerItem[] = [1];
  if (start > 2) items.push('prev-ellipsis');
  for (let page = start; page <= end; page += 1) items.push(page);
  if (end < pageCount - 1) items.push('next-ellipsis');
  items.push(pageCount);

  return items;
};

export class EwPagination extends BaseComponent {
  private paginationProps: PaginationProps = {};

  protected initProps(): void {
    super.initProps();

    const layout = this.getAttribute('layout');

    this.paginationProps = {
      total: Math.max(0, Math.floor(readNumberAttr(this.getAttribute('total'), 0))),
      pageSize: normalizePageSize(readNumberAttr(this.getAttribute('page-size'), 10)),
      currentPage: Math.max(1, Math.floor(readNumberAttr(this.getAttribute('current-page'), 1))),
      pagerCount: normalizePagerCount(readNumberAttr(this.getAttribute('pager-count'), 7)),
      layout: layout ? parseLayout(layout) : DEFAULT_LAYOUT,
      pageSizes: parsePageSizes(this.getAttribute('page-sizes')),
      background: readBooleanAttr(this.getAttribute('background')),
      small: readBooleanAttr(this.getAttribute('small')),
      disabled: readBooleanAttr(this.getAttribute('disabled')),
      hideOnSinglePage: readBooleanAttr(this.getAttribute('hide-on-single-page'))
    };
  }

  protected render(): void {
    const {
      total = 0,
      pageSize = 10,
      pagerCount = 7,
      layout = DEFAULT_LAYOUT,
      pageSizes = DEFAULT_PAGE_SIZES,
      background,
      small,
      disabled,
      hideOnSinglePage
    } = this.paginationProps;

    const pageCount = this.getPageCount();
    const currentPage = Math.min(pageCount, this.paginationProps.currentPage ?? 1);
    const layoutItems = Array.isArray(layout) ? layout : parseLayout(layout);

    this.shadow.innerHTML = '';
    this.injectStyles(paginationStyles);

    const classes = ['ew-pagination'];
    if (background) classes.push('ew-pagination--background');
    if (small) classes.push('ew-pagination--small');
    if (disabled) classes.push('ew-pagination--disabled');

    const root = this.createElement('div', { class: classes.join(' ') });
    root.setAttribute('role', 'navigation');
    root.setAttribute('aria-label', '分页');

    layoutItems.forEach((item) => {
      switch (item) {
        case 'total':
          root.appendChild(this.createTotal(total));
          break;
        case 'sizes':
          root.appendChild(this.createSizes(pageSizes, pageSize, small, disabled));
          break;
        case 'prev':
          root.appendChild(this.createNavButton('prev', Boolean(disabled) || currentPage <= 1));
          break;
        case 'pager':
          root.appendChild(this.createPager(currentPage, pageCount, pagerCount, disabled));
          break;
        case 'next':
          root.appendChild(
            this.createNavButton('next', Boolean(disabled) || currentPage >= pageCount)
          );
          break;
        case 'jumper':
          root.appendChild(this.createJumper(currentPage, pageCount, disabled));
          break;
        default:
          break;
      }
    });

    this.shadow.appendChild(root);

    // 只有一页时可以隐藏整个分页
    this.hidden = Boolean(hideOnSinglePage) && pageCount <= 1;

    // 当前页超出范围（例如 total 变小）时同步属性，保证状态与视图一致
    if (currentPage !== (this.paginationProps.currentPage ?? 1)) {
      this.setAttribute('current-page', String(currentPage));
    }
  }

  private createTotal(total: number): HTMLElement {
    const element = this.createElement('span', { class: 'ew-pagination__total' });
    element.textContent = `共 ${total} 条`;
    return element;
  }

  private createSizes(
    pageSizes: number[],
    pageSize: number,
    small: boolean | undefined,
    disabled: boolean | undefined
  ): HTMLElement {
    // 复用库内的 ew-select：先放好 option 子元素，再设置初始值与挂载
    const select = document.createElement('ew-select');
    select.className = 'ew-pagination__sizes';
    select.setAttribute('aria-label', '每页条数');
    select.setAttribute('size', small ? 'small' : 'medium');
    if (disabled) select.setAttribute('disabled', 'true');

    const sizes = pageSizes.includes(pageSize)
      ? pageSizes
      : [...pageSizes, pageSize].sort((a, b) => a - b);

    sizes.forEach((size) => {
      const option = document.createElement('ew-select-option');
      option.setAttribute('value', String(size));
      option.setAttribute('label', `${size} 条/页`);
      select.appendChild(option);
    });

    select.setAttribute('model-value', String(pageSize));

    select.addEventListener('change', (event) => {
      // 阻止内部 select 的 change 事件冒泡到宿主，避免与分页自身的 change 事件混淆
      event.stopPropagation();
      this.changePageSize(Number((event as CustomEvent).detail));
    });

    return select;
  }

  private createNavButton(direction: 'prev' | 'next', isDisabled: boolean): HTMLElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `ew-pagination__btn ew-pagination__btn--${direction}`;
    button.setAttribute('aria-label', direction === 'prev' ? '上一页' : '下一页');
    button.disabled = isDisabled;
    button.innerHTML =
      direction === 'prev' ? ChevronLeftIcon({ size: '14px' }) : ChevronRightIcon({ size: '14px' });

    button.addEventListener('click', () => {
      const currentPage = this.paginationProps.currentPage ?? 1;
      this.changePage(direction === 'prev' ? currentPage - 1 : currentPage + 1);
    });

    return button;
  }

  private createPager(
    currentPage: number,
    pageCount: number,
    pagerCount: number,
    disabled?: boolean
  ): HTMLElement {
    const pager = this.createElement('div', { class: 'ew-pagination__pager' });

    buildPagerItems(currentPage, pageCount, pagerCount).forEach((item) => {
      if (typeof item === 'string') {
        const ellipsis = this.createElement('span', {
          class: 'ew-pagination__ellipsis',
          'aria-hidden': 'true'
        });
        ellipsis.textContent = '...';
        pager.appendChild(ellipsis);
        return;
      }

      const isActive = item === currentPage;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = isActive
        ? 'ew-pagination__item ew-pagination__item--active'
        : 'ew-pagination__item';
      button.textContent = String(item);
      button.disabled = Boolean(disabled);
      button.setAttribute('aria-label', `第 ${item} 页`);
      if (isActive) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => this.changePage(item));
      pager.appendChild(button);
    });

    return pager;
  }

  private createJumper(currentPage: number, pageCount: number, disabled?: boolean): HTMLElement {
    const jumper = this.createElement('span', { class: 'ew-pagination__jumper' });
    jumper.appendChild(document.createTextNode('前往'));

    const input = document.createElement('input');
    input.type = 'number';
    input.className = 'ew-pagination__jumper-input';
    input.min = '1';
    input.max = String(pageCount);
    input.value = String(currentPage);
    input.disabled = Boolean(disabled);
    input.setAttribute('aria-label', '跳转页码');

    const resetValue = () => {
      input.value = String(this.paginationProps.currentPage ?? 1);
    };

    const commit = () => {
      const value = Number(input.value);
      if (!Number.isFinite(value) || value < 1) {
        resetValue();
        return;
      }
      this.changePage(Math.floor(value));
      resetValue();
    };

    input.addEventListener('change', commit);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        commit();
      }
    });

    jumper.appendChild(input);
    jumper.appendChild(document.createTextNode('页'));
    return jumper;
  }

  private changePage(page: number): void {
    if (this.paginationProps.disabled || !Number.isFinite(page)) return;

    const pageCount = this.getPageCount();
    const currentPage = this.paginationProps.currentPage ?? 1;
    const target = Math.min(pageCount, Math.max(1, Math.floor(page)));
    if (target === currentPage) return;

    this.setAttribute('current-page', String(target));
    this.dispatchCustomEvent('update:current-page', target);
    this.dispatchCustomEvent('current-change', target);
    this.dispatchCustomEvent('change', {
      currentPage: target,
      pageSize: this.paginationProps.pageSize ?? 10
    });
  }

  private changePageSize(size: number): void {
    if (this.paginationProps.disabled) return;

    const pageSize = normalizePageSize(size);
    if (pageSize === (this.paginationProps.pageSize ?? 10)) return;

    this.setAttribute('page-size', String(pageSize));

    // 修改每页条数后当前页可能超出范围，需要同步裁剪
    const pageCount = this.getPageCount();
    const currentPage = this.paginationProps.currentPage ?? 1;
    if (currentPage > pageCount) {
      this.setAttribute('current-page', String(pageCount));
    }

    this.dispatchCustomEvent('update:page-size', pageSize);
    this.dispatchCustomEvent('size-change', pageSize);
    this.dispatchCustomEvent('change', {
      currentPage: Math.min(currentPage, pageCount),
      pageSize
    });
  }

  private getPageCount(): number {
    const { total = 0, pageSize = 10 } = this.paginationProps;
    return Math.max(1, Math.ceil(total / pageSize));
  }

  // ========== 公共方法 ==========

  /** 当前页码 */
  public getCurrentPage(): number {
    return this.paginationProps.currentPage ?? 1;
  }

  /** 设置当前页码，超出范围会被裁剪；不派发事件 */
  public setCurrentPage(page: number): void {
    if (!Number.isFinite(page)) return;
    const target = Math.min(this.getPageCount(), Math.max(1, Math.floor(page)));
    this.setAttribute('current-page', String(target));
  }

  /** 每页条数 */
  public getPageSize(): number {
    return this.paginationProps.pageSize ?? 10;
  }

  /** 设置每页条数，当前页超出新页数时自动裁剪；不派发事件 */
  public setPageSize(size: number): void {
    this.setAttribute('page-size', String(normalizePageSize(size)));
    const pageCount = this.getPageCount();
    if ((this.paginationProps.currentPage ?? 1) > pageCount) {
      this.setAttribute('current-page', String(pageCount));
    }
  }

  /** 总页数 */
  public getTotalPages(): number {
    return this.getPageCount();
  }

  static get observedAttributes(): string[] {
    return [
      'total',
      'page-size',
      'current-page',
      'pager-count',
      'layout',
      'page-sizes',
      'background',
      'small',
      'disabled',
      'hide-on-single-page'
    ];
  }
}

// 注册组件
if (!customElements.get('ew-pagination')) {
  customElements.define('ew-pagination', EwPagination);
}

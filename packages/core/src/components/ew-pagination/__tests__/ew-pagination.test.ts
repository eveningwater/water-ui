import { describe, it, expect, afterEach } from 'vitest';
import { EwPagination } from '../index';

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

const createPagination = async (attrs: Record<string, string> = {}): Promise<EwPagination> => {
  const pagination = document.createElement('ew-pagination') as EwPagination;
  Object.entries(attrs).forEach(([name, value]) => pagination.setAttribute(name, value));
  document.body.appendChild(pagination);
  await tick();
  return pagination;
};

const getRoot = (pagination: EwPagination) =>
  pagination.shadowRoot?.querySelector('.ew-pagination') as HTMLElement;
const getItems = (pagination: EwPagination) =>
  Array.from(pagination.shadowRoot?.querySelectorAll('.ew-pagination__item') ?? []) as HTMLElement[];
const getPager = (pagination: EwPagination) =>
  pagination.shadowRoot?.querySelector('.ew-pagination__pager') as HTMLElement;
const getPrev = (pagination: EwPagination) =>
  pagination.shadowRoot?.querySelector('.ew-pagination__btn--prev') as HTMLButtonElement;
const getNext = (pagination: EwPagination) =>
  pagination.shadowRoot?.querySelector('.ew-pagination__btn--next') as HTMLButtonElement;
const getEllipsis = (pagination: EwPagination) =>
  Array.from(pagination.shadowRoot?.querySelectorAll('.ew-pagination__ellipsis') ?? []) as HTMLElement[];
const getTotal = (pagination: EwPagination) =>
  pagination.shadowRoot?.querySelector('.ew-pagination__total') as HTMLElement;
const getSizes = (pagination: EwPagination) =>
  pagination.shadowRoot?.querySelector('.ew-pagination__sizes') as HTMLElement;
const getJumperInput = (pagination: EwPagination) =>
  pagination.shadowRoot?.querySelector('.ew-pagination__jumper-input') as HTMLInputElement;

describe('EwPagination', () => {
  let pagination: EwPagination | null = null;

  afterEach(() => {
    if (pagination && pagination.parentNode) pagination.parentNode.removeChild(pagination);
    pagination = null;
  });

  describe('基础渲染', () => {
    it('应该渲染默认的上一页、页码与下一页', async () => {
      pagination = await createPagination({ total: '100', 'page-size': '10' });

      expect(getRoot(pagination)).toBeTruthy();
      expect(getPrev(pagination)).toBeTruthy();
      expect(getNext(pagination)).toBeTruthy();
      expect(getRoot(pagination).getAttribute('role')).toBe('navigation');
      // 10 页超出 pager-count 7，首尾各保留一个页码并用省略号占位
      expect(getItems(pagination).length).toBe(7);
      expect(getEllipsis(pagination).length).toBe(1);
      expect(getItems(pagination)[0].textContent).toBe('1');
      expect(getItems(pagination)[getItems(pagination).length - 1].textContent).toBe('10');
    });

    it('当前页应该高亮并标记 aria-current', async () => {
      pagination = await createPagination({ total: '50', 'current-page': '3' });

      const active = pagination.shadowRoot?.querySelector('.ew-pagination__item--active');
      expect(active?.textContent).toBe('3');
      expect(active?.getAttribute('aria-current')).toBe('page');
    });

    it('只有一页时上一页与下一页都禁用', async () => {
      pagination = await createPagination({ total: '8', 'page-size': '10' });

      expect(getItems(pagination).length).toBe(1);
      expect(getPrev(pagination).disabled).toBe(true);
      expect(getNext(pagination).disabled).toBe(true);
    });

    it('total 变小时当前页应该自动裁剪', async () => {
      pagination = await createPagination({ total: '100', 'current-page': '10' });
      expect(pagination.getCurrentPage()).toBe(10);

      pagination.setAttribute('total', '20');
      await tick();

      expect(pagination.getCurrentPage()).toBe(2);
      expect(pagination.getAttribute('current-page')).toBe('2');
    });
  });

  describe('翻页交互', () => {
    it('点击页码应该更新当前页并派发事件', async () => {
      pagination = await createPagination({ total: '100' });

      const details: any[] = [];
      let currentChange = 0;
      pagination.addEventListener('current-change', (event) => {
        currentChange = (event as CustomEvent).detail;
      });
      pagination.addEventListener('change', (event) => {
        details.push((event as CustomEvent).detail);
      });

      getItems(pagination)[2].click();
      await tick();

      expect(currentChange).toBe(3);
      expect(pagination.getAttribute('current-page')).toBe('3');
      expect(details[0]).toEqual({ currentPage: 3, pageSize: 10 });
      expect(
        pagination.shadowRoot?.querySelector('.ew-pagination__item--active')?.textContent
      ).toBe('3');
    });

    it('上一页与下一页应该按步长翻页', async () => {
      pagination = await createPagination({ total: '100', 'current-page': '2' });

      getNext(pagination).click();
      await tick();
      expect(pagination.getCurrentPage()).toBe(3);

      getPrev(pagination).click();
      await tick();
      expect(pagination.getCurrentPage()).toBe(2);

      getPrev(pagination).click();
      await tick();
      expect(pagination.getCurrentPage()).toBe(1);
      expect(getPrev(pagination).disabled).toBe(true);
    });

    it('最后一页时下一页应该禁用', async () => {
      pagination = await createPagination({ total: '20', 'current-page': '2' });

      expect(getNext(pagination).disabled).toBe(true);
    });
  });

  describe('layout 布局', () => {
    it('完整布局应该渲染总数、条数选择、页码与跳页', async () => {
      pagination = await createPagination({
        total: '100',
        layout: 'total, sizes, prev, pager, next, jumper'
      });

      expect(getTotal(pagination).textContent).toBe('共 100 条');
      expect(getSizes(pagination)).toBeTruthy();
      expect(getJumperInput(pagination)).toBeTruthy();
      expect(getSizes(pagination).getAttribute('model-value')).toBe('10');
    });

    it('每页条数选择器应该使用 ew-select 组件', async () => {
      pagination = await createPagination({
        total: '100',
        layout: 'sizes, prev, pager, next'
      });

      const select = getSizes(pagination);
      const options = Array.from(select.querySelectorAll('ew-select-option'));

      expect(select.tagName.toLowerCase()).toBe('ew-select');
      expect(options.map((option) => option.getAttribute('value'))).toEqual([
        '10',
        '20',
        '30',
        '40'
      ]);
      expect(options[0].getAttribute('label')).toBe('10 条/页');
      expect(select.getAttribute('size')).toBe('medium');
    });

    it('layout 应该按配置顺序渲染并忽略未知项', async () => {
      pagination = await createPagination({
        total: '100',
        layout: 'next, pager, prev, unknown'
      });

      const children = Array.from(getRoot(pagination).children) as HTMLElement[];
      expect(children.length).toBe(3);
      expect(children[0].classList.contains('ew-pagination__btn--next')).toBe(true);
      expect(children[1].classList.contains('ew-pagination__pager')).toBe(true);
      expect(children[2].classList.contains('ew-pagination__btn--prev')).toBe(true);
    });

    it('切换每页条数应该更新 page-size 并派发事件', async () => {
      pagination = await createPagination({
        total: '100',
        layout: 'sizes, prev, pager, next'
      });

      const sizeEvents: number[] = [];
      pagination.addEventListener('size-change', (event) => {
        sizeEvents.push((event as CustomEvent).detail);
      });

      const select = getSizes(pagination);
      select.dispatchEvent(new CustomEvent('change', { detail: '20' }));
      await tick();

      expect(pagination.getAttribute('page-size')).toBe('20');
      expect(sizeEvents).toEqual([20]);
      // 100 条每页 20 条共 5 页
      expect(getItems(pagination).length).toBe(5);
    });

    it('切换条数后当前页超出范围应该裁剪', async () => {
      pagination = await createPagination({
        total: '100',
        'current-page': '10',
        layout: 'sizes, prev, pager, next'
      });

      const select = getSizes(pagination);
      select.dispatchEvent(new CustomEvent('change', { detail: '40' }));
      await tick();

      // 100 / 40 向上取整为 3 页，当前页从 10 裁剪到 3
      expect(pagination.getCurrentPage()).toBe(3);
      expect(pagination.getAttribute('current-page')).toBe('3');
    });

    it('跳页输入应该跳转到指定页并裁剪超出范围的值', async () => {
      pagination = await createPagination({ total: '100', layout: 'prev, pager, next, jumper' });

      const input = getJumperInput(pagination);
      input.value = '4';
      input.dispatchEvent(new Event('change'));
      await tick();
      expect(pagination.getCurrentPage()).toBe(4);

      const nextInput = getJumperInput(pagination);
      nextInput.value = '99';
      nextInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      await tick();
      expect(pagination.getCurrentPage()).toBe(10);
    });
  });

  describe('样式与状态', () => {
    it('background 与 small 应该添加对应类', async () => {
      pagination = await createPagination({ total: '100', background: '', small: 'true' });

      const root = getRoot(pagination);
      expect(root.classList.contains('ew-pagination--background')).toBe(true);
      expect(root.classList.contains('ew-pagination--small')).toBe(true);
    });

    it('disabled 应该禁用所有按钮且不派发事件', async () => {
      pagination = await createPagination({ total: '100', disabled: 'true' });

      const events: any[] = [];
      pagination.addEventListener('current-change', (event) => events.push(event));

      expect(getPrev(pagination).disabled).toBe(true);
      expect(getNext(pagination).disabled).toBe(true);
      getItems(pagination).forEach((item) => {
        expect((item as HTMLButtonElement).disabled).toBe(true);
      });

      getItems(pagination)[1].click();
      await tick();
      expect(events.length).toBe(0);
    });

    it('hide-on-single-page 应该只在单页时隐藏', async () => {
      pagination = await createPagination({ total: '10', 'hide-on-single-page': 'true' });
      expect(pagination.hidden).toBe(true);

      pagination.setAttribute('total', '30');
      await tick();
      expect(pagination.hidden).toBe(false);
    });

    it('pager-count 为偶数时应该回退为奇数并限制范围', async () => {
      pagination = await createPagination({ total: '200', 'pager-count': '6' });
      // 6 回退为 5，首尾各一个页码加中间 3 个
      expect(getItems(pagination).length).toBe(5);

      pagination.setAttribute('total', '400');
      pagination.setAttribute('pager-count', '99');
      await tick();
      // 上限 21，页码数量不会超过 21（40 页时首尾 + 中间 19 个）
      expect(getItems(pagination).length).toBe(21);
    });
  });

  describe('公共方法', () => {
    it('getCurrentPage / getPageSize / getTotalPages 应该读取当前状态', async () => {
      pagination = await createPagination({
        total: '95',
        'page-size': '10',
        'current-page': '2'
      });

      expect(pagination.getCurrentPage()).toBe(2);
      expect(pagination.getPageSize()).toBe(10);
      expect(pagination.getTotalPages()).toBe(10);
    });

    it('setCurrentPage 与 setPageSize 应该更新状态并裁剪当前页', async () => {
      pagination = await createPagination({ total: '100', 'current-page': '5' });

      pagination.setCurrentPage(99);
      await tick();
      expect(pagination.getCurrentPage()).toBe(10);

      pagination.setPageSize(50);
      await tick();
      expect(pagination.getPageSize()).toBe(50);
      expect(pagination.getTotalPages()).toBe(2);
      expect(pagination.getCurrentPage()).toBe(2);
    });
  });
});

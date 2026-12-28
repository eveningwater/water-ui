import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { EwTableColumn } from '../index';

const wait = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

describe('EwTableColumn', () => {
  let tableColumn: EwTableColumn;

  beforeEach(() => {
    tableColumn = document.createElement('ew-table-column') as EwTableColumn;
    document.body.appendChild(tableColumn);
  });

  afterEach(() => {
    tableColumn?.parentNode?.removeChild(tableColumn);
  });

  describe('基础功能', () => {
    it('应该正确创建表格列组件', async () => {
      await wait();
      expect(tableColumn).toBeInstanceOf(EwTableColumn);
      expect(tableColumn.shadowRoot).toBeTruthy();
    });

    it('列组件自身不应渲染内容', async () => {
      await wait();
      expect(tableColumn.shadowRoot?.innerHTML).toBe('');
    });

    it('应该返回默认列配置', async () => {
      await wait();
      expect(tableColumn.getColumnProps()).toMatchObject({
        label: '',
        prop: '',
        sortable: false,
        resizable: false,
        showOverflowTooltip: false,
        align: 'left',
        headerAlign: 'left',
        reserveSelection: false,
        filterMultiple: false
      });
    });
  });

  describe('基础属性', () => {
    it('应该支持 label 与 prop 属性', async () => {
      tableColumn.setAttribute('label', '姓名');
      tableColumn.setAttribute('prop', 'name');
      await wait();

      expect(tableColumn.getColumnProps()).toMatchObject({ label: '姓名', prop: 'name' });
    });

    it('应该支持 column-key 属性', async () => {
      tableColumn.setAttribute('column-key', 'name-key');
      await wait();

      expect(tableColumn.getColumnProps().columnKey).toBe('name-key');
    });

    it('应该支持 width 与 min-width 属性', async () => {
      tableColumn.setAttribute('width', '120');
      tableColumn.setAttribute('min-width', '80');
      await wait();

      const props = tableColumn.getColumnProps();
      expect(props.width).toBe(120);
      expect(props.minWidth).toBe(80);
    });

    it('应该支持 index 属性', async () => {
      tableColumn.setAttribute('index', '10');
      await wait();

      expect(tableColumn.getColumnProps().index).toBe(10);
    });
  });

  describe('列类型', () => {
    it('应该支持 selection / index / expand 类型', async () => {
      tableColumn.setAttribute('type', 'selection');
      await wait();
      expect(tableColumn.getColumnProps().type).toBe('selection');

      tableColumn.setAttribute('type', 'index');
      await wait();
      expect(tableColumn.getColumnProps().type).toBe('index');

      tableColumn.setAttribute('type', 'expand');
      await wait();
      expect(tableColumn.getColumnProps().type).toBe('expand');
    });
  });

  describe('对齐与样式', () => {
    it('应该支持 align 与 header-align 属性', async () => {
      tableColumn.setAttribute('align', 'center');
      tableColumn.setAttribute('header-align', 'right');
      await wait();

      expect(tableColumn.getColumnProps()).toMatchObject({
        align: 'center',
        headerAlign: 'right'
      });
    });

    it('应该支持 class-name 与 label-class-name 属性', async () => {
      tableColumn.setAttribute('class-name', 'col-class');
      tableColumn.setAttribute('label-class-name', 'label-class');
      await wait();

      expect(tableColumn.getColumnProps()).toMatchObject({
        className: 'col-class',
        labelClassName: 'label-class'
      });
    });

    it('应该支持 show-overflow-tooltip 属性', async () => {
      tableColumn.setAttribute('show-overflow-tooltip', '');
      await wait();

      expect(tableColumn.getColumnProps().showOverflowTooltip).toBe(true);
    });
  });

  describe('固定列', () => {
    it('应该支持 fixed="left" / fixed="right"', async () => {
      tableColumn.setAttribute('fixed', 'left');
      await wait();
      expect(tableColumn.getColumnProps().fixed).toBe('left');

      tableColumn.setAttribute('fixed', 'right');
      await wait();
      expect(tableColumn.getColumnProps().fixed).toBe('right');
    });

    it('裸 fixed 属性应该按 left 处理', async () => {
      tableColumn.setAttribute('fixed', '');
      await wait();

      expect(tableColumn.getColumnProps().fixed).toBe('left');
    });
  });

  describe('排序功能', () => {
    it('应该支持 sortable 属性', async () => {
      tableColumn.setAttribute('sortable', '');
      await wait();

      expect(tableColumn.getColumnProps().sortable).toBe(true);
    });

    it('应该支持 sort-by 属性', async () => {
      tableColumn.setAttribute('sort-by', 'user.name');
      await wait();

      expect(tableColumn.getColumnProps().sortBy).toBe('user.name');
    });

    it('应该支持 sort-orders 属性', async () => {
      tableColumn.setAttribute('sort-orders', '["ascending","descending",null]');
      await wait();

      expect(tableColumn.getColumnProps().sortOrders).toEqual(['ascending', 'descending', null]);
    });
  });

  describe('筛选功能', () => {
    it('应该支持 filters / filter-placement / filter-multiple / filtered-value', async () => {
      tableColumn.setAttribute('filters', '[{"text":"北京","value":"beijing"}]');
      tableColumn.setAttribute('filter-placement', 'bottom-end');
      tableColumn.setAttribute('filter-multiple', '');
      tableColumn.setAttribute('filtered-value', '["beijing"]');
      await wait();

      expect(tableColumn.getColumnProps()).toMatchObject({
        filters: [{ text: '北京', value: 'beijing' }],
        filterPlacement: 'bottom-end',
        filterMultiple: true,
        filteredValue: ['beijing']
      });
    });
  });

  describe('多选相关', () => {
    it('应该支持 resizable 与 reserve-selection', async () => {
      tableColumn.setAttribute('resizable', '');
      tableColumn.setAttribute('reserve-selection', '');
      await wait();

      expect(tableColumn.getColumnProps()).toMatchObject({
        resizable: true,
        reserveSelection: true
      });
    });
  });

  describe('配置更新与事件', () => {
    it('updateColumnProps 应该合并列配置', async () => {
      tableColumn.setAttribute('prop', 'name');
      await wait();

      tableColumn.updateColumnProps({ label: '更新后的标签', width: 200 });

      expect(tableColumn.getColumnProps()).toMatchObject({
        prop: 'name',
        label: '更新后的标签',
        width: 200
      });
    });

    it('属性变化时应该派发 column-change 事件', async () => {
      const changes: Record<string, any>[] = [];
      tableColumn.addEventListener('column-change', (event) => {
        changes.push((event as CustomEvent).detail);
      });

      tableColumn.setAttribute('label', '新标签');
      await wait();

      expect(changes).toHaveLength(1);
      expect(changes[0].label).toBe('新标签');
    });

    it('应该监听所有声明的属性', async () => {
      tableColumn.setAttribute('label', '原始标签');
      await wait();
      expect(tableColumn.getColumnProps().label).toBe('原始标签');

      tableColumn.setAttribute('label', '更新标签');
      await wait();
      expect(tableColumn.getColumnProps().label).toBe('更新标签');
    });
  });

  describe('observedAttributes', () => {
    it('应该声明全部支持的属性', () => {
      expect(EwTableColumn.observedAttributes).toEqual([
        'type',
        'index',
        'column-key',
        'label',
        'prop',
        'width',
        'min-width',
        'fixed',
        'sortable',
        'sort-by',
        'sort-orders',
        'resizable',
        'show-overflow-tooltip',
        'align',
        'header-align',
        'class-name',
        'label-class-name',
        'reserve-selection',
        'filters',
        'filter-placement',
        'filter-multiple',
        'filtered-value'
      ]);
    });
  });
});
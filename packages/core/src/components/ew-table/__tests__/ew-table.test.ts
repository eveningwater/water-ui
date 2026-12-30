import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import '../ew-table-column';
import { EwTable } from '../index';

const wait = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultColumns = [
  { prop: 'name', label: '姓名' },
  { prop: 'score', label: '分数' }
];

const sampleData = [
  { id: 1, name: '张三', score: 86, city: '北京' },
  { id: 2, name: '李四', score: 92, city: '上海' },
  { id: 3, name: '王五', score: 78, city: '广州' }
];

function createTable(attributes: Record<string, string> = {}): EwTable {
  const table = document.createElement('ew-table') as EwTable;
  Object.entries(attributes).forEach(([name, value]) => table.setAttribute(name, value));
  document.body.appendChild(table);
  return table;
}

function queryAll<T extends Element = HTMLElement>(table: EwTable, selector: string): T[] {
  return Array.from(table.shadowRoot!.querySelectorAll(selector)) as T[];
}

function getHeaderCells(table: EwTable): HTMLElement[] {
  return queryAll<HTMLElement>(table, 'thead th');
}

function getBodyRows(table: EwTable): HTMLElement[] {
  return queryAll<HTMLElement>(table, 'tbody tr');
}

function getBodyCells(table: EwTable): HTMLElement[] {
  return queryAll<HTMLElement>(table, 'tbody td');
}

describe('EwTable', () => {
  let table: EwTable;

  beforeEach(() => {
    table = createTable({
      columns: JSON.stringify(defaultColumns),
      data: JSON.stringify(sampleData)
    });
  });

  afterEach(() => {
    table?.parentNode?.removeChild(table);
  });

  describe('基础渲染', () => {
    it('应该正确渲染表格、样式与插槽', async () => {
      await wait();

      expect(table.shadowRoot?.querySelector('style')).toBeTruthy();
      const tableElement = table.shadowRoot?.querySelector('table');
      expect(tableElement).toBeTruthy();
      expect(tableElement?.classList.contains('ew-table')).toBe(true);
      expect(table.shadowRoot?.querySelector('.ew-table__container')).toBeTruthy();
      expect(table.shadowRoot?.querySelector('slot')).toBeTruthy();
    });

    it('应该根据 columns 渲染表头与数据行', async () => {
      await wait();

      expect(getHeaderCells(table).map((cell) => cell.textContent)).toEqual(['姓名', '分数']);
      expect(getBodyRows(table)).toHaveLength(3);
      expect(getBodyCells(table).map((cell) => cell.textContent)).toEqual([
        '张三',
        '86',
        '李四',
        '92',
        '王五',
        '78'
      ]);
    });

    it('应该支持通过 ew-table-column 子元素定义列', async () => {
      table.parentNode?.removeChild(table);

      const host = document.createElement('div');
      document.body.appendChild(host);
      host.innerHTML = `
        <ew-table data='[{"name":"张三","score":86}]'>
          <ew-table-column prop="name" label="姓名"></ew-table-column>
          <ew-table-column prop="score" label="分数"></ew-table-column>
        </ew-table>
      `;
      await wait(20);

      const nestedTable = host.querySelector('ew-table') as EwTable;
      const headers = queryAll(nestedTable, 'thead th').map((cell) => cell.textContent);
      const cells = queryAll(nestedTable, 'tbody td').map((cell) => cell.textContent);
      expect(headers).toEqual(['姓名', '分数']);
      expect(cells).toEqual(['张三', '86']);

      host.parentNode?.removeChild(host);
    });

    it('数据为空时应该展示默认空数据文案', async () => {
      table.setAttribute('data', '[]');
      await wait();

      const emptyCell = table.shadowRoot?.querySelector('.ew-table__empty');
      expect(emptyCell).toBeTruthy();
      expect(emptyCell?.textContent).toContain('暂无数据');
      expect(emptyCell?.getAttribute('colspan')).toBe('2');
    });

    it('应该支持自定义空数据文案', async () => {
      table.setAttribute('data', '[]');
      table.setAttribute('empty-text', '没有匹配的数据');
      await wait();

      expect(table.shadowRoot?.querySelector('.ew-table__empty-text')?.textContent).toBe(
        '没有匹配的数据'
      );
    });

    it('show-header="false" 时应该隐藏表头', async () => {
      table.setAttribute('show-header', 'false');
      await wait();

      expect(table.shadowRoot?.querySelector('thead')).toBeFalsy();
      expect(getBodyRows(table)).toHaveLength(3);
    });

    it('应该解析嵌套字段作为单元格内容', async () => {
      table.setAttribute(
        'data',
        JSON.stringify([{ id: 1, user: { name: '张三' }, score: 86 }])
      );
      table.setAttribute(
        'columns',
        JSON.stringify([{ prop: 'user.name', label: '姓名' }, { prop: 'score', label: '分数' }])
      );
      await wait();

      expect(getBodyCells(table)[0].textContent).toBe('张三');
    });
  });

  describe('样式与布局属性', () => {
    it('应该支持 stripe 与 border', async () => {
      table.setAttribute('stripe', '');
      table.setAttribute('border', '');
      await wait();

      const tableElement = table.shadowRoot?.querySelector('table');
      expect(tableElement?.classList.contains('ew-table--stripe')).toBe(true);
      expect(tableElement?.classList.contains('ew-table--border')).toBe(true);
    });

    it('应该支持 size 的三种尺寸', async () => {
      await wait();
      expect(
        table.shadowRoot?.querySelector('table')?.classList.contains('ew-table--medium')
      ).toBe(false);

      table.setAttribute('size', 'small');
      await wait();
      expect(table.shadowRoot?.querySelector('table')?.classList.contains('ew-table--small')).toBe(
        true
      );

      table.setAttribute('size', 'large');
      await wait();
      expect(table.shadowRoot?.querySelector('table')?.classList.contains('ew-table--large')).toBe(
        true
      );
    });

    it('应该支持 fit 布局', async () => {
      table.setAttribute('fit', '');
      await wait();

      expect(table.shadowRoot?.querySelector('table')?.classList.contains('ew-table--fit')).toBe(
        true
      );
    });

    it('应该支持 table-layout 属性', async () => {
      table.setAttribute('table-layout', 'fixed');
      await wait();

      const tableElement = table.shadowRoot?.querySelector('table') as HTMLElement;
      expect(tableElement.style.tableLayout).toBe('fixed');
    });

    it('应该支持表头行与表头单元格的自定义类名和样式', async () => {
      table.setAttribute('header-row-class-name', 'custom-header-row');
      table.setAttribute('header-row-style', '{"background":"#f1f5f9"}');
      table.setAttribute('header-cell-class-name', 'custom-header-cell');
      table.setAttribute('header-cell-style', '{"letter-spacing":"1px"}');
      await wait();

      const headerRow = table.shadowRoot?.querySelector('thead tr') as HTMLElement;
      expect(headerRow.classList.contains('custom-header-row')).toBe(true);
      expect(headerRow.getAttribute('style')).toContain('background');

      const headerCell = getHeaderCells(table)[0];
      expect(headerCell.classList.contains('custom-header-cell')).toBe(true);
      expect(headerCell.style.letterSpacing).toBe('1px');
    });

    it('应该支持列的对齐、类名与宽度配置', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { prop: 'name', label: '姓名', width: 140, align: 'center', headerAlign: 'center' },
          { prop: 'score', label: '分数', minWidth: 100, className: 'col-score', labelClassName: 'label-score' }
        ])
      );
      await wait();

      const [nameHeader, scoreHeader] = getHeaderCells(table);
      expect(nameHeader.classList.contains('ew-table__cell--center')).toBe(true);
      expect(scoreHeader.classList.contains('col-score')).toBe(true);
      expect(scoreHeader.classList.contains('label-score')).toBe(true);

      const [nameCell] = getBodyCells(table);
      expect(nameCell.classList.contains('ew-table__cell--center')).toBe(true);
      expect(nameCell.style.width).toBe('140px');
      expect(nameCell.style.minWidth).toBe('');
    });
  });

  describe('行与单元格样式', () => {
    it('应该支持 row-class-name、row-style、cell-class-name、cell-style', async () => {
      table.setAttribute('row-class-name', 'custom-row');
      table.setAttribute('row-style', '{"font-style":"italic"}');
      table.setAttribute('cell-class-name', 'custom-cell');
      table.setAttribute('cell-style', '{"color":"#0ea5e9"}');
      await wait();

      const row = getBodyRows(table)[0];
      expect(row.classList.contains('custom-row')).toBe(true);
      expect(row.getAttribute('style')).toContain('italic');

      const cell = getBodyCells(table)[0];
      expect(cell.classList.contains('custom-cell')).toBe(true);
      expect(cell.getAttribute('style')).toContain('color');
    });

    it('应该支持高亮当前行（字符串与数字 key 均可匹配）', async () => {
      table.setAttribute('highlight-current-row', '');
      table.setAttribute('current-row-key', '2');
      await wait();

      const rows = getBodyRows(table);
      expect(rows[0].classList.contains('ew-table__row--current')).toBe(false);
      expect(rows[1].classList.contains('ew-table__row--current')).toBe(true);
    });

    it('应该支持固定列并计算偏移量', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { prop: 'id', label: 'ID', width: 80, fixed: 'left' },
          { prop: 'name', label: '姓名', width: 120, fixed: 'left' },
          { prop: 'city', label: '城市', width: 200 },
          { prop: 'score', label: '分数', width: 90, fixed: 'right' }
        ])
      );
      await wait();

      const headers = getHeaderCells(table);
      expect(headers[0].classList.contains('ew-table__cell--fixed-left')).toBe(true);
      expect(headers[0].style.left).toBe('0px');
      expect(headers[1].style.left).toBe('80px');
      expect(headers[3].classList.contains('ew-table__cell--fixed-right')).toBe(true);
      expect(headers[3].style.right).toBe('0px');

      const firstRowCells = getBodyRows(table)[0].querySelectorAll('td');
      expect(firstRowCells[0].classList.contains('ew-table__cell--fixed-left')).toBe(true);
      expect((firstRowCells[1] as HTMLElement).style.left).toBe('80px');
    });

    it('show-overflow-tooltip 应该输出 title 提示', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { prop: 'name', label: '姓名', showOverflowTooltip: true },
          { prop: 'score', label: '分数' }
        ])
      );
      await wait();

      const cells = getBodyCells(table);
      expect(cells[0].getAttribute('title')).toBe('张三');
      expect(cells[1].hasAttribute('title')).toBe(false);
    });
  });

  describe('列类型', () => {
    it('应该渲染多选列', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { type: 'selection', width: 48 },
          { prop: 'name', label: '姓名' }
        ])
      );
      await wait();

      expect(table.shadowRoot?.querySelector('.ew-table__checkbox--header')).toBeTruthy();
      expect(queryAll(table, '.ew-table__checkbox--row')).toHaveLength(3);
    });

    it('应该渲染序号列', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { type: 'index', label: '#' },
          { prop: 'name', label: '姓名' }
        ])
      );
      await wait();

      expect(getHeaderCells(table)[0].textContent).toBe('#');
      expect(queryAll(table, '.ew-table__index').map((cell) => cell.textContent)).toEqual([
        '#',
        '1',
        '2',
        '3'
      ]);
    });

    it('应该渲染展开列并触发 expand-change 事件', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { type: 'expand', width: 48 },
          { prop: 'name', label: '姓名' }
        ])
      );
      await wait();

      const events: { row: any; expanded: boolean }[] = [];
      table.addEventListener('expand-change', (event) => {
        events.push((event as CustomEvent).detail);
      });

      const icon = table.shadowRoot?.querySelector('.ew-table__expand-icon') as HTMLElement;
      expect(icon).toBeTruthy();
      // 展开图标使用描边箭头 SVG，避免出现文字三角
      expect(icon.querySelector('svg')).toBeTruthy();
      icon.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      await wait();
      expect(events).toEqual([{ row: sampleData[0], expanded: true }]);
      expect(
        table.shadowRoot
          ?.querySelector('.ew-table__expand-icon')
          ?.classList.contains('ew-table__expand-icon--expanded')
      ).toBe(true);
    });

    it('应该支持 expand-row-keys 与 default-expand-all', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { type: 'expand', width: 48 },
          { prop: 'name', label: '姓名' }
        ])
      );
      table.setAttribute('expand-row-keys', '[2]');
      await wait();

      let icons = queryAll(table, '.ew-table__expand-icon');
      expect(icons[0].classList.contains('ew-table__expand-icon--expanded')).toBe(false);
      expect(icons[1].classList.contains('ew-table__expand-icon--expanded')).toBe(true);

      table.removeAttribute('expand-row-keys');
      table.setAttribute('default-expand-all', '');
      await wait();

      icons = queryAll(table, '.ew-table__expand-icon');
      expect(icons.every((icon) => icon.classList.contains('ew-table__expand-icon--expanded'))).toBe(
        true
      );
    });
  });

  describe('排序', () => {
    beforeEach(async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { prop: 'name', label: '姓名' },
          { prop: 'score', label: '分数', sortable: true }
        ])
      );
      await wait();
    });

    it('点击排序图标应该按升序、降序、取消排序循环', async () => {
      const events: { prop: string; order: string | null }[] = [];
      table.addEventListener('sort-change', (event) => {
        events.push((event as CustomEvent).detail);
      });

      const clickSortIcon = async () => {
        const icon = table.shadowRoot?.querySelectorAll('.ew-table__sort-icon')[0] as HTMLElement;
        icon.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        await wait();
      };

      await clickSortIcon();
      expect(events[0]).toEqual({ prop: 'score', order: 'ascending' });
      expect(table.getData().map((row) => row.score)).toEqual([78, 86, 92]);

      await clickSortIcon();
      expect(events[1]).toEqual({ prop: 'score', order: 'descending' });
      expect(table.getData().map((row) => row.score)).toEqual([92, 86, 78]);

      await clickSortIcon();
      expect(events[2]).toEqual({ prop: 'score', order: null });
    });

    it('应该支持 column.sort-orders 自定义排序循环', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { prop: 'name', label: '姓名' },
          { prop: 'score', label: '分数', sortable: true, sortOrders: ['descending', 'ascending'] }
        ])
      );
      await wait();

      const events: { order: string | null }[] = [];
      table.addEventListener('sort-change', (event) => {
        events.push((event as CustomEvent).detail);
      });

      const clickSortIcon = async () => {
        const icon = table.shadowRoot?.querySelectorAll('.ew-table__sort-icon')[0] as HTMLElement;
        icon.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        await wait();
      };

      await clickSortIcon();
      expect(events[0].order).toBe('descending');
      expect(table.getData().map((row) => row.score)).toEqual([92, 86, 78]);

      await clickSortIcon();
      expect(events[1].order).toBe('ascending');
      expect(table.getData().map((row) => row.score)).toEqual([78, 86, 92]);
    });

    it('应该支持 column.sort-by 指定排序字段', async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { prop: 'name', label: '姓名' },
          { prop: 'info', label: '分数', sortable: true, sortBy: 'info.score' }
        ])
      );
      table.setAttribute(
        'data',
        JSON.stringify([
          { id: 1, name: '张三', info: { score: 86 } },
          { id: 2, name: '李四', info: { score: 92 } },
          { id: 3, name: '王五', info: { score: 78 } }
        ])
      );
      await wait();

      const icon = table.shadowRoot?.querySelectorAll('.ew-table__sort-icon')[0] as HTMLElement;
      icon.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await wait();

      expect(table.getData().map((row) => row.info.score)).toEqual([78, 86, 92]);
    });

    it('应该支持 default-sort 初始排序', async () => {
      const defaultSortTable = createTable({
        columns: JSON.stringify([
          { prop: 'name', label: '姓名' },
          { prop: 'score', label: '分数', sortable: true }
        ]),
        data: JSON.stringify(sampleData),
        'default-sort': JSON.stringify({ prop: 'score', order: 'descending' })
      });
      await wait();

      expect(defaultSortTable.getData()[0].score).toBe(92);
      const icon = defaultSortTable.shadowRoot?.querySelectorAll('.ew-table__sort-icon')[0];
      expect(icon?.textContent).toBe('↓');

      defaultSortTable.parentNode?.removeChild(defaultSortTable);
    });
  });

  describe('选择', () => {
    beforeEach(async () => {
      table.setAttribute(
        'columns',
        JSON.stringify([
          { type: 'selection', width: 48 },
          { prop: 'name', label: '姓名' }
        ])
      );
      await wait();
    });

    it('勾选行应该触发 selection-change 并更新选中数据', async () => {
      const changes: any[][] = [];
      table.addEventListener('selection-change', (event) => {
        changes.push((event as CustomEvent).detail);
      });

      const rowCheckbox = queryAll(table, '.ew-table__checkbox--row')[0] as HTMLElement & {
        toggle: () => void;
      };
      rowCheckbox.toggle();
      await wait();

      expect(table.getSelectedRows()).toEqual([sampleData[0]]);
      expect(changes[0]).toHaveLength(1);
      expect(table.getSelectedRows().map((row) => row.name)).toEqual(['张三']);
    });

    it('表头复选框应该支持全选、半选与取消全选', async () => {
      const headerCheckbox = table.shadowRoot?.querySelector(
        '.ew-table__checkbox--header'
      ) as HTMLElement & { toggle: () => void };

      const rowCheckbox = queryAll(table, '.ew-table__checkbox--row')[0] as HTMLElement & {
        toggle: () => void;
      };
      rowCheckbox.toggle();
      await wait();

      expect(
        table.shadowRoot?.querySelector('.ew-table__checkbox--header')?.hasAttribute('indeterminate')
      ).toBe(true);

      headerCheckbox.toggle();
      await wait();

      expect(table.getSelectedRows()).toHaveLength(3);
      expect(
        table.shadowRoot
          ?.querySelector('.ew-table__checkbox--header')
          ?.getAttribute('model-value')
      ).toBe('true');

      (
        table.shadowRoot?.querySelector('.ew-table__checkbox--header') as HTMLElement & {
          toggle: () => void;
        }
      ).toggle();
      await wait();
      expect(table.getSelectedRows()).toHaveLength(0);
    });

    it('应该支持自定义 row-key', async () => {
      table.setAttribute('row-key', 'name');
      await wait();

      table.toggleRowSelection({ name: '李四' });
      await wait();

      expect(table.getSelectedRows()).toHaveLength(1);
      expect(table.getSelectedRows()[0].name).toBe('李四');
    });
  });

  describe('合计行', () => {
    beforeEach(async () => {
      table.setAttribute('show-summary', '');
      await wait();
    });

    it('应该渲染默认合计行', async () => {
      const tfoot = table.shadowRoot?.querySelector('tfoot');
      expect(tfoot).toBeTruthy();
      expect(tfoot?.querySelectorAll('td')[0].textContent).toBe('合计');
    });

    it('应该支持自定义合计文案与 summaryMethod', async () => {
      table.setAttribute('sum-text', '总计');
      table.summaryMethod = ({ data }) => [
        '总计',
        String(data.reduce((total, row) => total + row.score, 0))
      ];
      await wait();

      const cells = Array.from(table.shadowRoot?.querySelectorAll('tfoot td') ?? []);
      expect(cells[0].textContent).toBe('总计');
      expect(cells[1].textContent).toBe('256');
      expect(typeof table.summaryMethod).toBe('function');
    });
  });

  describe('公共方法', () => {
    it('setData / getData 应该更新数据', async () => {
      const nextData = [{ id: 4, name: '赵六', score: 66 }];
      table.setData(nextData);
      await wait();

      expect(table.getData()).toBe(nextData);
      expect(getBodyRows(table)).toHaveLength(1);
      expect(getBodyCells(table)[0].textContent).toBe('赵六');
    });

    it('setColumns / getColumns 应该更新列配置并支持 formatter', async () => {
      const nextColumns = [
        { prop: 'name', label: '姓名' },
        {
          prop: 'score',
          label: '分数',
          formatter: (row: any) => `${row.score} 分`
        }
      ];
      table.setColumns(nextColumns);
      await wait();

      expect(table.getColumns()).toEqual(nextColumns);
      expect(getHeaderCells(table).map((cell) => cell.textContent)).toEqual(['姓名', '分数']);
      expect(getBodyCells(table)[1].textContent).toBe('86 分');
    });

    it('toggleRowSelection 应该支持显式传入选中状态', async () => {
      table.toggleRowSelection(sampleData[1], true);
      await wait();
      expect(table.getSelectedRows()).toEqual([sampleData[1]]);

      table.toggleRowSelection(sampleData[1], false);
      await wait();
      expect(table.getSelectedRows()).toHaveLength(0);
    });

    it('toggleAllSelection / clearSelection 应该切换与清空选中', async () => {
      table.toggleAllSelection();
      await wait();
      expect(table.getSelectedRows()).toHaveLength(3);

      table.toggleAllSelection();
      await wait();
      expect(table.getSelectedRows()).toHaveLength(0);

      table.toggleAllSelection();
      table.clearSelection();
      await wait();
      expect(table.getSelectedRows()).toHaveLength(0);
    });
  });

  describe('属性监听', () => {
    it('data 属性变化时应该重新渲染', async () => {
      await wait();
      expect(getBodyRows(table)).toHaveLength(3);

      table.setAttribute('data', JSON.stringify([{ id: 9, name: '新数据', score: 100 }]));
      await wait();

      expect(getBodyRows(table)).toHaveLength(1);
      expect(getBodyCells(table)[0].textContent).toBe('新数据');
    });

    it('columns 属性变化时应该更新表头', async () => {
      await wait();
      expect(getHeaderCells(table).map((cell) => cell.textContent)).toEqual(['姓名', '分数']);

      table.setAttribute(
        'columns',
        JSON.stringify([
          { prop: 'name', label: '姓名' },
          { prop: 'city', label: '城市' }
        ])
      );
      await wait();

      expect(getHeaderCells(table).map((cell) => cell.textContent)).toEqual(['姓名', '城市']);
    });
  });
});
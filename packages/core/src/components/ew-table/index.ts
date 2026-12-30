import { BaseComponent } from '../../utils/base-component';
import { TableProps, TableColumn } from '../../types';
import { ChevronRightIcon } from '@water-ui/icons';
import { tableStyles } from './style';

export class EwTable extends BaseComponent {
  private tableProps: TableProps = {
    data: [],
    columns: []
  };
  private columns: TableColumn[] = [];
  private selectedRows: any[] = [];
  private expandedRows: any[] = [];
  private sortState: { prop: string; order: 'ascending' | 'descending' | null } = { prop: '', order: null };
  private defaultSortApplied = false;
  private summaryMethodFn?: (param: { columns: TableColumn[]; data: any[] }) => any[];

  protected initProps(): void {
    super.initProps();
    this.tableProps = {
      data: this.getAttribute('data') ? JSON.parse(this.getAttribute('data')!) : [],
      columns: this.getAttribute('columns') ? JSON.parse(this.getAttribute('columns')!) : [],
      stripe: this.hasAttribute('stripe'),
      border: this.hasAttribute('border'),
      size: (this.getAttribute('size') as TableProps['size']) || 'medium',
      fit: this.hasAttribute('fit'),
      showHeader: this.getAttribute('show-header') !== 'false',
      highlightCurrentRow: this.hasAttribute('highlight-current-row'),
      currentRowKey: this.getAttribute('current-row-key') || undefined,
      rowClassName: this.getAttribute('row-class-name') || undefined,
      rowStyle: this.getAttribute('row-style') ? JSON.parse(this.getAttribute('row-style')!) : undefined,
      cellClassName: this.getAttribute('cell-class-name') || undefined,
      cellStyle: this.getAttribute('cell-style') ? JSON.parse(this.getAttribute('cell-style')!) : undefined,
      headerRowClassName: this.getAttribute('header-row-class-name') || undefined,
      headerRowStyle: this.getAttribute('header-row-style') ? JSON.parse(this.getAttribute('header-row-style')!) : undefined,
      headerCellClassName: this.getAttribute('header-cell-class-name') || undefined,
      headerCellStyle: this.getAttribute('header-cell-style') ? JSON.parse(this.getAttribute('header-cell-style')!) : undefined,
      rowKey: this.getAttribute('row-key') || 'id',
      emptyText: this.getAttribute('empty-text') || '暂无数据',
      defaultExpandAll: this.hasAttribute('default-expand-all'),
      expandRowKeys: this.getAttribute('expand-row-keys') ? JSON.parse(this.getAttribute('expand-row-keys')!) : [],
      defaultSort: this.getAttribute('default-sort') ? JSON.parse(this.getAttribute('default-sort')!) : undefined,
      tooltipEffect: (this.getAttribute('tooltip-effect') as TableProps['tooltipEffect']) || 'dark',
      showSummary: this.hasAttribute('show-summary'),
      sumText: this.getAttribute('sum-text') || '合计',
      summaryMethod: undefined,
      spanMethod: undefined,
      selectOnIndeterminate: this.hasAttribute('select-on-indeterminate'),
      indent: this.getAttribute('indent') ? parseInt(this.getAttribute('indent')!) : 16,
      lazy: this.hasAttribute('lazy'),
      load: undefined,
      treeProps: this.getAttribute('tree-props') ? JSON.parse(this.getAttribute('tree-props')!) : undefined,
      tableLayout: (this.getAttribute('table-layout') as TableProps['tableLayout']) || 'auto',
      scrollbarAlwaysOn: this.hasAttribute('scrollbar-always-on'),
      flexible: this.hasAttribute('flexible')
    };
    this.initExpandedRows();
  }

  /** 根据 default-expand-all / expand-row-keys 初始化展开行 */
  private initExpandedRows(): void {
    if (this.tableProps.defaultExpandAll) {
      this.expandedRows = this.tableProps.data.map((row) => this.getRowKey(row));
      return;
    }
    this.expandedRows = this.tableProps.expandRowKeys ? [...this.tableProps.expandRowKeys] : [];
  }

  protected render(): void {
    // 应用默认排序（仅首次渲染）
    if (!this.defaultSortApplied) {
      this.defaultSortApplied = true;
      const defaultSort = this.tableProps.defaultSort as
        | { prop?: string; order?: 'ascending' | 'descending' | null }
        | undefined;
      if (defaultSort?.prop && defaultSort.order) {
        this.sortState = { prop: defaultSort.prop, order: defaultSort.order };
        this.sortData();
      }
    }

    // 获取列配置
    this.updateColumns();
    
    // 如果没有列配置，延迟渲染
    if (this.columns.length === 0) {
      setTimeout(() => this.render(), 0);
      return;
    }
    
    // 清空并重新渲染
    this.shadow.innerHTML = '';
    
    // 注入样式
    this.injectStyles(tableStyles);
    
    // 创建表格容器
    const tableContainer = this.createElement('div', { class: 'ew-table__container' });
    
    // 创建表格元素
    const tableStyle = this.hasAttribute('table-layout')
      ? `table-layout: ${this.tableProps.tableLayout};`
      : '';
    const table = this.createElement('table', { 
      class: this.getTableClasses(),
      cellspacing: '0',
      cellpadding: '0',
      style: tableStyle
    });
    
    // 渲染表头
    if (this.tableProps.showHeader) {
      const thead = this.renderHeader();
      table.appendChild(thead);
    }
    
    // 渲染表体
    const tbody = this.renderBody();
    table.appendChild(tbody);
    
    // 渲染汇总行
    if (this.tableProps.showSummary) {
      const tfoot = this.renderSummary();
      table.appendChild(tfoot);
    }
    
    tableContainer.appendChild(table);
    
    // 添加插槽元素
    const slot = this.createElement('slot');
    tableContainer.appendChild(slot);
    
    // 添加表格容器
    this.shadow.appendChild(tableContainer);
  }

  private updateColumns(): void {
    // 从子组件获取列配置
    this.columns = [];
    const columnElements = this.querySelectorAll('ew-table-column');
    
    columnElements.forEach((columnElement: any) => {
      if (columnElement.getColumnProps) {
        this.columns.push(columnElement.getColumnProps());
      }
    });
    
    // 如果没有子组件，使用props中的columns
    if (this.columns.length === 0 && this.tableProps.columns) {
      this.columns = this.tableProps.columns;
    }
  }

  private renderHeader(): HTMLTableSectionElement {
    const thead = this.createElement('thead') as HTMLTableSectionElement;
    const headerRow = this.createElement('tr', {
      class: this.stringifyClassName(this.tableProps.headerRowClassName, [undefined, 0]),
      style: this.stringifyStyle(this.tableProps.headerRowStyle, [undefined, 0])
    });
    
    this.columns.forEach((column, index) => {
      const th = this.createElement('th', {
        class: this.getHeaderCellClasses(column, index),
        style: this.getHeaderCellStyle(column, index)
      });
      
      // 选择列
      if (column.type === 'selection') {
        const checkbox = this.createElement('ew-checkbox', {
          class: 'ew-table__checkbox ew-table__checkbox--header',
          ...(this.isAllSelected() ? { 'model-value': 'true' } : {}),
          ...(this.isIndeterminate() ? { indeterminate: '' } : {})
        });
        checkbox.addEventListener('change', this.handleSelectAll.bind(this));
        th.appendChild(checkbox);
      }
      // 序号列
      else if (column.type === 'index') {
        const indexSpan = this.createElement('span', { class: 'ew-table__index' });
        indexSpan.textContent = column.label || '#';
        th.appendChild(indexSpan);
      }
      // 展开列
      else if (column.type === 'expand') {
        th.textContent = '';
      }
      // 普通列
      else {
        th.textContent = column.label || '';
        
        // 添加排序功能
        if (column.sortable) {
          const sortIcon = this.createElement('span', { class: 'ew-table__sort-icon' });
          sortIcon.innerHTML = this.getSortIcon(column.prop || '');
          sortIcon.addEventListener('click', () => this.handleSort(column));
          th.appendChild(sortIcon);
        }
      }
      
      headerRow.appendChild(th);
    });
    
    thead.appendChild(headerRow);
    return thead;
  }

  private renderBody(): HTMLTableSectionElement {
    const tbody = this.createElement('tbody') as HTMLTableSectionElement;
    
    if (this.tableProps.data.length === 0) {
      const emptyRow = this.createElement('tr');
      const emptyCell = this.createElement('td', {
        colspan: this.columns.length.toString(),
        class: 'ew-table__empty'
      });
      emptyCell.innerHTML = `
        <div class="ew-table__empty-icon">📋</div>
        <div class="ew-table__empty-text">${this.tableProps.emptyText}</div>
      `;
      emptyRow.appendChild(emptyCell);
      tbody.appendChild(emptyRow);
    } else {
      this.tableProps.data.forEach((row, rowIndex) => {
        const tr = this.createElement('tr', {
          class: this.getRowClasses(row, rowIndex),
          style: this.getRowStyle(row, rowIndex)
        });
        
        this.columns.forEach((column, columnIndex) => {
          const td = this.createElement('td', {
            class: this.getCellClasses(row, column, rowIndex, columnIndex),
            style: this.getCellStyle(row, column, rowIndex, columnIndex)
          });
          
          // 选择列
          if (column.type === 'selection') {
            const checkbox = this.createElement('ew-checkbox', {
              class: 'ew-table__checkbox ew-table__checkbox--row',
              ...(this.isRowSelected(row) ? { 'model-value': 'true' } : {})
            });
            checkbox.addEventListener('change', (event) => this.handleSelectRow(row, event));
            td.appendChild(checkbox);
          }
          // 序号列
          else if (column.type === 'index') {
            const indexSpan = this.createElement('span', { class: 'ew-table__index' });
            indexSpan.textContent = (rowIndex + 1).toString();
            td.appendChild(indexSpan);
          }
          // 展开列
          else if (column.type === 'expand') {
            const expandIcon = this.createElement('span', {
              class: `ew-table__expand-icon ${this.isRowExpanded(row) ? 'ew-table__expand-icon--expanded' : ''}`
            });
            expandIcon.innerHTML = ChevronRightIcon({ size: '14px' });
            expandIcon.addEventListener('click', () => this.handleExpandRow(row));
            td.appendChild(expandIcon);
          }
          // 普通列
          else {
            const cellValue = this.getCellValue(row, column);
            td.textContent = cellValue;
            if (column.showOverflowTooltip) {
              td.setAttribute('title', cellValue);
            }
          }
          
          tr.appendChild(td);
        });
        
        tbody.appendChild(tr);
      });
    }
    
    return tbody;
  }

  private renderSummary(): HTMLTableSectionElement {
    const tfoot = this.createElement('tfoot') as HTMLTableSectionElement;
    const summaryRow = this.createElement('tr');
    
    this.columns.forEach((_column, index) => {
      const td = this.createElement('td');
      
      if (index === 0) {
        td.textContent = this.tableProps.sumText || '合计';
      } else if (this.summaryMethodFn) {
        const summaryData = this.summaryMethodFn({
          columns: this.columns,
          data: this.tableProps.data
        });
        td.textContent = summaryData[index] || '';
      }
      
      summaryRow.appendChild(td);
    });
    
    tfoot.appendChild(summaryRow);
    return tfoot;
  }

  private getTableClasses(): string {
    const classes = ['ew-table'];
    
    if (this.tableProps.border) classes.push('ew-table--border');
    if (this.tableProps.stripe) classes.push('ew-table--stripe');
    if (this.tableProps.size && this.tableProps.size !== 'medium') {
      classes.push(`ew-table--${this.tableProps.size}`);
    }
    if (this.tableProps.fit) classes.push('ew-table--fit');
    
    return classes.join(' ');
  }

  private getHeaderCellClasses(column: TableColumn, index: number): string {
    const classes = [];
    
    if (column.headerAlign) {
      classes.push(`ew-table__cell--${column.headerAlign}`);
    }
    const fixedClass = this.getFixedClass(column);
    if (fixedClass) classes.push(fixedClass);
    if (column.className) {
      classes.push(column.className);
    }
    if (column.labelClassName) {
      classes.push(column.labelClassName);
    }
    const headerCellClassName = this.stringifyClassName(
      this.tableProps.headerCellClassName,
      [undefined, column, -1, index]
    );
    if (headerCellClassName) classes.push(headerCellClassName);
    
    return classes.join(' ');
  }

  private getHeaderCellStyle(column: TableColumn, index: number): string {
    const styles: string[] = [];
    
    if (column.width) {
      styles.push(`width: ${column.width}px`);
    } else if (column.type === 'selection') {
      styles.push('width: 50px');
    } else if (column.type === 'index') {
      styles.push('width: 60px');
    } else {
      // 为普通列设置默认宽度
      styles.push('width: 120px');
    }
    
    if (column.minWidth) {
      styles.push(`min-width: ${column.minWidth}px`);
    }
    this.appendFixedStyle(styles, column, index);
    const headerCellStyle = this.stringifyStyle(
      this.tableProps.headerCellStyle,
      [undefined, column, -1, index]
    );
    if (headerCellStyle) styles.push(headerCellStyle);
    
    return styles.join('; ');
  }

  private getRowClasses(row: any, rowIndex: number): string {
    const classes = [];
    
    if (this.tableProps.highlightCurrentRow && this.isCurrentRow(row)) {
      classes.push('ew-table__row--current');
    }
    const rowClassName = this.stringifyClassName(this.tableProps.rowClassName, [row, rowIndex]);
    if (rowClassName) classes.push(rowClassName);
    
    return classes.join(' ');
  }

  private getRowStyle(row: any, rowIndex: number): string {
    return this.stringifyStyle(this.tableProps.rowStyle, [row, rowIndex]);
  }

  private getCellClasses(row: any, column: TableColumn, rowIndex: number, columnIndex: number): string {
    const classes = [];
    
    if (column.align) {
      classes.push(`ew-table__cell--${column.align}`);
    }
    const fixedClass = this.getFixedClass(column);
    if (fixedClass) classes.push(fixedClass);
    if (this.tableProps.cellClassName) {
      if (typeof this.tableProps.cellClassName === 'function') {
        classes.push(this.tableProps.cellClassName(row, column, rowIndex, columnIndex));
      } else {
        classes.push(this.tableProps.cellClassName);
      }
    }
    
    return classes.join(' ');
  }

  private getCellStyle(row: any, column: TableColumn, rowIndex: number, columnIndex: number): string {
    const styles: string[] = [];
    
    // 设置列宽度，确保与表头对齐
    if (column.width) {
      styles.push(`width: ${column.width}px`);
    } else if (column.type === 'selection') {
      styles.push('width: 50px');
    } else if (column.type === 'index') {
      styles.push('width: 60px');
    } else {
      // 为普通列设置默认宽度
      styles.push('width: 120px');
    }
    
    if (column.minWidth) {
      styles.push(`min-width: ${column.minWidth}px`);
    }

    this.appendFixedStyle(styles, column, columnIndex);
    
    if (this.tableProps.cellStyle) {
      if (typeof this.tableProps.cellStyle === 'function') {
        const style = this.tableProps.cellStyle(row, column, rowIndex, columnIndex);
        Object.entries(style).forEach(([key, value]) => styles.push(`${key}: ${value}`));
      } else {
        Object.entries(this.tableProps.cellStyle).forEach(([key, value]) => styles.push(`${key}: ${value}`));
      }
    }
    
    return styles.join('; ');
  }

  /** 拼接类名，兼容字符串与函数两种写法 */
  private stringifyClassName(
    className?: string | ((...args: any[]) => string),
    args: any[] = []
  ): string {
    if (!className) return '';
    return typeof className === 'function' ? className(...args) : className;
  }

  /** 将样式对象或返回样式对象的函数拼接为行内样式 */
  private stringifyStyle(
    style?: object | ((...args: any[]) => object),
    args: any[] = []
  ): string {
    if (!style) return '';
    const value = typeof style === 'function' ? style(...args) : style;
    if (!value) return '';
    return Object.entries(value)
      .map(([key, val]) => `${key}: ${val}`)
      .join('; ');
  }

  /** 固定列的类名 */
  private getFixedClass(column: TableColumn): string {
    if (!column.fixed) return '';
    const direction = column.fixed === true ? 'left' : column.fixed;
    return `ew-table__cell--fixed-${direction}`;
  }

  /** 追加固定列的粘性定位样式，偏移量由相邻固定列宽度累加得到 */
  private appendFixedStyle(styles: string[], column: TableColumn, columnIndex: number): void {
    if (!column.fixed) return;
    const direction = column.fixed === true ? 'left' : column.fixed;
    const offset = this.getFixedOffset(direction, columnIndex);
    styles.push('position: sticky', `${direction}: ${offset}px`, 'z-index: 2');
  }

  private getFixedOffset(direction: 'left' | 'right', columnIndex: number): number {
    const getWidth = (col: TableColumn): number => {
      const width = Number(col.width);
      return Number.isFinite(width) && width > 0 ? width : 120;
    };

    let offset = 0;
    if (direction === 'left') {
      for (let i = 0; i < columnIndex; i++) {
        const col = this.columns[i];
        if (col && (col.fixed === true || col.fixed === 'left')) {
          offset += getWidth(col);
        }
      }
    } else {
      for (let i = this.columns.length - 1; i > columnIndex; i--) {
        const col = this.columns[i];
        if (col && (col.fixed === true || col.fixed === 'right')) {
          offset += getWidth(col);
        }
      }
    }
    return offset;
  }

  private getCellValue(row: any, column: TableColumn): string {
    let value = '';
    
    if (column.prop) {
      value = this.getNestedValue(row, column.prop);
    }
    
    if (column.formatter) {
      value = column.formatter(row, column, value, this.tableProps.data.indexOf(row));
    }
    
    return value?.toString() || '';
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  private getSortIcon(prop: string): string {
    if (this.sortState.prop !== prop) {
      return '↕';
    }
    switch (this.sortState.order) {
      case 'ascending': return '↑';
      case 'descending': return '↓';
      default: return '↕';
    }
  }

  private handleSort(column: TableColumn): void {
    if (!column.sortable) return;
    
    const prop = column.prop || '';
    const sortOrders: ('ascending' | 'descending' | null)[] = column.sortOrders?.length
      ? column.sortOrders
      : ['ascending', 'descending', null];

    let order: 'ascending' | 'descending' | null = sortOrders[0] ?? null;
    if (this.sortState.prop === prop) {
      const currentIndex = sortOrders.indexOf(this.sortState.order);
      order = sortOrders[(currentIndex + 1) % sortOrders.length] ?? null;
    }
    
    this.sortState = { prop, order };
    this.sortData();
    this.render();
    
    this.dispatchCustomEvent('sort-change', { prop, order });
  }

  /** 根据 sort-by 配置获取排序值 */
  private getSortValue(row: any, column: TableColumn | undefined, prop: string): any {
    const sortBy = column?.sortBy;
    if (Array.isArray(sortBy)) {
      return sortBy.map((key) => this.getNestedValue(row, key)).join('\u0000');
    }
    if (typeof sortBy === 'function') {
      return sortBy(row, this.tableProps.data.indexOf(row));
    }
    if (typeof sortBy === 'string' && sortBy) {
      return this.getNestedValue(row, sortBy);
    }
    return this.getNestedValue(row, prop);
  }

  private sortData(): void {
    if (!this.sortState.order || !this.sortState.prop) return;
    const column = this.columns.find((item) => item.prop === this.sortState.prop);
    
    this.tableProps.data.sort((a, b) => {
      const aValue = this.getSortValue(a, column, this.sortState.prop);
      const bValue = this.getSortValue(b, column, this.sortState.prop);
      
      if (aValue === bValue) return 0;
      if (this.sortState.order === 'ascending') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }

  private handleSelectAll(event: Event): void {
    // 从事件详情中获取选中状态
    const isChecked = (event as CustomEvent).detail;
    
    if (isChecked) {
      this.selectedRows = [...this.tableProps.data];
    } else {
      this.selectedRows = [];
    }
    
    // 更新所有行复选框状态
    this.updateRowCheckboxes();
    
    this.dispatchCustomEvent('selection-change', this.selectedRows);
  }

  private handleSelectRow(row: any, event?: Event): void {
    // 从事件详情中获取选中状态
    const shouldSelect = (event as CustomEvent).detail;
    
    const index = this.selectedRows.findIndex(selectedRow => 
      this.getRowKey(selectedRow) === this.getRowKey(row)
    );
    
    if (shouldSelect && index === -1) {
      this.selectedRows.push(row);
    } else if (!shouldSelect && index > -1) {
      this.selectedRows.splice(index, 1);
    }
    
    // 更新表头复选框状态
    this.updateHeaderCheckbox();
    
    this.dispatchCustomEvent('selection-change', this.selectedRows);
  }

  private handleExpandRow(row: any): void {
    const rowKey = this.getRowKey(row);
    const index = this.expandedRows.findIndex(key => key === rowKey);
    
    if (index > -1) {
      this.expandedRows.splice(index, 1);
    } else {
      this.expandedRows.push(rowKey);
    }
    
    this.render();
    this.dispatchCustomEvent('expand-change', { row, expanded: index === -1 });
  }

  private isAllSelected(): boolean {
    return this.tableProps.data.length > 0 && this.selectedRows.length === this.tableProps.data.length;
  }

  private isIndeterminate(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.length < this.tableProps.data.length;
  }

  private isRowSelected(row: any): boolean {
    return this.selectedRows.some(selectedRow => 
      this.getRowKey(selectedRow) === this.getRowKey(row)
    );
  }

  private updateHeaderCheckbox(): void {
    const headerCheckbox = this.shadow.querySelector('.ew-table__checkbox--header') as any;
    if (headerCheckbox) {
      if (this.isAllSelected()) {
        headerCheckbox.setAttribute('model-value', 'true');
        headerCheckbox.removeAttribute('indeterminate');
      } else if (this.isIndeterminate()) {
        headerCheckbox.removeAttribute('model-value');
        headerCheckbox.setAttribute('indeterminate', '');
      } else {
        headerCheckbox.removeAttribute('model-value');
        headerCheckbox.removeAttribute('indeterminate');
      }
    }
  }

  private updateRowCheckboxes(): void {
    const rowCheckboxes = this.shadow.querySelectorAll('.ew-table__checkbox--row') as NodeListOf<any>;
    rowCheckboxes.forEach((checkbox, index) => {
      const row = this.tableProps.data[index];
      if (row) {
        if (this.isRowSelected(row)) {
          checkbox.setAttribute('model-value', 'true');
        } else {
          checkbox.removeAttribute('model-value');
        }
      }
    });
  }

  private isRowExpanded(row: any): boolean {
    return this.expandedRows.includes(this.getRowKey(row));
  }

  private isCurrentRow(row: any): boolean {
    return String(this.getRowKey(row)) === String(this.tableProps.currentRowKey);
  }

  private getRowKey(row: any): string | number {
    if (typeof this.tableProps.rowKey === 'function') {
      return this.tableProps.rowKey(row);
    }
    return row[this.tableProps.rowKey as string] || row.id || row;
  }

  // 公共方法
  public setData(data: any[]): void {
    this.tableProps.data = data;
    this.render();
  }

  public getData(): any[] {
    return this.tableProps.data;
  }

  public setColumns(columns: TableColumn[]): void {
    this.tableProps.columns = columns;
    this.columns = columns;
    this.render();
  }

  public getColumns(): TableColumn[] {
    return this.columns;
  }

  /** 自定义合计行数据，对应文档中的 summary-method */
  public set summaryMethod(method: ((param: { columns: TableColumn[]; data: any[] }) => any[]) | undefined) {
    this.summaryMethodFn = method;
    this.render();
  }

  public get summaryMethod(): ((param: { columns: TableColumn[]; data: any[] }) => any[]) | undefined {
    return this.summaryMethodFn;
  }

  public getSelectedRows(): any[] {
    return this.selectedRows;
  }

  public clearSelection(): void {
    this.selectedRows = [];
    this.render();
  }

  public toggleRowSelection(row: any, selected?: boolean): void {
    const index = this.selectedRows.findIndex(selectedRow => 
      this.getRowKey(selectedRow) === this.getRowKey(row)
    );
    
    if (selected === undefined) {
      selected = index === -1;
    }
    
    if (selected && index === -1) {
      this.selectedRows.push(row);
    } else if (!selected && index > -1) {
      this.selectedRows.splice(index, 1);
    }
    
    this.render();
  }

  public toggleAllSelection(): void {
    if (this.selectedRows.length === this.tableProps.data.length) {
      this.clearSelection();
    } else {
      this.selectedRows = [...this.tableProps.data];
    }
    
    this.render();
  }

  connectedCallback(): void {
    // 重新连接时数据会重新解析，需要重新应用默认排序
    this.defaultSortApplied = false;
    super.connectedCallback();
  }

  static get observedAttributes(): string[] {
    return [
      'data',
      'columns',
      'stripe',
      'border',
      'size',
      'fit',
      'show-header',
      'highlight-current-row',
      'current-row-key',
      'row-class-name',
      'row-style',
      'cell-class-name',
      'cell-style',
      'header-row-class-name',
      'header-row-style',
      'header-cell-class-name',
      'header-cell-style',
      'row-key',
      'empty-text',
      'default-expand-all',
      'expand-row-keys',
      'default-sort',
      'tooltip-effect',
      'show-summary',
      'sum-text',
      'summary-method',
      'span-method',
      'select-on-indeterminate',
      'indent',
      'lazy',
      'load',
      'tree-props',
      'table-layout',
      'scrollbar-always-on',
      'flexible'
    ];
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue !== newValue) {
      // data / default-sort 变化后需要重新应用默认排序
      if (name === 'data' || name === 'default-sort') {
        this.defaultSortApplied = false;
      }
      this.initProps();
      this.render();
    }
  }
}

// 注册组件
customElements.define('ew-table', EwTable); 
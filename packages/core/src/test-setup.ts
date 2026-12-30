// 测试设置文件
import { beforeAll } from 'vitest';

// 导入所有组件以确保它们被注册
import './components/ew-button';
import './components/ew-checkbox';
import './components/ew-checkbox-button';
import './components/ew-input';
import './components/ew-input-number';
import './components/ew-modal';
import './components/ew-radio';
import './components/ew-radio-button';
import './components/ew-radio-group';
import './components/ew-table';
import './components/ew-checkbox/ew-checkbox-group';
import './components/ew-container';
import './components/ew-container/ew-header';
import './components/ew-container/ew-aside';
import './components/ew-container/ew-main';
import './components/ew-container/ew-footer';
import './components/ew-row';
import './components/ew-col';
import './components/ew-link';
import './components/ew-icon';
import './components/ew-text';
import './components/ew-scrollbar';
import './components/ew-space';
import './components/ew-space/ew-space-item';
import './components/ew-splitter';
import './components/ew-splitter/ew-splitter-pane';
import './components/ew-select';
import './components/ew-select/ew-select-option';
import './components/ew-select/ew-select-option-group';
import './components/ew-tooltip';
import './components/ew-alert';
import './components/ew-switch';
import './components/ew-tag';
import './components/ew-card';
import './components/ew-divider';
import './components/ew-progress';
import './components/ew-badge';
import './components/ew-avatar';
import './components/ew-empty';
import './components/ew-skeleton';
import './components/ew-result';
import './components/ew-loading';
import './components/ew-pagination';
import './components/ew-form';
import './components/ew-form/ew-form-item';

// 模拟浏览器环境
beforeAll(() => {
  // 设置全局变量
  global.CustomEvent = class CustomEvent extends Event {
    detail: any;
    constructor(type: string, options?: any) {
      super(type, options);
      this.detail = options?.detail;
    }
  } as any;
}); 
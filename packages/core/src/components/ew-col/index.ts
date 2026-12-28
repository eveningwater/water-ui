import { BaseComponent } from '../../utils/base-component';
import { ColProps } from '../../types';
import { colStyles } from './style';

export class EwCol extends BaseComponent {
  private colProps: ColProps = {};

  protected initProps(): void {
    super.initProps();
    this.colProps = {
      span: this.parseNumber(this.getAttribute('span')) ?? 24,
      offset: this.parseNumber(this.getAttribute('offset')),
      push: this.parseNumber(this.getAttribute('push')),
      pull: this.parseNumber(this.getAttribute('pull')),
      xs: this.parseResponsiveValue(this.getAttribute('xs')),
      sm: this.parseResponsiveValue(this.getAttribute('sm')),
      md: this.parseResponsiveValue(this.getAttribute('md')),
      lg: this.parseResponsiveValue(this.getAttribute('lg')),
      xl: this.parseResponsiveValue(this.getAttribute('xl')),
      tag: this.getAttribute('tag') || 'div'
    };
  }

  protected render(): void {
    const { tag } = this.colProps;

    // 清空并重新渲染
    this.shadow.innerHTML = '';

    // 注入样式
    this.injectStyles(colStyles);

    // 将 CSS 类应用到组件本身
    this.className = this.getColClasses();

    // 创建列元素（间距变量由父级 ew-row 继承而来）
    const col = this.createElement(tag || 'div', {
      class: 'ew-col'
    });

    // 添加插槽内容
    const slot = this.createElement('slot');
    col.appendChild(slot);

    // 添加列元素
    this.shadow.appendChild(col);
  }

  private parseNumber(value: string | null): number | undefined {
    if (value === null || value === '') return undefined;

    const parsed = parseInt(value);
    return Number.isNaN(parsed) ? undefined : parsed;
  }

  private parseResponsiveValue(value: string | null): number | object | undefined {
    if (value === null || value === '') return undefined;

    // 如果是纯数字，直接返回数字
    if (/^\d+$/.test(value)) {
      return parseInt(value);
    }

    // 如果是对象格式，尝试解析
    try {
      return JSON.parse(value);
    } catch {
      return undefined;
    }
  }

  private appendResponsiveClasses(classes: string[], prefix: string, value?: number | object): void {
    if (value === undefined) return;

    if (typeof value === 'number') {
      classes.push(`ew-col-${prefix}-${value}`);
      return;
    }

    // 对象格式：span 生成栅格类，其余（offset / push / pull）生成对应后缀类
    Object.entries(value).forEach(([key, item]) => {
      if (typeof item !== 'number') return;
      classes.push(key === 'span' ? `ew-col-${prefix}-${item}` : `ew-col-${prefix}-${key}-${item}`);
    });
  }

  private getColClasses(): string {
    const { span, offset, push, pull, xs, sm, md, lg, xl } = this.colProps;
    const classes = ['ew-col'];

    // 基础栅格类
    if (span !== undefined) {
      classes.push(`ew-col-${span}`);
    }

    // 偏移类
    if (offset !== undefined) {
      classes.push(`ew-col-offset-${offset}`);
    }

    // 推拉类
    if (push !== undefined) {
      classes.push(`ew-col-push-${push}`);
    }

    if (pull !== undefined) {
      classes.push(`ew-col-pull-${pull}`);
    }

    // 响应式类
    this.appendResponsiveClasses(classes, 'xs', xs);
    this.appendResponsiveClasses(classes, 'sm', sm);
    this.appendResponsiveClasses(classes, 'md', md);
    this.appendResponsiveClasses(classes, 'lg', lg);
    this.appendResponsiveClasses(classes, 'xl', xl);

    return classes.join(' ');
  }

  static get observedAttributes(): string[] {
    return ['span', 'offset', 'push', 'pull', 'xs', 'sm', 'md', 'lg', 'xl', 'tag'];
  }
}

// 注册组件
customElements.define('ew-col', EwCol);
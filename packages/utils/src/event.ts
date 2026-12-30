/**
 * 事件工具函数
 */

/**
 * 防抖函数
 * @param func 要防抖的函数
 * @param wait 等待时间（毫秒）
 * @param immediate 是否立即执行
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate = false
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    
    const callNow = immediate && !timeout;
    
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    
    if (callNow) func(...args);
  };
}

/**
 * 节流函数
 * @param func 要节流的函数
 * @param limit 限制时间（毫秒）
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * 事件委托
 * @param element 父元素
 * @param selector 子元素选择器
 * @param event 事件类型
 * @param handler 事件处理函数
 */
export function delegate(
  element: Element,
  selector: string,
  event: string,
  handler: (event: Event, target: Element) => void
): void {
  element.addEventListener(event, (e) => {
    const target = e.target as Element;
    if (target.matches(selector)) {
      handler(e, target);
    }
  });
}

/** 合法标识符，可作为 new Function 的参数名 */
const IDENTIFIER_PATTERN = /^[A-Za-z_$][\w$]*$/;

/** 不能作为参数名的保留字 */
const RESERVED_WORDS = new Set([
  'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default',
  'delete', 'do', 'else', 'enum', 'export', 'extends', 'false', 'finally', 'for',
  'function', 'if', 'import', 'in', 'instanceof', 'new', 'null', 'return', 'super',
  'switch', 'this', 'throw', 'true', 'try', 'typeof', 'var', 'void', 'while', 'with',
  'yield', 'let', 'static', 'await', 'implements', 'interface', 'package', 'private',
  'protected', 'public', 'arguments', 'eval'
]);

/** 全局对象本身在 new Function 里可直接访问，不需要再作为参数注入 */
const isGlobalContext = (context: any): boolean =>
  context === globalThis || (typeof window !== 'undefined' && context === window);

/**
 * 把 context 的自有属性作为参数注入，内联代码里可以直接引用上下文变量。
 * 优先按表达式求值（平时写的多是 `a + b` 这类片段），表达式不合法时回退为语句执行。
 */
function runInlineCode(code: string, context: any, event?: Event): any {
  const scope = context ?? (typeof window !== 'undefined' ? window : globalThis);
  const keys = isGlobalContext(scope)
    ? []
    : Object.keys(scope).filter(
        (key) => key !== 'event' && IDENTIFIER_PATTERN.test(key) && !RESERVED_WORDS.has(key)
      );

  let func: Function;
  try {
    func = new Function(...keys, 'event', `return (${code})`);
  } catch {
    func = new Function(...keys, 'event', code);
  }

  return func.apply(scope, [...keys.map((key) => scope[key]), event]);
}

/**
 * 执行内联JavaScript代码
 * @param code JavaScript代码字符串
 * @param context 执行上下文（默认为window），其自有属性会注入为可用变量
 * @param event 事件对象（可选）
 * @returns 执行结果，出错时返回 undefined
 */
export function executeInlineCode(
  code: string,
  context?: any,
  event?: Event
): any {
  try {
    return runInlineCode(code, context, event);
  } catch (error) {
    console.error('Error executing inline code:', error);
    console.error('Code:', code);
    return undefined;
  }
}

/**
 * 安全地执行内联JavaScript代码（带错误处理）
 * @param code JavaScript代码字符串
 * @param context 执行上下文（默认为window）
 * @param event 事件对象（可选）
 * @param errorHandler 错误处理函数（可选）
 * @returns 执行结果
 */
export function safeExecuteInlineCode(
  code: string,
  context?: any,
  event?: Event,
  errorHandler?: (error: Error, code: string) => void
): any {
  try {
    return runInlineCode(code, context, event);
  } catch (error) {
    const errorObj = error instanceof Error ? error : new Error(String(error));
    if (errorHandler) {
      errorHandler(errorObj, code);
    } else {
      console.error('Error executing inline code:', errorObj);
      console.error('Code:', code);
    }
    return undefined;
  }
} 
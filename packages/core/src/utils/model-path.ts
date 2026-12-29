/**
 * 表单字段路径工具
 * 支持 a.b.c 形式的多级路径，供 Form / FormItem 读写 model
 */

/** 按路径读取值 */
export function getByPath(source: any, path: string): any {
  if (!path) return source;

  return path.split('.').reduce((current, key) => {
    if (current === null || current === undefined) return undefined;
    return current[key];
  }, source);
}

/** 判断路径是否存在（用于区分「模型未设置」与「模型值为 undefined」） */
export function hasByPath(source: any, path: string): boolean {
  if (!path || source === null || typeof source !== 'object') return false;

  const keys = path.split('.');
  let current = source;

  for (const key of keys) {
    if (current === null || typeof current !== 'object' || !(key in current)) return false;
    current = current[key];
  }

  return true;
}

/** 按路径写入值，路径中的缺失层级会自动补成对象 */
export function setByPath(target: any, path: string, value: any): void {
  if (!target || !path) return;

  const keys = path.split('.');
  let current = target;

  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      current[key] = value;
      return;
    }

    if (current[key] === null || typeof current[key] !== 'object') {
      current[key] = {};
    }

    current = current[key];
  });
}

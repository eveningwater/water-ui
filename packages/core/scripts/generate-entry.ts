/**
 * 生成组件库入口文件
 *
 * 扫描 src/components 下所有通过 customElements.define 注册的组件，
 * 自动生成：
 *   - src/components/index.ts  组件类导出
 *   - src/index.ts             类型导出、工具导出、组件导出与自动注册
 *
 * 用法（通过 vite-node 直接运行 TS）：
 *   node_modules/.bin/vite-node scripts/generate-entry.ts           重新生成
 *   node_modules/.bin/vite-node scripts/generate-entry.ts --check   仅校验
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

interface ComponentInfo {
  /** 自定义元素标签名，如 ew-button */
  tagName: string;
  /** 组件类名，如 EwButton */
  className: string;
  /** 相对 components 目录的导入路径，如 ./ew-button */
  importPath: string;
}

interface UtilExports {
  /** 运行时导出（const / function / class） */
  values: string[];
  /** 类型导出（type / interface） */
  types: string[];
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const workspaceRoot = resolve(scriptDir, '../../..');
const srcDir = resolve(scriptDir, '../src');
const componentsDir = join(srcDir, 'components');
const typesFile = join(srcDir, 'types/index.ts');
const positionFile = join(srcDir, 'utils/position.ts');
const componentsEntry = join(componentsDir, 'index.ts');
const rootEntry = join(srcDir, 'index.ts');
const checkOnly = process.argv.includes('--check');
const HEADER = '// 该文件由 scripts/generate-entry.ts 自动生成，请勿手动修改';

/** 递归收集组件目录下的 index.ts（忽略测试目录） */
function collectComponentFiles(dir: string): string[] {
  const files: string[] = [];

  for (const name of readdirSync(dir).sort()) {
    const fullPath = join(dir, name);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      if (name === '__tests__') continue;
      files.push(...collectComponentFiles(fullPath));
      continue;
    }

    if (name === 'index.ts' && fullPath !== componentsEntry) {
      files.push(fullPath);
    }
  }

  return files;
}

/** 从组件源码中解析标签名与类名 */
function parseComponents(): ComponentInfo[] {
  const components: ComponentInfo[] = [];
  const defineRe = /customElements\.define\(\s*['"]([\w-]+)['"]\s*,\s*([\w$]+)\s*\)/g;

  for (const file of collectComponentFiles(componentsDir)) {
    const source = readFileSync(file, 'utf8');
    let match: RegExpExecArray | null;

    while ((match = defineRe.exec(source))) {
      const [, tagName, className] = match;
      const importPath = './' + relative(componentsDir, dirname(file)).split(sep).join('/');

      components.push({ tagName, className, importPath });
    }
  }

  components.sort((a, b) => a.tagName.localeCompare(b.tagName));
  return components;
}

/** 解析源文件导出的类型声明（interface / type） */
function parseTypeExports(file: string): string[] {
  if (!existsSync(file)) return [];

  const source = readFileSync(file, 'utf8');
  const names: string[] = [];
  const reg = /^export\s+(?:interface|type)\s+([\w$]+)/gm;
  let match: RegExpExecArray | null;

  while ((match = reg.exec(source))) {
    names.push(match[1]);
  }

  return names;
}

/** 解析源文件导出的值（const / function / class）与类型 */
function parseUtilExports(file: string): UtilExports {
  const source = readFileSync(file, 'utf8');
  const values: string[] = [];
  const types: string[] = [];
  const valueRe = /^export\s+(?:const|function|class)\s+([\w$]+)/gm;
  const typeRe = /^export\s+(?:type|interface)\s+([\w$]+)/gm;
  let match: RegExpExecArray | null;

  while ((match = valueRe.exec(source))) {
    values.push(match[1]);
  }
  while ((match = typeRe.exec(source))) {
    types.push(match[1]);
  }

  return { values, types };
}

/** 按行宽折行输出标识符列表 */
function formatNames(names: string[], indent = '  ', maxLength = 96): string {
  const lines: string[] = [];
  let line = indent;

  names.forEach((name, index) => {
    const segment = `${name}${index === names.length - 1 ? '' : ','}`;

    if (line !== indent && line.length + segment.length + 1 > maxLength) {
      lines.push(line.trimEnd());
      line = indent;
    }

    line += `${segment} `;
  });

  if (line.trim()) lines.push(line.trimEnd());
  return lines.join('\n');
}

function generateComponentsEntry(components: ComponentInfo[]): string {
  const lines = [
    HEADER,
    '',
    '// 导出所有组件',
    ...components.map(
      ({ className, importPath }) => `export { ${className} } from '${importPath}';`
    )
  ];

  return `${lines.join('\n')}\n`;
}

function generateRootEntry(components: ComponentInfo[]): string {
  const typeNames = parseTypeExports(typesFile);
  const { values, types } = parseUtilExports(positionFile);
  const importNames = components.map(({ className }) => className);

  const lines = [
    HEADER,
    '',
    '// 导出所有组件',
    "export * from './components';",
    '',
    '// 导出类型定义',
    'export type {',
    formatNames(typeNames),
    "} from './types';",
    '',
    '// 导出基础组件类',
    "export { BaseComponent } from './utils/base-component';",
    '',
    '// 导出浮层定位工具（Tooltip / Select / DatePicker 等可复用）',
    'export {',
    formatNames(values),
    "} from './utils/position';",
    'export type {',
    formatNames(types),
    "} from './utils/position';",
    '',
    '// 自动注册所有组件',
    ...components.map(
      ({ importPath }) => `import './components/${importPath.replace(/^\.\//, '')}';`
    ),
    '',
    '// 确保所有组件都已注册',
    'import {',
    formatNames(importNames),
    "} from './components';",
    '',
    '// 手动注册组件（以防自动注册失败）',
    'const components = [',
    ...components.map(
      ({ tagName, className }, index) =>
        `  { name: '${tagName}', component: ${className} }${index === components.length - 1 ? '' : ','}`
    ),
    '];',
    '',
    'components.forEach(({ name, component }) => {',
    '  if (!customElements.get(name)) {',
    '    customElements.define(name, component);',
    '  }',
    '});',
    '',
    '// 默认导出',
    'export default {',
    '  install: () => {',
    '    // 组件已经通过 import 自动注册',
    "    console.log('Water UI components registered successfully!');",
    '  }',
    '};',
    ''
  ];

  return lines.join('\n');
}

const components = parseComponents();

if (components.length === 0) {
  console.error('未找到任何组件，请检查 customElements.define 的写法');
  process.exit(1);
}

const outputs = [
  { file: componentsEntry, content: generateComponentsEntry(components) },
  { file: rootEntry, content: generateRootEntry(components) }
];

if (checkOnly) {
  const stale = outputs.filter(
    ({ file, content }) => !existsSync(file) || readFileSync(file, 'utf8') !== content
  );

  if (stale.length > 0) {
    console.error('以下入口文件与组件不一致，请执行 pnpm gen:index 重新生成：');
    stale.forEach(({ file }) => console.error(`  - ${relative(workspaceRoot, file)}`));
    process.exit(1);
  }

  console.log(`入口文件已是最新（共 ${components.length} 个组件）`);
  process.exit(0);
}

outputs.forEach(({ file, content }) => writeFileSync(file, content, 'utf8'));
console.log(`已生成入口文件（共 ${components.length} 个组件）：`);
outputs.forEach(({ file }) => console.log(`  - ${relative(workspaceRoot, file)}`));

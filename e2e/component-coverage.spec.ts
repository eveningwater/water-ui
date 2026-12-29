import { test, expect } from '@playwright/test'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * 校验每个已注册组件都出现在 e2e 夹具中
 * 新增组件后若忘记补夹具，这里会直接失败并列出缺失标签
 */

const repoRoot = process.cwd()
const componentsDir = resolve(repoRoot, 'packages/core/src/components')
const e2eDir = resolve(repoRoot, 'e2e')
const coverageFile = resolve(e2eDir, 'component-coverage.spec.ts')

/** 递归收集目录下指定后缀的文件 */
function collectFiles(dir: string, extensions: string[]): string[] {
  const files: string[] = []

  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '__screenshots__' || name === 'test-results') continue

    const fullPath = join(dir, name)
    const stat = statSync(fullPath)

    if (stat.isDirectory()) {
      files.push(...collectFiles(fullPath, extensions))
      continue
    }

    if (extensions.some((extension) => name.endsWith(extension))) {
      files.push(fullPath)
    }
  }

  return files
}

/** 从组件源码中解析所有注册的自定义元素标签 */
function collectComponentTags(): string[] {
  const tags = new Set<string>()
  const defineRe = /customElements\.define\(\s*['"]([\w-]+)['"]/g

  for (const file of collectFiles(componentsDir, ['.ts'])) {
    const source = readFileSync(file, 'utf8')
    let match: RegExpExecArray | null

    while ((match = defineRe.exec(source))) {
      tags.add(match[1])
    }
  }

  return [...tags].sort()
}

/** 汇总 e2e 夹具与用例源码，用于判断组件是否被引用 */
function collectE2eSource(): string {
  return collectFiles(e2eDir, ['.ts', '.html'])
    .filter((file) => file !== coverageFile)
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n')
}

test.describe('e2e 组件覆盖', () => {
  test('每个已注册组件都应该出现在 e2e 夹具或用例中', () => {
    const tags = collectComponentTags()
    const source = collectE2eSource()

    expect(tags.length).toBeGreaterThan(0)

    const missing = tags.filter((tag) => {
      // 匹配 <ew-xxx ...> 或引号包裹的标签名，避免 ew-select 命中 ew-select-option
      const usageRe = new RegExp(`<${tag}[\\s>/]|['"\`]${tag}['"\`]`)
      return !usageRe.test(source)
    })

    expect(
      missing,
      `以下组件未出现在 e2e 中，请补充夹具或用例：${missing.join('、')}`
    ).toEqual([])
  })
})

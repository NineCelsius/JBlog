/**
 * @file import-netscape.ts
 * @description 解析浏览器导出的 Netscape Bookmark File (HTML) 格式
 * @author TixXin
 * @since 2026-04-15
 *
 * 格式说明：
 * - 根 <DL> 包含多个 <DT>
 * - <DT><H3>xxx</H3> 表示分类，紧跟一个子 <DL>
 * - <DT><A HREF="...">xxx</A> 表示书签，可选 ICON / ICON_URI 属性
 * - Chrome/Firefox/Edge 导出都兼容此格式
 */

import type { ImportPayload } from './types'
import { currentTranslate } from '~/utils/format'
import { requireImportText, tabValidationError, validateImportPayload } from './validation'

/** 一条 <A> 的解析结果：书签草稿、无法保存、或无地址（忽略） */
type AnchorResult = ImportPayload['bookmarks'][number] | 'skipped' | null

/**
 * 浏览器导出的书签里常混有内部页（chrome://apps、about:blank、file:// 等）和带账号密码的地址。
 * 这些地址在本站无法保存，逐条跳过并计数，不让一条无效记录否掉整份文件。
 */
function isImportableUrl(href: string): boolean {
  try {
    const url = new URL(href)
    return (url.protocol === 'http:' || url.protocol === 'https:') && !url.username && !url.password
  } catch {
    return false
  }
}

function readAnchor(a: Element, categoryName: string): AnchorResult {
  const href = a.getAttribute('HREF') ?? a.getAttribute('href') ?? ''
  if (!href) return null
  if (!isImportableUrl(href)) return 'skipped'
  const icon = a.getAttribute('ICON') ?? a.getAttribute('icon') ?? undefined
  return {
    categoryName,
    name: a.textContent?.trim() || href,
    url: href,
    icon: icon?.startsWith('data:') ? icon : undefined,
  }
}

export function parseNetscapeBookmarks(html: string): ImportPayload {
  requireImportText(html)
  const t = currentTranslate()
  if (typeof window === 'undefined') {
    throw tabValidationError('netscapeBrowserOnly')
  }
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const root = doc.querySelector('DL')
  if (!root) throw tabValidationError('netscapeNoRoot', { tag: '<DL>' })

  const categories: ImportPayload['categories'] = []
  const bookmarks: ImportPayload['bookmarks'] = []
  const categoryNames = new Set<string>()
  /** 无法保存的地址（浏览器内部页、非 http(s)、带账号密码）条数 */
  let skipped = 0

  function ensureCategory(name: string): string {
    if (!categoryNames.has(name)) {
      categoryNames.add(name)
      categories.push({ name, icon: 'lucide:folder', color: '' })
    }
    return name
  }

  function walk(dl: Element, currentCategory: string) {
    // 直接子 DT 节点
    for (const child of Array.from(dl.children)) {
      if (child.tagName !== 'DT') continue
      const h3 = child.querySelector(':scope > H3')
      const a = child.querySelector(':scope > A')
      if (h3) {
        const name = h3.textContent?.trim() || t('misc.tab.netscape.untitledGroup')
        ensureCategory(name)
        const subDl = child.querySelector(':scope > DL')
        if (subDl) walk(subDl, name)
      } else if (a) {
        const entry = readAnchor(a, currentCategory)
        if (entry === 'skipped') skipped += 1
        else if (entry) bookmarks.push(entry)
      }
    }
  }

  // 默认分类：没被归入分组的顶层书签
  const fallbackCategory = t('misc.tab.netscape.importedGroup')
  ensureCategory(fallbackCategory)
  walk(root, fallbackCategory)

  const payload = { categories, bookmarks, skipped }
  validateImportPayload(payload)
  return payload
}

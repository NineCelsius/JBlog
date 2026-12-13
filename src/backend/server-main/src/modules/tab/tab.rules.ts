/**
 * @file tab.rules.ts
 * @description 标签页共享规则：书签地址白名单与导入上限，服务与导入实现共用同一份常量
 * @author TixXin
 * @since 2026-12-13
 */

/** 导入上限与前端 features/tab/validation.ts 对齐 */
export const IMPORT_LIMITS = { categories: 1000, bookmarks: 10000 } as const

/** 只接受不含账号密码的 http(s) 地址，浏览器内部页与 file/javascript 等一律拒绝 */
export function isWebUrl(value: string): boolean {
  try {
    const url = new URL(value)
    if (!['http:', 'https:'].includes(url.protocol)) return false
    return !url.username && !url.password
  } catch {
    return false
  }
}

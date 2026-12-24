/**
 * @file privacy-scopes.ts
 * @description 可单独设置访问保护的站内栏目；与前台主导航的内置模块键保持一致。
 */
export const PRIVACY_SCOPE_KEYS = [
  'home',
  'archive',
  'projects',
  'gallery',
  'albums',
  'flash',
  'moments',
  'links',
  'guestbook',
  'subscriptions',
  'about',
  'prompts',
  'tabs',
] as const

export type PrivacyScope = (typeof PRIVACY_SCOPE_KEYS)[number]

export function isPrivacyScope(value: unknown): value is PrivacyScope {
  return typeof value === 'string' && (PRIVACY_SCOPE_KEYS as readonly string[]).includes(value)
}

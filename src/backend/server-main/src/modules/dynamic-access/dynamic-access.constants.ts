/**
 * @file dynamic-access.constants.ts
 * @description 动态页访问凭据：Cookie 名称、有效期与签发载荷。
 */
import type { CookieOptions } from 'express'

/** 动态页（朋友圈 + 忆梦）访问凭据 Cookie；站点根路径，父页面 SSR 可读取并直接渲染已解锁内容。 */
export const DYNAMIC_ACCESS_COOKIE_NAME = 'tixxin_dynamic_access'

/** 访问凭据有效期：7 天，与刷新登录一致，避免访客频繁输入密码。 */
export const DYNAMIC_ACCESS_TTL_MS = 7 * 24 * 60 * 60 * 1000

export const DYNAMIC_ACCESS_TTL_SECONDS = DYNAMIC_ACCESS_TTL_MS / 1000

/** 密码哈希版本与凭据作用域，防止动态凭据被当作管理员令牌使用。 */
export interface DynamicAccessPayload {
  scope: 'dynamic'
  sub: 'site-owner'
  version: number
}

export function getDynamicAccessCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    sameSite: 'lax',
    // 与刷新凭据一致：只有显式的本机开发与测试允许明文 HTTP。
    secure: !['development', 'test'].includes(process.env.NODE_ENV ?? ''),
    path: '/',
    maxAge: DYNAMIC_ACCESS_TTL_MS,
  }
}

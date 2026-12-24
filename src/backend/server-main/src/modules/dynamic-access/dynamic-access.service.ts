/**
 * @file dynamic-access.service.ts
 * @description 隐私内容访问密码的设置与校验。
 *   密码使用与管理员账号相同的 argon2id 哈希；博主选中需要保护的主导航栏目后，
 *   已登录博主凭有效访问令牌直接放行，访客凭密码换取 HttpOnly Cookie。
 */
import { HttpStatus, Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { EntityManager, LockMode } from '@mikro-orm/postgresql'
import { isUUID } from 'class-validator'
import type { Request, Response } from 'express'
import { ErrorCode } from '../../common/constants/error-codes'
import { BusinessException } from '../../common/exceptions/business.exception'
import { msg } from '../../common/i18n'
import { AdminSession } from '../../entities/admin-session.entity'
import { SitePrivacy } from '../../entities/site-privacy.entity'
import {
  hashUserPassword,
  verifyUserPassword,
  type AccessTokenPayload,
} from '../auth/auth-tokens'
import {
  DYNAMIC_ACCESS_COOKIE_NAME,
  DYNAMIC_ACCESS_TTL_SECONDS,
  getDynamicAccessCookieOptions,
  type DynamicAccessPayload,
} from './dynamic-access.constants'
import { isPrivacyScope, type PrivacyScope } from './privacy-scopes'

export interface DynamicAccessStatus {
  configured: boolean
  unlocked: boolean
  protectedScopes: PrivacyScope[]
}

export interface PrivacySettings {
  configured: boolean
  protectedScopes: PrivacyScope[]
}

function normalizeScopes(values: readonly string[] | null | undefined): PrivacyScope[] {
  return [...new Set((values ?? []).filter(isPrivacyScope))]
}

@Injectable()
export class DynamicAccessService {
  constructor(
    private readonly em: EntityManager,
    private readonly jwt: JwtService,
  ) {}

  private findSettings(em: EntityManager = this.em): Promise<SitePrivacy | null> {
    return em.findOne(SitePrivacy, { id: 'default' })
  }

  /** 后台账号安全页读取：返回是否已设置与选中的保护栏目，不返回哈希。 */
  async getSettings(): Promise<PrivacySettings> {
    const settings = await this.findSettings()
    return {
      configured: !!settings?.passwordHash,
      protectedScopes: normalizeScopes(settings?.protectedScopes),
    }
  }

  /** 保存密码与保护栏目；密码为空表示只更新栏目，版本递增使已签发的访问 Cookie 立即失效。 */
  async saveSettings(password: string | null, protectedScopes: readonly string[]): Promise<PrivacySettings> {
    const scopes = normalizeScopes(protectedScopes)
    let configured = false
    await this.em.transactional(async (em) => {
      const settings =
        (await em.findOne(SitePrivacy, { id: 'default' }, { lockMode: LockMode.PESSIMISTIC_WRITE })) ??
        em.create(SitePrivacy, {
          id: 'default',
          passwordHash: null,
          protectedScopes: [],
          version: 0,
          updatedAt: new Date(),
        })
      const previousScopes = normalizeScopes(settings.protectedScopes)
      const scopesChanged =
        previousScopes.length !== scopes.length || scopes.some((scope) => !previousScopes.includes(scope))
      if (password) {
        settings.passwordHash = await hashUserPassword(password)
        settings.version += 1
      } else if (scopesChanged) {
        // 调整保护范围同样作废旧 Cookie，避免已解锁访客直接进入新受保护栏目。
        settings.version += 1
      }
      settings.protectedScopes = scopes
      settings.updatedAt = new Date()
      em.persist(settings)
      await em.flush()
      configured = !!settings.passwordHash
    })
    return { configured, protectedScopes: scopes }
  }

  async getStatus(request: Request): Promise<DynamicAccessStatus> {
    const settings = await this.findSettings()
    const configured = !!settings?.passwordHash
    const protectedScopes = normalizeScopes(settings?.protectedScopes)
    if (!configured) return { configured: false, unlocked: true, protectedScopes }
    return { configured, unlocked: await this.hasAccess(request, settings!), protectedScopes }
  }

  /** 已设置密码且栏目被选中时，博主登录或有效访问 Cookie 才允许访问；未选中的栏目直接放行。 */
  async isAllowed(request: Request, scope?: PrivacyScope): Promise<boolean> {
    const settings = await this.findSettings()
    if (!settings?.passwordHash) return true
    if (!scope) return false
    if (!normalizeScopes(settings.protectedScopes).includes(scope)) return true
    return this.hasAccess(request, settings)
  }

  /** 校验访客输入的密码并写入访问 Cookie。 */
  async unlock(password: string, response: Response): Promise<{ ok: true }> {
    const settings = await this.findSettings()
    if (!settings?.passwordHash) {
      throw new BusinessException(ErrorCode.ParamInvalid, msg('moment.accessNotConfigured'), HttpStatus.BAD_REQUEST)
    }
    if (!(await verifyUserPassword(settings.passwordHash, password))) {
      throw new BusinessException(
        ErrorCode.Unauthorized,
        msg('moment.accessPasswordIncorrect'),
        HttpStatus.UNAUTHORIZED,
      )
    }
    const payload: DynamicAccessPayload = { scope: 'dynamic', sub: 'site-owner', version: settings.version }
    const token = await this.jwt.signAsync(payload, { expiresIn: DYNAMIC_ACCESS_TTL_SECONDS })
    response.cookie(DYNAMIC_ACCESS_COOKIE_NAME, token, getDynamicAccessCookieOptions())
    return { ok: true }
  }

  private async hasAccess(request: Request, settings: SitePrivacy): Promise<boolean> {
    if (await this.hasOwnerSession(request)) return true
    return this.hasDynamicCookie(request, settings)
  }

  /** 博主已登录后台时无需再输入动态密码；只接受完整有效的管理员会话。 */
  private async hasOwnerSession(request: Request): Promise<boolean> {
    const header = request.headers.authorization
    if (!header?.startsWith('Bearer ')) return false
    try {
      const payload = await this.jwt.verifyAsync<AccessTokenPayload>(header.slice('Bearer '.length))
      if (
        typeof payload.sub !== 'string' ||
        !isUUID(payload.sub) ||
        typeof payload.sid !== 'string' ||
        !isUUID(payload.sid) ||
        !Number.isInteger(payload.version)
      )
        return false
      const session = await this.em.findOne(
        AdminSession,
        {
          id: payload.sid,
          adminUser: payload.sub,
          revokedAt: null,
          expiresAt: { $gt: new Date() },
        },
        { populate: ['adminUser'] },
      )
      return !!session && session.adminUser.sessionVersion === payload.version
    } catch {
      return false
    }
  }

  private async hasDynamicCookie(request: Request, settings: SitePrivacy): Promise<boolean> {
    const token = request.cookies?.[DYNAMIC_ACCESS_COOKIE_NAME]
    if (typeof token !== 'string' || !token) return false
    try {
      const payload = await this.jwt.verifyAsync<DynamicAccessPayload>(token)
      return (
        payload.scope === 'dynamic' &&
        payload.sub === 'site-owner' &&
        Number.isInteger(payload.version) &&
        payload.version === settings.version
      )
    } catch {
      return false
    }
  }
}

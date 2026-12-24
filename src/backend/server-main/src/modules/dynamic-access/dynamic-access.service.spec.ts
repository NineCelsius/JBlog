/**
 * @file dynamic-access.service.spec.ts
 * @description 隐私访问密码：未设置时公开、按栏目拦截、密码校验、Cookie 签发与版本失效。
 */
import type { JwtService } from '@nestjs/jwt'
import type { EntityManager } from '@mikro-orm/postgresql'
import { hashUserPassword } from '../auth/auth-tokens'
import { AdminSession } from '../../entities/admin-session.entity'
import { SitePrivacy } from '../../entities/site-privacy.entity'
import { DynamicAccessService } from './dynamic-access.service'
import { DYNAMIC_ACCESS_COOKIE_NAME } from './dynamic-access.constants'

function settings(patch: Partial<SitePrivacy> = {}): SitePrivacy {
  return {
    id: 'default',
    passwordHash: null,
    protectedScopes: ['moments'],
    version: 3,
    updatedAt: new Date(),
    ...patch,
  } as SitePrivacy
}

function setup(current = settings()) {
  const em: {
    findOne: jest.Mock
    transactional: jest.Mock
    create: jest.Mock
    persist: jest.Mock
    flush: jest.Mock
  } = {
    findOne: jest.fn(async (entity: unknown) => {
      if (entity === SitePrivacy) return current
      if (entity === AdminSession) return null
      return null
    }),
    transactional: jest.fn(async (work: (tx: unknown) => Promise<void>) => work(em)),
    create: jest.fn((_entity: unknown, value: Partial<SitePrivacy>) => settings(value)),
    persist: jest.fn(),
    flush: jest.fn().mockResolvedValue(undefined),
  }
  const jwt = {
    verifyAsync: jest.fn(),
    signAsync: jest.fn().mockResolvedValue('dynamic-token'),
  }
  const service = new DynamicAccessService(em as unknown as EntityManager, jwt as unknown as JwtService)
  return { service, em, jwt, current }
}

describe('DynamicAccessService', () => {
  it('未设置密码时所有栏目保持公开', async () => {
    const { service } = setup()

    await expect(service.getStatus({} as never)).resolves.toEqual({
      configured: false,
      unlocked: true,
      protectedScopes: ['moments'],
    })
    await expect(service.isAllowed({} as never, 'moments')).resolves.toBe(true)
  })

  it('设置密码后只拦截选中的栏目，未选中的栏目保持公开', async () => {
    const current = settings({ passwordHash: await hashUserPassword('privacy-password') })
    const { service } = setup(current)

    await expect(service.isAllowed({ headers: {}, cookies: {} } as never, 'moments')).resolves.toBe(false)
    await expect(service.isAllowed({ headers: {}, cookies: {} } as never, 'albums')).resolves.toBe(true)
  })

  it('选中的栏目接受有效 Cookie 放行', async () => {
    const current = settings({ passwordHash: await hashUserPassword('privacy-password') })
    const { service, jwt } = setup(current)

    jwt.verifyAsync.mockResolvedValue({ scope: 'dynamic', sub: 'site-owner', version: current.version })
    await expect(
      service.isAllowed(
        { headers: {}, cookies: { tixxin_dynamic_access: 'dynamic-token' } } as never,
        'moments',
      ),
    ).resolves.toBe(true)
  })

  it('密码版本变化后旧 Cookie 失效', async () => {
    const current = settings({ passwordHash: await hashUserPassword('new-password'), version: 4 })
    const { service, jwt } = setup(current)

    jwt.verifyAsync.mockResolvedValue({ scope: 'dynamic', sub: 'site-owner', version: 3 })

    await expect(
      service.isAllowed(
        { headers: {}, cookies: { tixxin_dynamic_access: 'old-token' } } as never,
        'moments',
      ),
    ).resolves.toBe(false)
  })

  it('正确密码签发 7 天 HttpOnly Cookie，错误密码拒绝', async () => {
    const current = settings({ passwordHash: await hashUserPassword('privacy-password') })
    const { service, jwt } = setup(current)
    const response = { cookie: jest.fn() }

    await expect(service.unlock('wrong-password', response as never)).rejects.toThrow()
    expect(response.cookie).not.toHaveBeenCalled()

    await expect(service.unlock('privacy-password', response as never)).resolves.toEqual({ ok: true })
    expect(jwt.signAsync).toHaveBeenCalledWith(
      { scope: 'dynamic', sub: 'site-owner', version: current.version },
      { expiresIn: 7 * 24 * 60 * 60 },
    )
    expect(response.cookie).toHaveBeenCalledWith(
      DYNAMIC_ACCESS_COOKIE_NAME,
      'dynamic-token',
      expect.objectContaining({ httpOnly: true, path: '/' }),
    )
  })

  it('保存密码与栏目使用 argon2id 哈希并递增版本', async () => {
    const current = settings({ passwordHash: null, protectedScopes: [], version: 0 })
    const { service, em, current: saved } = setup(current)

    await expect(service.saveSettings('privacy-password', ['moments', 'albums'])).resolves.toEqual({
      configured: true,
      protectedScopes: ['moments', 'albums'],
    })

    expect(em.transactional).toHaveBeenCalledTimes(1)
    expect(saved.passwordHash).toBeTruthy()
    expect(saved.passwordHash).not.toBe('privacy-password')
    expect(saved.version).toBe(1)
    expect(saved.protectedScopes).toEqual(['moments', 'albums'])
    expect(em.flush).toHaveBeenCalledTimes(1)
  })

  it('密码留空时更新栏目并递增版本，旧 Cookie 失效', async () => {
    const current = settings({ passwordHash: await hashUserPassword('privacy-password'), version: 5 })
    const { service, current: saved } = setup(current)

    await expect(service.saveSettings(null, ['albums'])).resolves.toEqual({
      configured: true,
      protectedScopes: ['albums'],
    })

    expect(saved.version).toBe(6)
    expect(saved.protectedScopes).toEqual(['albums'])
  })
})

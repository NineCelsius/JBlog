/** @file admin-user.service.spec.ts @description 用户管理列表投影与删除保护的单测：不连接数据库，覆盖自己/最后一个管理员的约束 */
import 'reflect-metadata'
import type { EntityManager } from '@mikro-orm/postgresql'
import { AdminSession } from '../../entities/admin-session.entity'
import { AdminUser } from '../../entities/admin-user.entity'
import { AdminUserService } from './admin-user.service'

function admin(id: string, username: string): AdminUser {
  return Object.assign(new AdminUser(), {
    id,
    username,
    passwordHash: 'private-hash',
    sessionVersion: 0,
    createdAt: new Date('2026-12-01T00:00:00.000Z'),
    lastLoginAt: new Date('2026-12-18T00:00:00.000Z'),
  })
}

function fixture() {
  const users = [admin('11111111-1111-4111-8111-111111111111', 'owner')]
  const em = {
    findAndCount: jest.fn().mockResolvedValue([users, users.length]),
    count: jest.fn(async (entity: unknown, where: Record<string, unknown>) => {
      if (entity === AdminUser) return users.length
      const target = where.adminUser as AdminUser | undefined
      return entity === AdminSession && target?.id === users[0]!.id ? 2 : 0
    }),
    findOne: jest.fn(async (_entity: unknown, where: Record<string, unknown>) => {
      return users.find((user) => user.id === where.id) ?? null
    }),
    transactional: jest.fn(),
    execute: jest.fn().mockResolvedValue(undefined),
    nativeUpdate: jest.fn().mockResolvedValue(1),
    removeAndFlush: jest.fn(async (user: AdminUser) => {
      users.splice(users.indexOf(user), 1)
    }),
    create: jest.fn(),
    flush: jest.fn().mockResolvedValue(undefined),
  }
  em.transactional.mockImplementation((run: (manager: unknown) => unknown) => run(em))
  return { users, em, service: new AdminUserService(em as unknown as EntityManager) }
}

beforeEach(() => jest.clearAllMocks())

describe('管理员账号列表', () => {
  it('按登录名模糊搜索并投影活动会话与当前账号标记', async () => {
    const { service, em } = fixture()
    const result = await service.list({ page: 1, pageSize: 12, q: 'own' }, '11111111-1111-4111-8111-111111111111')
    expect(em.findAndCount).toHaveBeenCalledWith(
      AdminUser,
      { username: { $ilike: '%own%' } },
      expect.objectContaining({ limit: 12 }),
    )
    expect(result.items[0]).toMatchObject({
      username: 'owner',
      activeSessions: 2,
      isSelf: true,
      createdAt: '2026-12-01T00:00:00.000Z',
    })
  })

  it('转义搜索词中的通配符，避免把用户输入当作 LIKE 模式', async () => {
    const { service, em } = fixture()
    await service.list({ page: 1, pageSize: 12, q: 'a%b_c' }, 'other')
    expect(em.findAndCount).toHaveBeenCalledWith(
      AdminUser,
      { username: { $ilike: '%a\\%b\\_c%' } },
      expect.anything(),
    )
  })
})

describe('管理员账号删除保护', () => {
  it('不能删除当前登录账号', async () => {
    const { service, em } = fixture()
    await expect(service.remove('11111111-1111-4111-8111-111111111111', { id: '11111111-1111-4111-8111-111111111111' }))
      .rejects.toMatchObject({ status: 400 })
    expect(em.transactional).not.toHaveBeenCalled()
  })

  it('至少保留一名管理员', async () => {
    const { service, em } = fixture()
    await expect(service.remove('11111111-1111-4111-8111-111111111111', { id: 'other' })).rejects.toMatchObject({
      status: 400,
    })
    expect(em.execute).toHaveBeenCalledWith('lock table admin_user in share row exclusive mode')
    expect(em.removeAndFlush).not.toHaveBeenCalled()
  })

  it('存在多名管理员时删除目标账号并交给数据库级联清理会话', async () => {
    const { service, users, em } = fixture()
    users.push(admin('22222222-2222-4222-8222-222222222222', 'editor'))
    await service.remove('22222222-2222-4222-8222-222222222222', { id: 'other' })
    expect(em.removeAndFlush).toHaveBeenCalledWith(expect.objectContaining({ username: 'editor' }))
    expect(users.map((user) => user.username)).toEqual(['owner'])
  })

  it('当前账号不能在这里重置密码', async () => {
    const { service, em } = fixture()
    await expect(
      service.update('11111111-1111-4111-8111-111111111111', { password: 'new-password' }, {
        id: '11111111-1111-4111-8111-111111111111',
      }),
    ).rejects.toMatchObject({ status: 400 })
    expect(em.transactional).not.toHaveBeenCalled()
  })
})

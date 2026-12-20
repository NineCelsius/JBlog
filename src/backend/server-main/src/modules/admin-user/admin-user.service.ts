/**
 * @file admin-user.service.ts
 * @description 管理员账号管理：列表搜索分页、创建、改名与重置密码、删除；
 *              删除受保护（不能删除自己或最后一名管理员），重置密码会吊销该账号全部会话。
 */
import { LockMode, UniqueConstraintViolationException } from '@mikro-orm/core'
import type { FilterQuery } from '@mikro-orm/core'
import { EntityManager } from '@mikro-orm/postgresql'
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import {
  ADMIN_PASSWORD_MAX_LENGTH,
  ADMIN_PASSWORD_MIN_LENGTH,
  adminPasswordProblem,
  createAdminAccount,
  hashAdminPassword,
} from '../../admin-cli'
import { msg } from '../../common/i18n'
import { AdminSession } from '../../entities/admin-session.entity'
import { AdminUser } from '../../entities/admin-user.entity'
import { RefreshToken } from '../../entities/refresh-token.entity'
import type { AdminUserQuery, CreateAdminUserDto, UpdateAdminUserDto } from './admin-user.dto'

export interface AdminUserSummary {
  id: string
  username: string
  createdAt: string
  lastLoginAt?: string
  activeSessions: number
  isSelf: boolean
}

export interface AdminUserPage {
  items: AdminUserSummary[]
  total: number
  page: number
  pageSize: number
}

interface Actor {
  id: string
}

const escapeLike = (value: string) => value.replace(/[\\%_]/g, '\\$&')

@Injectable()
export class AdminUserService {
  constructor(private readonly em: EntityManager) {}

  async list(query: AdminUserQuery, actorId: string): Promise<AdminUserPage> {
    const where: FilterQuery<AdminUser> = {}
    if (query.q) where.username = { $ilike: `%${escapeLike(query.q)}%` }
    const [users, total] = await this.em.findAndCount(AdminUser, where, {
      orderBy: { createdAt: 'DESC', username: 'ASC' },
      limit: query.pageSize,
      offset: (query.page - 1) * query.pageSize,
    })
    const now = new Date()
    const items = await Promise.all(users.map((user) => this.summary(user, actorId, now)))
    return { items, total, page: query.page, pageSize: query.pageSize }
  }

  async create(input: CreateAdminUserDto, actorId: string): Promise<AdminUserSummary> {
    const username = input.username.trim()
    this.assertPassword(input.password)
    const passwordHash = await hashAdminPassword(input.password)
    try {
      return await this.em.transactional(async (em) => {
        const user = createAdminAccount(em, { username, passwordHash })
        await em.flush()
        return this.summary(user, actorId, new Date())
      })
    } catch (error) {
      if (error instanceof UniqueConstraintViolationException) throw new ConflictException(msg('auth.usernameTaken'))
      throw error
    }
  }

  async update(id: string, input: UpdateAdminUserDto, actor: Actor): Promise<AdminUserSummary> {
    if (input.password !== undefined && id === actor.id)
      throw new BadRequestException(msg('auth.selfPasswordResetForbidden'))
    if (input.password !== undefined) this.assertPassword(input.password)
    // 慢哈希放在事务外，避免持锁期间占用 CPU。
    const passwordHash = input.password === undefined ? undefined : await hashAdminPassword(input.password)
    try {
      return await this.em.transactional(async (em) => {
        const user = await em.findOne(AdminUser, { id }, { lockMode: LockMode.PESSIMISTIC_WRITE, refresh: true })
        if (!user) throw new NotFoundException(msg('auth.adminUserNotFound'))
        if (input.username !== undefined) user.username = input.username
        if (passwordHash) {
          user.passwordHash = passwordHash
          user.sessionVersion += 1
          const now = new Date()
          await em.nativeUpdate(AdminSession, { adminUser: user, revokedAt: null }, { revokedAt: now })
          await em.nativeUpdate(RefreshToken, { adminUser: user, revokedAt: null }, { revokedAt: now })
        }
        await em.flush()
        return this.summary(user, actor.id, new Date())
      })
    } catch (error) {
      if (error instanceof UniqueConstraintViolationException) throw new ConflictException(msg('auth.usernameTaken'))
      throw error
    }
  }

  async remove(id: string, actor: Actor): Promise<{ id: string; deleted: number }> {
    if (id === actor.id) throw new BadRequestException(msg('auth.deleteSelfForbidden'))
    return this.em.transactional(async (em) => {
      // 与初始化向导一致：先锁表，再核对数量，避免并发删除把管理员删空。
      await em.execute('lock table admin_user in share row exclusive mode')
      const user = await em.findOne(AdminUser, { id }, { lockMode: LockMode.PESSIMISTIC_WRITE })
      if (!user) throw new NotFoundException(msg('auth.adminUserNotFound'))
      if ((await em.count(AdminUser, {})) <= 1) throw new BadRequestException(msg('auth.deleteLastAdminForbidden'))
      await em.removeAndFlush(user)
      return { id, deleted: 1 }
    })
  }

  private assertPassword(password: string) {
    const problem = adminPasswordProblem(password)
    if (!problem) return
    const key =
      problem === 'missing'
        ? 'auth.passwordMissing'
        : problem === 'tooShort'
          ? 'auth.passwordTooShort'
          : 'auth.passwordTooLong'
    throw new BadRequestException(
      msg(
        key,
        problem === 'tooShort'
          ? { min: ADMIN_PASSWORD_MIN_LENGTH }
          : problem === 'tooLong'
            ? { max: ADMIN_PASSWORD_MAX_LENGTH }
            : undefined,
      ),
    )
  }

  private async summary(user: AdminUser, actorId: string, now: Date): Promise<AdminUserSummary> {
    const activeSessions = await this.em.count(AdminSession, {
      adminUser: user,
      revokedAt: null,
      expiresAt: { $gt: now },
    })
    return {
      id: user.id,
      username: user.username,
      createdAt: user.createdAt.toISOString(),
      lastLoginAt: user.lastLoginAt?.toISOString(),
      activeSessions,
      isSelf: user.id === actorId,
    }
  }
}

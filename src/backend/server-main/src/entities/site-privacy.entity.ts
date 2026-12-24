/**
 * @file site-privacy.entity.ts
 * @description 隐私内容访问密码（单行 id='default'）。
 *   保存与管理员密码同算法的哈希、递增版本，以及需要访客登录或输入密码的主导航栏目。
 */
import { Entity, PrimaryKey, Property } from '@mikro-orm/core'
import type { PrivacyScope } from '../modules/dynamic-access/privacy-scopes'

@Entity({ tableName: 'site_privacy' })
export class SitePrivacy {
  @PrimaryKey({ type: 'text' }) id!: string
  /** argon2id 哈希；为空表示尚未设置，所有栏目保持公开 */
  @Property({ type: 'text', nullable: true, hidden: true }) passwordHash: string | null = null
  /** 选中后需要登录或访问密码的栏目；未选中的栏目保持公开 */
  @Property({ type: 'json', defaultRaw: "'[]'::jsonb" }) protectedScopes: PrivacyScope[] = []
  /** 修改密码时递增，用于作废旧访问凭据 */
  @Property({ type: 'integer', default: 0 }) version: number = 0
  @Property({ type: 'datetime' }) updatedAt: Date = new Date()
}

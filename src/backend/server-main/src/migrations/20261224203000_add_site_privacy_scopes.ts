/**
 * @file 20261224203000_add_site_privacy_scopes.ts
 * @description 为隐私访问设置增加需要保护的栏目列表；已有密码的站点先保持动态与相册受保护。
 */
import { Migration } from '@mikro-orm/migrations'

export class Migration20261224203000_add_site_privacy_scopes extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `alter table "site_privacy" add column "protected_scopes" jsonb not null default '[]'::jsonb;`,
    )
    this.addSql(
      `update "site_privacy" set "protected_scopes" = '["moments","albums"]'::jsonb where "password_hash" is not null;`,
    )
  }

  override async down(): Promise<void> {
    this.addSql('alter table "site_privacy" drop column if exists "protected_scopes";')
  }
}

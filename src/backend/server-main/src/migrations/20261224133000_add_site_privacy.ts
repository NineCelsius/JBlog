/**
 * @file 20261224133000_add_site_privacy.ts
 * @description 新增动态页访问密码设置表（单行 id='default'），只保存密码哈希与递增版本。
 */
import { Migration } from '@mikro-orm/migrations'

export class Migration20261224133000_add_site_privacy extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `create table "site_privacy" ("id" text not null, "password_hash" text null, "version" int not null default 0, "updated_at" timestamptz not null, constraint "site_privacy_pkey" primary key ("id"));`,
    )
    this.addSql(
      `insert into "site_privacy" ("id", "password_hash", "version", "updated_at") values ('default', null, 0, now());`,
    )
  }

  override async down(): Promise<void> {
    this.addSql('drop table if exists "site_privacy" cascade;')
  }
}

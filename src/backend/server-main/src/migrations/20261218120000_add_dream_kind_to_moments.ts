/**
 * @file 20261218120000_add_dream_kind_to_moments.ts
 * @description 朋友圈表增加 kind 字段以承载忆梦内容流，并按 kind 重建分页索引。
 */
import { Migration } from '@mikro-orm/migrations'
export class Migration20261218120000_add_dream_kind_to_moments extends Migration {
  override async up(): Promise<void> {
    this.addSql("alter table \"moment\" add column \"kind\" text not null default 'moment';")
    this.addSql('drop index if exists "moment_status_deleted_at_is_pinned_published_at_id_index";')
    this.addSql(
      'create index "moment_kind_status_deleted_at_is_pinned_published_at_id_index" on "moment" ("kind", "status", "deleted_at", "is_pinned", "published_at", "id");',
    )
  }
  override async down(): Promise<void> {
    this.addSql('drop index if exists "moment_kind_status_deleted_at_is_pinned_published_at_id_index";')
    this.addSql(
      'create index "moment_status_deleted_at_is_pinned_published_at_id_index" on "moment" ("status", "deleted_at", "is_pinned", "published_at", "id");',
    )
    this.addSql('alter table "moment" drop column "kind";')
  }
}

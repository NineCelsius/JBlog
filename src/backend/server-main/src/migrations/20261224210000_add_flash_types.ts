/**
 * @file 20261224210000_add_flash_types.ts
 * @description 闪念类型改为可扩展字典：新增类型表并写入灵感/待办/随记，类型列从原生枚举改为文本。
 */
import { Migration } from '@mikro-orm/migrations'

export class Migration20261224210000_add_flash_types extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `create table "flash_type_definition" ("value" text not null, "label" text not null, "builtin" boolean not null default false, "sort_order" int not null default 0, "created_at" timestamptz not null, constraint "flash_type_definition_pkey" primary key ("value"));`,
    )
    this.addSql(
      `insert into "flash_type_definition" ("value", "label", "builtin", "sort_order", "created_at") values ('idea', '灵感', true, 0, now()), ('todo', '待办', true, 1, now()), ('memo', '随记', true, 2, now()) on conflict ("value") do nothing;`,
    )
    this.addSql(`alter table "flash_note" alter column "type" type text using "type"::text;`)
    this.addSql(`alter table "flash_note" alter column "type" set default 'memo';`)
    this.addSql(`drop type if exists "flash_type";`)
  }

  override async down(): Promise<void> {
    this.addSql(
      `update "flash_note" set "type" = 'memo' where "type" not in ('idea', 'todo', 'memo');`,
    )
    this.addSql(`create type "flash_type" as enum ('idea', 'todo', 'memo');`)
    this.addSql(`alter table "flash_note" alter column "type" type "flash_type" using "type"::"flash_type";`)
    this.addSql(`drop table if exists "flash_type_definition";`)
  }
}

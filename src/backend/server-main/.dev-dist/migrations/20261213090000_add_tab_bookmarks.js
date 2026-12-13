"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261213090000_add_tab_bookmarks = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261213090000_add_tab_bookmarks extends migrations_1.Migration {
    async up() {
        this.addSql(`create table "tab_category" ("id" text not null, "name" text not null, "icon" text not null default '', "color" text not null default '', "description" text not null default '', "sort_order" int not null default 0, "collapsed" boolean not null default false, "created_at" timestamptz not null, "updated_at" timestamptz not null, constraint "tab_category_pkey" primary key ("id"));`);
        this.addSql(`create index "tab_category_order_idx" on "tab_category" ("sort_order", "id");`);
        this.addSql(`create table "tab_bookmark" ("id" text not null, "category_id" text null, "name" text not null, "url" text not null, "icon" text not null default '', "color" text not null default '', "description" text not null default '', "favicon_url" text null, "favicon_failed" boolean not null default false, "pinned" boolean not null default false, "sort_order" int not null default 0, "created_at" timestamptz not null, "updated_at" timestamptz not null, constraint "tab_bookmark_pkey" primary key ("id"));`);
        this.addSql(`create index "tab_bookmark_category_id_index" on "tab_bookmark" ("category_id");`);
        this.addSql(`create index "tab_bookmark_category_order_idx" on "tab_bookmark" ("category_id", "sort_order", "id");`);
        this.addSql(`alter table "tab_bookmark" add constraint "tab_bookmark_category_id_foreign" foreign key ("category_id") references "tab_category" ("id") on update cascade on delete cascade;`);
    }
    async down() {
        this.addSql(`drop table "tab_bookmark";`);
        this.addSql(`drop table "tab_category";`);
    }
}
exports.Migration20261213090000_add_tab_bookmarks = Migration20261213090000_add_tab_bookmarks;
//# sourceMappingURL=20261213090000_add_tab_bookmarks.js.map
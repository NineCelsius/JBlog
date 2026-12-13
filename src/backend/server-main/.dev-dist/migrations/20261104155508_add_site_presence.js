"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261104155508_add_site_presence = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261104155508_add_site_presence extends migrations_1.Migration {
    async up() {
        this.addSql(`create table "site_presence" ("id" text not null, "auto_presence" boolean not null default true, "public_stats" boolean not null default true, "owner_last_seen_at" timestamptz null, "updated_at" timestamptz not null, constraint "site_presence_pkey" primary key ("id"));`);
        this.addSql(`create table "site_visitor" ("visitor_hash" text not null, "first_seen_at" timestamptz not null, "last_seen_day" date not null, constraint "site_visitor_pkey" primary key ("visitor_hash"));`);
        this.addSql(`create table "site_daily_stats" ("day" date not null, "views" int not null default 0, "visitors" int not null default 0, constraint "site_daily_stats_pkey" primary key ("day"));`);
        this.addSql(`insert into "site_presence" ("id", "auto_presence", "public_stats", "owner_last_seen_at", "updated_at") values ('default', true, true, null, now()) on conflict ("id") do nothing;`);
    }
    async down() {
        this.addSql(`drop table if exists "site_daily_stats" cascade;`);
        this.addSql(`drop table if exists "site_visitor" cascade;`);
        this.addSql(`drop table if exists "site_presence" cascade;`);
    }
}
exports.Migration20261104155508_add_site_presence = Migration20261104155508_add_site_presence;
//# sourceMappingURL=20261104155508_add_site_presence.js.map
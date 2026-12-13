"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261106080000_add_recent_visits = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261106080000_add_recent_visits extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "site_presence" add column "recent_visits" boolean not null default false;`);
        this.addSql(`create table "site_recent_visit" ("id" uuid not null, "visited_at" timestamptz not null, "masked_ip" text not null, "country" text not null, "region" text not null, "city" text not null, "device" text not null, "path" text not null, "referrer" text null, constraint "site_recent_visit_pkey" primary key ("id"));`);
        this.addSql(`create index "site_recent_visit_visited_at_index" on "site_recent_visit" ("visited_at");`);
    }
    async down() {
        this.addSql(`drop table if exists "site_recent_visit" cascade;`);
        this.addSql(`alter table "site_presence" drop column "recent_visits";`);
    }
}
exports.Migration20261106080000_add_recent_visits = Migration20261106080000_add_recent_visits;
//# sourceMappingURL=20261106080000_add_recent_visits.js.map
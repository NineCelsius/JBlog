"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261105060000_add_site_traffic = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261105060000_add_site_traffic extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "site_daily_stats" add column "id" uuid null;`);
        this.addSql(`update "site_daily_stats" set "id" = gen_random_uuid() where "id" is null;`);
        this.addSql(`alter table "site_daily_stats" alter column "id" set not null;`);
        this.addSql(`alter table "site_daily_stats" add constraint "site_daily_stats_id_unique" unique ("id");`);
        this.addSql(`create table "site_traffic_daily" ("id" uuid not null, "day" date not null, "dimension" text not null, "key" text not null, "count" int not null default 0, constraint "site_traffic_daily_pkey" primary key ("id"));`);
        this.addSql(`alter table "site_traffic_daily" add constraint "site_traffic_daily_day_dimension_key_unique" unique ("day", "dimension", "key");`);
    }
    async down() {
        this.addSql(`drop table if exists "site_traffic_daily" cascade;`);
        this.addSql(`alter table "site_daily_stats" drop constraint "site_daily_stats_id_unique";`);
        this.addSql(`alter table "site_daily_stats" drop column "id";`);
    }
}
exports.Migration20261105060000_add_site_traffic = Migration20261105060000_add_site_traffic;
//# sourceMappingURL=20261105060000_add_site_traffic.js.map
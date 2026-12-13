"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261026185147_add_link_applications = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261026185147_add_link_applications extends migrations_1.Migration {
    async up() {
        this.addSql(`create table "friend_link_application" ("id" uuid not null, "name" text not null, "url" text not null, "description" text not null default '', "contact" text null, "message" text not null default '', "status" text not null default 'pending', "handled_at" timestamptz null, "created_link_id" int null, "created_at" timestamptz not null, "updated_at" timestamptz not null, constraint "friend_link_application_pkey" primary key ("id"));`);
        this.addSql(`create unique index "friend_link_application_pending_url_unique" on "friend_link_application" ("url") where "status" = 'pending';`);
        this.addSql(`create index "friend_link_application_status_created_idx" on "friend_link_application" ("status", "created_at");`);
        this.addSql(`alter table "link_settings" add column "applications_enabled" boolean not null default false;`);
    }
    async down() {
        this.addSql(`drop table if exists "friend_link_application" cascade;`);
        this.addSql(`alter table "link_settings" drop column "applications_enabled";`);
    }
}
exports.Migration20261026185147_add_link_applications = Migration20261026185147_add_link_applications;
//# sourceMappingURL=20261026185147_add_link_applications.js.map
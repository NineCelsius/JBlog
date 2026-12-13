"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907180000_add_site_settings = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907180000_add_site_settings extends migrations_1.Migration {
    async up() {
        this.addSql('create table "site_settings" ("id" text not null, "revision" int not null default 0, "values" jsonb not null, "updated_at" timestamptz not null, constraint "site_settings_pkey" primary key ("id"));');
        this.addSql('create table "site_settings_revision" ("revision" int not null, "values" jsonb not null, "reason" text not null, "created_at" timestamptz not null, constraint "site_settings_revision_pkey" primary key ("revision"));');
        this.addSql(`insert into "site_settings" ("id","revision","values","updated_at") values ('default',0,'{"name":"My Blog","description":"","ownerName":"博主","ownerTitle":"","avatar":"/avatar.svg","avatarAlt":"博主头像","seoTitle":"","seoDescription":"","announcement":"","announcementUpdatedAt":"","presenceLabel":"","presenceSignature":"","launchedAt":"","socials":[],"about":{"visible":false,"introduction":"","sections":[]}}',now());`);
        this.addSql(`insert into "site_settings_revision" ("revision","values","reason","created_at") select revision,"values",'初始站点资料',updated_at from site_settings;`);
    }
    async down() {
        this.addSql('drop table "site_settings_revision";');
        this.addSql('drop table "site_settings";');
    }
}
exports.Migration20260907180000_add_site_settings = Migration20260907180000_add_site_settings;
//# sourceMappingURL=20260907180000_add_site_settings.js.map
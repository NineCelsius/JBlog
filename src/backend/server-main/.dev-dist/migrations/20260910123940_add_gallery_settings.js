"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260910123940_add_gallery_settings = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260910123940_add_gallery_settings extends migrations_1.Migration {
    async up() {
        this.addSql(`create table "gallery_settings" ("id" text not null, "revision" int not null default 0, "gear" jsonb not null default '[]', "updated_at" timestamptz not null, constraint "gallery_settings_pkey" primary key ("id"));`);
        this.addSql(`insert into "gallery_settings" ("id", "gear", "updated_at") values ('default', '[]', now());`);
    }
    async down() {
        this.addSql(`drop table "gallery_settings";`);
    }
}
exports.Migration20260910123940_add_gallery_settings = Migration20260910123940_add_gallery_settings;
//# sourceMappingURL=20260910123940_add_gallery_settings.js.map
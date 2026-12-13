"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260911190000_add_gallery_external_source = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260911190000_add_gallery_external_source extends migrations_1.Migration {
    async up() {
        this.addSql('alter table "gallery_photo" alter column "media_id" drop not null;');
        this.addSql('alter table "gallery_photo" add column "external_url" text null;');
        this.addSql(`alter table "gallery_photo" add constraint "gallery_photo_source_check" check ((media_id is not null and external_url is null) or (media_id is null and external_url is not null and length(external_url) > 0));`);
    }
    async down() {
        this.addSql('alter table "gallery_photo" alter column "media_id" set not null;');
        this.addSql('alter table "gallery_photo" drop constraint "gallery_photo_source_check";');
        this.addSql('alter table "gallery_photo" drop column "external_url";');
    }
}
exports.Migration20260911190000_add_gallery_external_source = Migration20260911190000_add_gallery_external_source;
//# sourceMappingURL=20260911190000_add_gallery_external_source.js.map
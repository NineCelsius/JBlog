"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261107090000_add_albums = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261107090000_add_albums extends migrations_1.Migration {
    async up() {
        this.addSql(`create table "album" ("id" serial primary key, "cover_media_id" uuid null, "title" text not null, "description" text not null default '', "status" text not null default 'draft', "sort_order" int not null default 0, "revision" int not null default 0, "request_id" text null, "request_hash" text null, "published_at" timestamptz null, "deleted_at" timestamptz null, "created_at" timestamptz not null, "updated_at" timestamptz not null);`);
        this.addSql(`create index "album_visibility_order_idx" on "album" ("status", "deleted_at", "sort_order", "id");`);
        this.addSql(`alter table "album" add constraint "album_request_id_unique" unique ("request_id");`);
        this.addSql(`alter table "album" add constraint "album_cover_media_id_foreign" foreign key ("cover_media_id") references "media_asset" ("id") on update cascade on delete restrict;`);
        this.addSql(`create table "album_photo" ("id" serial primary key, "album_id" int not null, "media_id" uuid null, "external_url" text null, "caption" text not null default '', "taken_on" date null, "location" text not null default '', "device" text not null default '', "status" text not null default 'published', "sort_order" int not null default 0, "revision" int not null default 0, "request_id" text null, "request_hash" text null, "deleted_at" timestamptz null, "created_at" timestamptz not null, "updated_at" timestamptz not null, constraint "album_photo_source_check" check ((media_id is not null and external_url is null) or (media_id is null and external_url is not null and length(external_url) > 0)));`);
        this.addSql(`create index "album_photo_album_id_index" on "album_photo" ("album_id");`);
        this.addSql(`create index "album_photo_album_order_idx" on "album_photo" ("album_id", "deleted_at", "sort_order", "id");`);
        this.addSql(`alter table "album_photo" add constraint "album_photo_request_id_unique" unique ("request_id");`);
        this.addSql(`alter table "album_photo" add constraint "album_photo_album_id_foreign" foreign key ("album_id") references "album" ("id") on update cascade on delete cascade;`);
        this.addSql(`alter table "album_photo" add constraint "album_photo_media_id_foreign" foreign key ("media_id") references "media_asset" ("id") on update cascade on delete restrict;`);
        this.addSql(`alter table "media_reference" add column "album_photo_id" int null;`);
        this.addSql(`alter table "media_reference" add constraint "media_reference_album_photo_id_foreign" foreign key ("album_photo_id") references "album_photo" ("id") on update cascade on delete cascade;`);
        this.addSql(`create index "media_reference_album_photo_id_index" on "media_reference" ("album_photo_id");`);
    }
    async down() {
        this.addSql(`alter table "media_reference" drop constraint "media_reference_album_photo_id_foreign";`);
        this.addSql(`alter table "media_reference" drop column "album_photo_id";`);
        this.addSql(`drop table "album_photo";`);
        this.addSql(`drop table "album";`);
    }
}
exports.Migration20261107090000_add_albums = Migration20261107090000_add_albums;
//# sourceMappingURL=20261107090000_add_albums.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907130000_add_post_seo = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907130000_add_post_seo extends migrations_1.Migration {
    async up() {
        this.addSql('alter table "post" add column "cover_alt" text null, add column "seo_title" text null, add column "seo_description" text null, add column "seo_noindex" boolean not null default false;');
        this.addSql('create table "post_address" ("slug" text not null, "post_id" int not null, constraint "post_address_pkey" primary key ("slug"));');
        this.addSql('alter table "post_address" add constraint "post_address_post_id_foreign" foreign key ("post_id") references "post" ("id") on update cascade on delete cascade;');
        this.addSql("insert into post_address(slug,post_id) select slug,id from post where slug is not null and slug<>'';");
    }
    async down() {
        this.addSql('drop table "post_address";');
        this.addSql('alter table "post" drop column "cover_alt", drop column "seo_title", drop column "seo_description", drop column "seo_noindex";');
    }
}
exports.Migration20260907130000_add_post_seo = Migration20260907130000_add_post_seo;
//# sourceMappingURL=20260907130000_add_post_seo.js.map
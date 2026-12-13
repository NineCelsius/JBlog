"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261105040000_post_view_rolling_dedupe = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261105040000_post_view_rolling_dedupe extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "post_view" drop constraint "post_view_post_id_visitor_id_hash_hour_bucket_unique";`);
        this.addSql(`alter table "post_view" drop column "hour_bucket";`);
        this.addSql(`create index "post_view_post_id_visitor_id_hash_created_at_index" on "post_view" ("post_id", "visitor_id_hash", "created_at");`);
    }
    async down() {
        this.addSql(`drop index "post_view_post_id_visitor_id_hash_created_at_index";`);
        this.addSql(`alter table "post_view" add column "hour_bucket" timestamptz null;`);
        this.addSql(`update "post_view" set "hour_bucket" = date_trunc('hour', "created_at");`);
        this.addSql(`delete from "post_view" a using "post_view" b where a."post_id" = b."post_id" and a."visitor_id_hash" = b."visitor_id_hash" and a."hour_bucket" = b."hour_bucket" and a."id" > b."id";`);
        this.addSql(`alter table "post_view" alter column "hour_bucket" set not null;`);
        this.addSql(`alter table "post_view" add constraint "post_view_post_id_visitor_id_hash_hour_bucket_unique" unique ("post_id", "visitor_id_hash", "hour_bucket");`);
    }
}
exports.Migration20261105040000_post_view_rolling_dedupe = Migration20261105040000_post_view_rolling_dedupe;
//# sourceMappingURL=20261105040000_post_view_rolling_dedupe.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907150000_add_post_trash = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907150000_add_post_trash extends migrations_1.Migration {
    async up() {
        this.addSql('alter table "post" add column "deleted_at" timestamptz null;');
        this.addSql('create index "post_deleted_at_index" on "post" ("deleted_at");');
    }
    async down() {
        this.addSql('drop index "post_deleted_at_index";');
        this.addSql('alter table "post" drop column "deleted_at";');
    }
}
exports.Migration20260907150000_add_post_trash = Migration20260907150000_add_post_trash;
//# sourceMappingURL=20260907150000_add_post_trash.js.map
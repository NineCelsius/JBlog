"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260911224000_add_media_description = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260911224000_add_media_description extends migrations_1.Migration {
    async up() {
        this.addSql("alter table media_asset add column if not exists description text not null default '';");
    }
    async down() {
    }
}
exports.Migration20260911224000_add_media_description = Migration20260911224000_add_media_description;
//# sourceMappingURL=20260911224000_add_media_description.js.map
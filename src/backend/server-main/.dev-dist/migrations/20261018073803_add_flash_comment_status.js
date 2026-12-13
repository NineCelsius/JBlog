"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261018073803_add_flash_comment_status = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261018073803_add_flash_comment_status extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "flash_comment" add column "status" text not null default 'published';`);
        this.addSql(`create index "flash_comment_flash_note_id_status_created_at_index" on "flash_comment" ("flash_note_id", "status", "created_at");`);
    }
    async down() {
        throw new Error('闪念评论审核状态迁移不可逆；回退应用时保留状态列，避免待审或隐藏评论被公开');
    }
}
exports.Migration20261018073803_add_flash_comment_status = Migration20261018073803_add_flash_comment_status;
//# sourceMappingURL=20261018073803_add_flash_comment_status.js.map
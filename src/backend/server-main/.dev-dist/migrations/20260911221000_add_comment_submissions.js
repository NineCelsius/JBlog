"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260911221000_add_comment_submissions = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260911221000_add_comment_submissions extends migrations_1.Migration {
    async up() {
        this.addSql(`create table comment_submission (id text primary key, request_hash text not null, comment_id int null, created_at timestamptz not null);`);
        this.addSql(`alter table comment_submission add constraint comment_submission_comment_id_foreign foreign key (comment_id) references comment (id) on update cascade on delete set null;`);
    }
    async down() {
        throw new Error('删除提交凭据会失去去重保护，请使用向前修复或隔离恢复');
    }
}
exports.Migration20260911221000_add_comment_submissions = Migration20260911221000_add_comment_submissions;
//# sourceMappingURL=20260911221000_add_comment_submissions.js.map
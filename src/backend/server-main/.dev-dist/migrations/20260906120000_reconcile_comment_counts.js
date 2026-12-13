"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260906120000_reconcile_comment_counts = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260906120000_reconcile_comment_counts extends migrations_1.Migration {
    async up() {
        this.addSql('lock table "post" in share row exclusive mode;');
        this.addSql('update "post" p set "comment_count" = (select count(*) from "comment" c where c."post_id" = p."id");');
    }
    async down() {
    }
}
exports.Migration20260906120000_reconcile_comment_counts = Migration20260906120000_reconcile_comment_counts;
//# sourceMappingURL=20260906120000_reconcile_comment_counts.js.map
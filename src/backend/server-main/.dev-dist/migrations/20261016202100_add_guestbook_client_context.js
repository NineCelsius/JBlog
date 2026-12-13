"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261016202100_add_guestbook_client_context = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261016202100_add_guestbook_client_context extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "guestbook_message" add column "browser" text null, add column "region" text null;`);
    }
    async down() {
        throw new Error('留言来源字段迁移不可逆；回退应用时保留已记录的浏览器与地区');
    }
}
exports.Migration20261016202100_add_guestbook_client_context = Migration20261016202100_add_guestbook_client_context;
//# sourceMappingURL=20261016202100_add_guestbook_client_context.js.map
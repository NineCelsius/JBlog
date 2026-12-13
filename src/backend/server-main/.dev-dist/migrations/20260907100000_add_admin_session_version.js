"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907100000_add_admin_session_version = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907100000_add_admin_session_version extends migrations_1.Migration {
    async up() {
        this.addSql('alter table "admin_user" add column "session_version" int not null default 0;');
    }
    async down() {
        this.addSql('alter table "admin_user" drop column "session_version";');
    }
}
exports.Migration20260907100000_add_admin_session_version = Migration20260907100000_add_admin_session_version;
//# sourceMappingURL=20260907100000_add_admin_session_version.js.map
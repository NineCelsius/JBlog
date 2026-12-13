"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261105080000_add_presence_invisible = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261105080000_add_presence_invisible extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "site_presence" add column "invisible" boolean not null default false;`);
    }
    async down() {
        this.addSql(`alter table "site_presence" drop column "invisible";`);
    }
}
exports.Migration20261105080000_add_presence_invisible = Migration20261105080000_add_presence_invisible;
//# sourceMappingURL=20261105080000_add_presence_invisible.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907120000_add_taxonomy_aliases = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907120000_add_taxonomy_aliases extends migrations_1.Migration {
    async up() {
        this.addSql('create table "taxonomy_alias" ("id" serial primary key, "kind" text not null, "alias" text not null, "target" text not null);');
        this.addSql('alter table "taxonomy_alias" add constraint "taxonomy_alias_kind_alias_unique" unique ("kind", "alias");');
    }
    async down() {
        this.addSql('drop table "taxonomy_alias";');
    }
}
exports.Migration20260907120000_add_taxonomy_aliases = Migration20260907120000_add_taxonomy_aliases;
//# sourceMappingURL=20260907120000_add_taxonomy_aliases.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907210000_add_content_context = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907210000_add_content_context extends migrations_1.Migration {
    async up() {
        this.addSql('create table "content_context" ("id" text not null, "generation" uuid not null, "require_context" boolean not null default false, constraint "content_context_pkey" primary key ("id"));');
        this.addSql("insert into content_context (id,generation,require_context) values ('default',gen_random_uuid(),false);");
    }
    async down() {
        this.addSql('drop table content_context;');
    }
}
exports.Migration20260907210000_add_content_context = Migration20260907210000_add_content_context;
//# sourceMappingURL=20260907210000_add_content_context.js.map
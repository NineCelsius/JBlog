"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260911223000_add_content_relations = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260911223000_add_content_relations extends migrations_1.Migration {
    up() {
        for (const table of ['post', 'project', 'gallery_photo'])
            this.addSql(`alter table "${table}" add column "related_content" jsonb not null default '[]'::jsonb;`);
    }
    down() {
        for (const table of ['post', 'project', 'gallery_photo'])
            this.addSql(`alter table "${table}" drop column "related_content";`);
    }
}
exports.Migration20260911223000_add_content_relations = Migration20260911223000_add_content_relations;
//# sourceMappingURL=20260911223000_add_content_relations.js.map
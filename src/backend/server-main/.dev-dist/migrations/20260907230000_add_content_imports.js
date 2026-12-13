"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907230000_add_content_imports = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907230000_add_content_imports extends migrations_1.Migration {
    async up() {
        this.addSql('create table "content_import" ("id" uuid not null, "actor_id" uuid not null, "session_version" int not null, "strategy" text not null, "include_settings" boolean not null, "file_hash" text not null, "payload" jsonb null, "plan" jsonb not null, "created_at" timestamptz not null, "expires_at" timestamptz not null, "started_at" timestamptz null, "completed_at" timestamptz null, "result" jsonb null, "last_error" text null, constraint "content_import_pkey" primary key ("id"));');
        this.addSql('create index content_import_actor_id_index on content_import (actor_id);');
        this.addSql('create index content_import_expires_at_index on content_import (expires_at);');
    }
    async down() {
        this.addSql('drop table content_import;');
    }
}
exports.Migration20260907230000_add_content_imports = Migration20260907230000_add_content_imports;
//# sourceMappingURL=20260907230000_add_content_imports.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907200000_add_audit_entries = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907200000_add_audit_entries extends migrations_1.Migration {
    async up() {
        this.addSql('create table "audit_entry" ("id" uuid not null, "actor_id" uuid null, "actor_name" text null, "session_id" uuid null, "trace_id" uuid null, "action" text not null, "resource_type" text not null, "resource_id" text null, "state" text not null, "status_code" int null, "summary" jsonb not null, "created_at" timestamptz not null, "finished_at" timestamptz null, constraint "audit_entry_pkey" primary key ("id"));');
        for (const field of ['actor_id', 'action', 'state', 'created_at'])
            this.addSql(`create index "audit_entry_${field}_index" on "audit_entry" ("${field}");`);
    }
    async down() {
        this.addSql('drop table audit_entry;');
    }
}
exports.Migration20260907200000_add_audit_entries = Migration20260907200000_add_audit_entries;
//# sourceMappingURL=20260907200000_add_audit_entries.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907160000_add_post_batch_operations = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907160000_add_post_batch_operations extends migrations_1.Migration {
    async up() {
        this.addSql('create table "post_batch_operation" ("id" uuid not null, "actor_id" uuid not null, "actor_name" text not null, "session_version" int not null, "action" text not null, "plan" jsonb not null, "results" jsonb not null, "created_at" timestamptz not null, "expires_at" timestamptz not null, "started_at" timestamptz null, "finished_at" timestamptz null, constraint "post_batch_operation_pkey" primary key ("id"));');
        this.addSql('create index "post_batch_operation_actor_id_index" on "post_batch_operation" ("actor_id");');
        this.addSql('create index "post_batch_operation_created_at_index" on "post_batch_operation" ("created_at");');
    }
    async down() {
        this.addSql('drop table "post_batch_operation";');
    }
}
exports.Migration20260907160000_add_post_batch_operations = Migration20260907160000_add_post_batch_operations;
//# sourceMappingURL=20260907160000_add_post_batch_operations.js.map
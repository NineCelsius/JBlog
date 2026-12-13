"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907170000_add_comment_moderation = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907170000_add_comment_moderation extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table comment add column status text not null default 'published', add column revision int not null default 0, add column moderated_at timestamptz null;`);
        this.addSql('create index comment_status_index on comment (status);');
        this.addSql('create table comment_policy (id text not null, require_approval boolean not null default false, revision int not null default 0, updated_at timestamptz not null, constraint comment_policy_pkey primary key (id));');
        this.addSql("insert into comment_policy (id, require_approval, revision, updated_at) values ('default', false, 0, now());");
    }
    async down() {
        this.addSql('drop table comment_policy;');
        this.addSql('drop index comment_status_index;');
        this.addSql('alter table comment drop column status, drop column revision, drop column moderated_at;');
    }
}
exports.Migration20260907170000_add_comment_moderation = Migration20260907170000_add_comment_moderation;
//# sourceMappingURL=20260907170000_add_comment_moderation.js.map
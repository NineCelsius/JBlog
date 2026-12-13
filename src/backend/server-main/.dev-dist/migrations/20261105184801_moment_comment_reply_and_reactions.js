"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261105184801_moment_comment_reply_and_reactions = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261105184801_moment_comment_reply_and_reactions extends migrations_1.Migration {
    async up() {
        this.addSql(`create table "moment_reaction" ("id" serial primary key, "moment_id" text not null, "visitor_id_hash" text not null, "emoji" text not null, "created_at" timestamptz not null);`);
        this.addSql(`create index "moment_reaction_moment_id_emoji_index" on "moment_reaction" ("moment_id", "emoji");`);
        this.addSql(`alter table "moment_reaction" add constraint "moment_reaction_unique" unique ("moment_id", "visitor_id_hash", "emoji");`);
        this.addSql(`alter table "moment_reaction" add constraint "moment_reaction_moment_id_foreign" foreign key ("moment_id") references "moment" ("id") on update cascade on delete cascade;`);
        this.addSql(`alter table "moment_comment" add column "reply_to_id" text null;`);
        this.addSql(`alter table "moment_comment" add constraint "moment_comment_reply_to_id_foreign" foreign key ("reply_to_id") references "moment_comment" ("id") on update cascade on delete set null;`);
        this.addSql(`create index "moment_comment_reply_to_id_index" on "moment_comment" ("reply_to_id");`);
    }
    async down() {
        throw new Error('朋友圈回复与回应迁移不可逆；回退应用时保留回复关系列与回应记录');
    }
}
exports.Migration20261105184801_moment_comment_reply_and_reactions = Migration20261105184801_moment_comment_reply_and_reactions;
//# sourceMappingURL=20261105184801_moment_comment_reply_and_reactions.js.map
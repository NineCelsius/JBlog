"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260907090000_add_post_folders = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260907090000_add_post_folders extends migrations_1.Migration {
    async up() {
        this.addSql('create table "post_folder" ("id" serial primary key, "label" text not null);');
        this.addSql('alter table "post_folder" add constraint "post_folder_label_unique" unique ("label");');
        this.addSql('insert into "post_folder" ("label") select distinct "folder" from "post";');
    }
    async down() {
        this.addSql('drop table "post_folder";');
    }
}
exports.Migration20260907090000_add_post_folders = Migration20260907090000_add_post_folders;
//# sourceMappingURL=20260907090000_add_post_folders.js.map
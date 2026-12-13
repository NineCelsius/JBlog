"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260909154000_add_guestbook_media_reference = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260909154000_add_guestbook_media_reference extends migrations_1.Migration {
    async up() {
        this.addSql('alter table "media_reference" add column "guestbook_message_id" int null;');
        this.addSql('alter table "media_reference" add constraint "media_reference_guestbook_message_id_foreign" foreign key ("guestbook_message_id") references "guestbook_message" ("id") on update cascade on delete cascade;');
    }
    async down() {
        this.addSql('alter table "media_reference" drop column "guestbook_message_id";');
    }
}
exports.Migration20260909154000_add_guestbook_media_reference = Migration20260909154000_add_guestbook_media_reference;
//# sourceMappingURL=20260909154000_add_guestbook_media_reference.js.map
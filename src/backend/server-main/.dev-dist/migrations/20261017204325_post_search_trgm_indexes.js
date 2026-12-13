"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261017204325_post_search_trgm_indexes = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261017204325_post_search_trgm_indexes extends migrations_1.Migration {
    async up() {
        this.addSql(`create extension if not exists pg_trgm;`);
        this.addSql(`create index "post_content_raw_trgm_idx" on "post" using gin ("content_raw" gin_trgm_ops);`);
        this.addSql(`create index "post_summary_trgm_idx" on "post" using gin ("summary" gin_trgm_ops);`);
        this.addSql(`create index "post_title_trgm_idx" on "post" using gin ("title" gin_trgm_ops);`);
    }
    async down() {
        this.addSql(`drop index "post_content_raw_trgm_idx";`);
        this.addSql(`drop index "post_summary_trgm_idx";`);
        this.addSql(`drop index "post_title_trgm_idx";`);
    }
}
exports.Migration20261017204325_post_search_trgm_indexes = Migration20261017204325_post_search_trgm_indexes;
//# sourceMappingURL=20261017204325_post_search_trgm_indexes.js.map
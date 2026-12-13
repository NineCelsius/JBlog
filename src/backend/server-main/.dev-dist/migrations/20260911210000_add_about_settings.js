"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20260911210000_add_about_settings = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20260911210000_add_about_settings extends migrations_1.Migration {
    async up() {
        this.addSql(`update site_settings set "values" = "values" || '{"about":{"visible":false,"introduction":"","sections":[]}}'::jsonb where not ("values" ? 'about');`);
    }
    async down() {
    }
}
exports.Migration20260911210000_add_about_settings = Migration20260911210000_add_about_settings;
//# sourceMappingURL=20260911210000_add_about_settings.js.map
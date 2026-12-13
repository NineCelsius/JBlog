"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261019120000_localize_initial_site_settings = void 0;
const migrations_1 = require("@mikro-orm/migrations");
const ZH = { ownerName: '博主', avatarAlt: '博主头像', reason: '初始站点资料' };
const EN = { ownerName: 'Blogger', avatarAlt: 'Blogger avatar', reason: 'Initial site settings' };
class Migration20261019120000_localize_initial_site_settings extends migrations_1.Migration {
    async up() {
        if (process.env.SITE_DEFAULT_LOCALE?.trim() !== 'en')
            return;
        this.addSql(`with eligible as (
      select s.id,
        (case when s."values"->>'ownerName'='${ZH.ownerName}' then '{"ownerName":"${EN.ownerName}"}'::jsonb else '{}'::jsonb end)
        || (case when s."values"->>'avatarAlt'='${ZH.avatarAlt}' then '{"avatarAlt":"${EN.avatarAlt}"}'::jsonb else '{}'::jsonb end) as patch
      from site_settings s join site_settings_revision r on r.revision=0
      where s.id='default' and s.revision=0 and r.reason='${ZH.reason}'
        and not exists(select 1 from site_settings_revision where revision<>0)
        and (s."values"-'about')=(r."values"-'about')
      for update of s
    ), settings as (
      update site_settings s set "values"=s."values" || e.patch from eligible e where s.id=e.id returning s.id
    ) update site_settings_revision r set "values"=r."values" || e.patch, reason='${EN.reason}'
      from eligible e where r.revision=0;`);
    }
    async down() {
    }
}
exports.Migration20261019120000_localize_initial_site_settings = Migration20261019120000_localize_initial_site_settings;
//# sourceMappingURL=20261019120000_localize_initial_site_settings.js.map
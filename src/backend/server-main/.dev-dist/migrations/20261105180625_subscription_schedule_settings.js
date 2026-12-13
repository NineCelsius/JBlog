"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261105180625_subscription_schedule_settings = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261105180625_subscription_schedule_settings extends migrations_1.Migration {
    async up() {
        this.addSql(`create table "subscription_settings" ("id" text not null, "base_currency" text null, "rates" jsonb not null default '{}', "rates_updated_at" date null, "calendar_token_hash" text null, "revision" int not null default 0, "updated_at" timestamptz not null, constraint "subscription_settings_pkey" primary key ("id"));`);
        this.addSql(`alter table "subscription" add column "trial_end_date" date null, add column "end_date" date null;`);
    }
    async down() {
        throw new Error('订阅日程迁移不可逆；回退应用时保留试用到期日、结束日与订阅运行配置');
    }
}
exports.Migration20261105180625_subscription_schedule_settings = Migration20261105180625_subscription_schedule_settings;
//# sourceMappingURL=20261105180625_subscription_schedule_settings.js.map
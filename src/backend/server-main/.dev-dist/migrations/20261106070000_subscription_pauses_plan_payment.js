"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261106070000_subscription_pauses_plan_payment = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20261106070000_subscription_pauses_plan_payment extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "subscription" add column "paused_periods" jsonb not null default '[]', add column "plan_name" text null, add column "payment_method" text null;`);
    }
    async down() {
        throw new Error('订阅暂停区间迁移不可逆；回退应用时保留暂停区间、套餐名与付款方式');
    }
}
exports.Migration20261106070000_subscription_pauses_plan_payment = Migration20261106070000_subscription_pauses_plan_payment;
//# sourceMappingURL=20261106070000_subscription_pauses_plan_payment.js.map
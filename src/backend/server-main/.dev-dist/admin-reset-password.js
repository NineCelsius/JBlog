"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const postgresql_1 = require("@mikro-orm/postgresql");
const admin_cli_1 = require("./admin-cli");
const mikro_orm_options_1 = require("./config/mikro-orm.options");
async function readNewPassword() {
    const fromEnvironment = process.env.ADMIN_RESET_PASSWORD;
    if (fromEnvironment)
        return fromEnvironment;
    if (!process.stdin.isTTY)
        throw new admin_cli_1.AdminCliError('非交互环境请通过 ADMIN_RESET_PASSWORD 提供新密码');
    const first = await (0, admin_cli_1.readHiddenLine)(`新密码（至少 ${admin_cli_1.ADMIN_PASSWORD_MIN_LENGTH} 个字符）：`);
    const second = await (0, admin_cli_1.readHiddenLine)('再次输入新密码：');
    if (first !== second)
        throw new admin_cli_1.AdminCliError('两次输入的密码不一致');
    return first;
}
async function main() {
    const username = process.env.ADMIN_RESET_USERNAME?.trim() || undefined;
    const password = await readNewPassword();
    const orm = await postgresql_1.MikroORM.init(mikro_orm_options_1.mikroOrmOptions);
    try {
        const result = await (0, admin_cli_1.resetAdminPassword)(orm.em.fork(), { username, password });
        process.stdout.write(`管理员 ${result.username} 密码已重置；已撤销 ${result.revokedSessions} 个会话，所有已登录设备需重新登录\n`);
    }
    finally {
        await orm.close(true);
    }
}
void main().catch((error) => {
    process.stderr.write(`重置管理员密码失败：${(0, admin_cli_1.describeCliFailure)(error, '数据库或运行环境异常，请检查连接配置与迁移状态')}\n`);
    process.exitCode = 1;
});
//# sourceMappingURL=admin-reset-password.js.map
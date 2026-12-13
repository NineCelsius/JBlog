"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const postgresql_1 = require("@mikro-orm/postgresql");
const admin_cli_1 = require("./admin-cli");
const mikro_orm_options_1 = require("./config/mikro-orm.options");
const admin_user_entity_1 = require("./entities/admin-user.entity");
async function main() {
    const username = process.env.ADMIN_DEFAULT_USERNAME?.trim();
    if (!username || username.length > 64) {
        throw new admin_cli_1.AdminCliError('请显式配置 ADMIN_DEFAULT_USERNAME（1–64 个字符）');
    }
    const password = (0, admin_cli_1.assertAdminPassword)(process.env.ADMIN_DEFAULT_PASSWORD, ' ADMIN_DEFAULT_PASSWORD ');
    const orm = await postgresql_1.MikroORM.init(mikro_orm_options_1.mikroOrmOptions);
    try {
        const em = orm.em.fork();
        if (await em.findOne(admin_user_entity_1.AdminUser, { username })) {
            throw new admin_cli_1.AdminCliError('该管理员已存在；初始化命令不会覆盖已有密码');
        }
        (0, admin_cli_1.createAdminAccount)(em, { username, passwordHash: await (0, admin_cli_1.hashAdminPassword)(password) });
        await em.flush();
        process.stdout.write('管理员初始化完成\n');
    }
    finally {
        await orm.close(true);
    }
}
void main().catch((error) => {
    process.stderr.write(`管理员初始化失败：${(0, admin_cli_1.describeCliFailure)(error, '数据库或运行环境异常，请检查连接配置与迁移状态')}\n`);
    process.exitCode = 1;
});
//# sourceMappingURL=admin-bootstrap.js.map
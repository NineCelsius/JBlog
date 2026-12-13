"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADMIN_PASSWORD_MAX_LENGTH = exports.ADMIN_PASSWORD_MIN_LENGTH = exports.AdminCliError = void 0;
exports.adminPasswordProblem = adminPasswordProblem;
exports.assertAdminPassword = assertAdminPassword;
exports.hashAdminPassword = hashAdminPassword;
exports.createAdminAccount = createAdminAccount;
exports.describeCliFailure = describeCliFailure;
exports.readHiddenLine = readHiddenLine;
exports.resetAdminPassword = resetAdminPassword;
const node_readline_1 = require("node:readline");
const node_stream_1 = require("node:stream");
const core_1 = require("@mikro-orm/core");
const argon2 = __importStar(require("argon2"));
const admin_session_entity_1 = require("./entities/admin-session.entity");
const admin_user_entity_1 = require("./entities/admin-user.entity");
const audit_entry_entity_1 = require("./entities/audit-entry.entity");
const refresh_token_entity_1 = require("./entities/refresh-token.entity");
const i18n_1 = require("./common/i18n");
class AdminCliError extends Error {
    name = 'AdminCliError';
}
exports.AdminCliError = AdminCliError;
exports.ADMIN_PASSWORD_MIN_LENGTH = 6;
exports.ADMIN_PASSWORD_MAX_LENGTH = 128;
function adminPasswordProblem(password) {
    if (!password || password === '<required>')
        return 'missing';
    if (password.length < exports.ADMIN_PASSWORD_MIN_LENGTH)
        return 'tooShort';
    if (password.length > exports.ADMIN_PASSWORD_MAX_LENGTH)
        return 'tooLong';
    return null;
}
function assertAdminPassword(password, label = '新密码') {
    const problem = adminPasswordProblem(password);
    if (problem === 'missing')
        throw new AdminCliError(`请提供${label}`);
    if (problem === 'tooShort')
        throw new AdminCliError(`${label}至少需要 ${exports.ADMIN_PASSWORD_MIN_LENGTH} 个字符`);
    if (problem === 'tooLong')
        throw new AdminCliError(`${label}不能超过 ${exports.ADMIN_PASSWORD_MAX_LENGTH} 个字符`);
    return password;
}
function hashAdminPassword(password) {
    return argon2.hash(password, { type: argon2.argon2id, memoryCost: 65536, timeCost: 3, parallelism: 4 });
}
function createAdminAccount(em, input) {
    return em.create(admin_user_entity_1.AdminUser, {
        username: input.username,
        sessionVersion: 0,
        passwordHash: input.passwordHash,
        createdAt: new Date(),
    });
}
function describeCliFailure(error, fallback) {
    return error instanceof AdminCliError ? error.message : fallback;
}
function readHiddenLine(prompt, input = process.stdin, output = process.stderr) {
    return new Promise((resolve, reject) => {
        output.write(prompt);
        const muted = new node_stream_1.Writable({ write: (_chunk, _encoding, done) => done() });
        const reader = (0, node_readline_1.createInterface)({ input, output: muted, terminal: true });
        let answered = false;
        reader.once('line', (line) => {
            answered = true;
            output.write('\n');
            resolve(line);
            reader.close();
        });
        reader.once('close', () => {
            if (!answered)
                reject(new AdminCliError('未读取到密码输入'));
        });
        reader.once('SIGINT', () => reader.close());
    });
}
async function resetAdminPassword(em, input) {
    const password = assertAdminPassword(input.password);
    const username = input.username?.trim();
    return em.transactional(async (tx) => {
        let user;
        if (username) {
            user = await tx.findOne(admin_user_entity_1.AdminUser, { username }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!user)
                throw new AdminCliError(`管理员 ${username} 不存在`);
        }
        else {
            const users = await tx.find(admin_user_entity_1.AdminUser, {}, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, limit: 2 });
            if (users.length === 0)
                throw new AdminCliError('尚无管理员账号，请先运行 admin-bootstrap 初始化');
            if (users.length > 1)
                throw new AdminCliError('存在多个管理员，请通过 ADMIN_RESET_USERNAME 指定账号');
            user = users[0];
        }
        if (await argon2.verify(user.passwordHash, password).catch(() => false))
            throw new AdminCliError('新密码不能与当前密码相同');
        const now = new Date();
        user.passwordHash = await hashAdminPassword(password);
        user.sessionVersion += 1;
        const revokedSessions = await tx.nativeUpdate(admin_session_entity_1.AdminSession, { adminUser: user, revokedAt: null }, { revokedAt: now });
        const revokedTokens = await tx.nativeUpdate(refresh_token_entity_1.RefreshToken, { adminUser: user, revokedAt: null }, { revokedAt: now });
        tx.create(audit_entry_entity_1.AuditEntry, {
            action: 'auth.password-reset',
            resourceType: 'account',
            resourceId: user.id,
            actorName: (0, i18n_1.zh)('audit.actor.cli'),
            state: 'success',
            summary: { fields: ['password'], counts: { revokedSessions, revokedTokens } },
            createdAt: now,
            finishedAt: now,
        });
        await tx.flush();
        return { id: user.id, username: user.username, sessionVersion: user.sessionVersion, revokedSessions, revokedTokens };
    });
}
//# sourceMappingURL=admin-cli.js.map
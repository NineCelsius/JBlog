"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadLocalEnvironment = loadLocalEnvironment;
exports.requireDatabaseUrl = requireDatabaseUrl;
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const node_util_1 = require("node:util");
function loadLocalEnvironment(directory = process.cwd()) {
    for (const name of ['.env.local', '.env']) {
        const path = (0, node_path_1.resolve)(directory, name);
        if (!(0, node_fs_1.existsSync)(path))
            continue;
        for (const [key, value] of Object.entries((0, node_util_1.parseEnv)((0, node_fs_1.readFileSync)(path, 'utf8')))) {
            if (process.env[key] === undefined)
                process.env[key] = value;
        }
    }
}
function requireDatabaseUrl(value = process.env.DATABASE_URL) {
    try {
        if (!value)
            throw new Error('missing');
        const url = new URL(value);
        if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname || url.pathname.length < 2)
            throw new Error('invalid');
        return value;
    }
    catch {
        throw new Error('DATABASE_URL 必须显式配置为有效的 PostgreSQL 数据库地址');
    }
}
//# sourceMappingURL=environment.js.map
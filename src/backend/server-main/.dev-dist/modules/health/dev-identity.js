"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.devIdentity = devIdentity;
const node_crypto_1 = require("node:crypto");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
function devIdentity() {
    const digest = (value) => (0, node_crypto_1.createHash)('sha256').update(value).digest('hex');
    const root = (0, node_fs_1.realpathSync)((0, node_path_1.resolve)(process.cwd(), '../../..')).replaceAll('\\', '/');
    const database = new URL(process.env.DATABASE_URL);
    return {
        service: 'server-main',
        workspace: digest(process.platform === 'win32' ? root.toLowerCase() : root),
        database: digest(`${database.protocol}//${database.username}@${database.host}${database.pathname}`),
        pid: process.pid,
        session: process.env.TIXXIN_DEV_SESSION ?? null,
    };
}
//# sourceMappingURL=dev-identity.js.map
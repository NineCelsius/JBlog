"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseTrustedProxyCidrs = parseTrustedProxyCidrs;
const node_net_1 = require("node:net");
function parseTrustedProxyCidrs(value) {
    const entries = (value ?? '')
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean);
    for (const entry of entries) {
        const [address = '', prefix, extra] = entry.split('/');
        const family = (0, node_net_1.isIP)(address);
        if (!family ||
            extra !== undefined ||
            (prefix !== undefined && (!/^\d+$/.test(prefix) || Number(prefix) > (family === 4 ? 32 : 128))))
            throw new Error('TRUSTED_PROXY_CIDRS 必须是逗号分隔的 IP 地址或 CIDR');
    }
    return entries;
}
//# sourceMappingURL=trusted-proxy.js.map
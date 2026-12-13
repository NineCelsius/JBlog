"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publicAddress = publicAddress;
const node_net_1 = require("node:net");
const BLOCKED_V4 = [
    [0x00000000, 8],
    [0x0a000000, 8],
    [0x64400000, 10],
    [0x7f000000, 8],
    [0xa9fe0000, 16],
    [0xac100000, 12],
    [0xc0000000, 24],
    [0xc0000200, 24],
    [0xc0586300, 24],
    [0xc0a80000, 16],
    [0xc6120000, 15],
    [0xc6336400, 24],
    [0xcb007100, 24],
    [0xe0000000, 3],
];
const maskOf = (bits) => (bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0);
const toV4 = (parts) => (((parts[0] ?? 0) << 24) | ((parts[1] ?? 0) << 16) | ((parts[2] ?? 0) << 8) | (parts[3] ?? 0)) >>> 0;
function publicV4(address) {
    const parts = address.split('.').map(Number);
    if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255))
        return false;
    const value = toV4(parts);
    return !BLOCKED_V4.some(([base, bits]) => ((value & maskOf(bits)) >>> 0) === base);
}
function publicV6(address) {
    if ((0, node_net_1.isIP)(address) !== 6)
        return false;
    const value = new URL(`https://[${address}]`).hostname.slice(1, -1);
    const [first, second] = value.split(':').map((part) => Number.parseInt(part || '0', 16));
    if (first === undefined || second === undefined)
        return false;
    if (first < 0x2000 || first > 0x3fff)
        return false;
    if (first === 0x2001 && (second <= 0x1ff || second === 0xdb8))
        return false;
    return first !== 0x2002 && first !== 0x3fff;
}
function publicAddress(address) {
    return (0, node_net_1.isIP)(address) === 4 ? publicV4(address) : publicV6(address);
}
//# sourceMappingURL=public-address.js.map
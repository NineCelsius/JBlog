"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_CLIENT_REGION_HEADER = void 0;
exports.parseBrowser = parseBrowser;
exports.clientRegion = clientRegion;
exports.DEFAULT_CLIENT_REGION_HEADER = 'x-client-region';
const FAMILIES = [
    { name: 'Edge', pattern: /\bEdg(?:e|A|iOS)?\/(\d+)/ },
    { name: 'Opera', pattern: /\bOPR\/(\d+)/ },
    { name: 'Firefox', pattern: /\b(?:Firefox|FxiOS)\/(\d+)/ },
    { name: 'Chrome', pattern: /\b(?:Chrome|CriOS)\/(\d+)/ },
    { name: 'Safari', pattern: /\bVersion\/(\d+)[.\d]*.*\bSafari\// },
];
function parseBrowser(userAgent) {
    if (!userAgent || userAgent.length > 512)
        return '';
    for (const family of FAMILIES) {
        const match = family.pattern.exec(userAgent);
        if (match)
            return `${family.name} ${match[1]}`;
    }
    return '';
}
function clientRegion(request, headerName = exports.DEFAULT_CLIENT_REGION_HEADER) {
    const trust = request.app?.get?.('trust proxy fn');
    const remote = request.socket?.remoteAddress;
    if (!trust || !remote || !trust(remote, 0))
        return '';
    const value = request.get(headerName);
    if (!value)
        return '';
    const region = value.trim().replace(/\s+/g, ' ');
    return region.length > 40 ? '' : region;
}
//# sourceMappingURL=client-context.js.map
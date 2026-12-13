"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TRAFFIC_RETENTION_DAYS = exports.OTHER_KEY = exports.TRAFFIC_KEYS_PER_DAY = void 0;
exports.normalizeReferrer = normalizeReferrer;
exports.deviceKey = deviceKey;
exports.shiftDay = shiftDay;
exports.TRAFFIC_KEYS_PER_DAY = { page: 1000, referrer: 200, region: 500 };
exports.OTHER_KEY = '(other)';
exports.TRAFFIC_RETENTION_DAYS = 365;
const HOSTNAME = /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/;
function normalizeReferrer(value) {
    if (value === undefined)
        return null;
    const host = value.trim().toLowerCase().replace(/\.$/, '');
    if (host === '')
        return '';
    if (!HOSTNAME.test(host))
        return null;
    return host.startsWith('www.') ? host.slice(4) : host;
}
function deviceKey(userAgent) {
    const ua = userAgent ?? '';
    const device = /Mobi|Android|iPhone|iPad|iPod/i.test(ua) ? 'mobile' : 'desktop';
    const browser = /Edg(?:e|A|iOS)?\//.test(ua)
        ? 'edge'
        : /Firefox\/|FxiOS\//.test(ua)
            ? 'firefox'
            : /Chrome\/|CriOS\/|Chromium\//.test(ua)
                ? 'chrome'
                : /Safari\//.test(ua)
                    ? 'safari'
                    : 'other';
    return `${device}/${browser}`;
}
function shiftDay(day, offset) {
    const date = new Date(`${day}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
}
//# sourceMappingURL=traffic-keys.js.map
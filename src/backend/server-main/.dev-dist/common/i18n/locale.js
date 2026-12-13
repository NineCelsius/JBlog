"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_API_LOCALE = exports.API_LOCALES = void 0;
exports.resolveApiLocale = resolveApiLocale;
exports.requestLocale = requestLocale;
exports.API_LOCALES = ['zh-CN', 'en'];
exports.DEFAULT_API_LOCALE = 'zh-CN';
const LOCALE_KEY = Symbol('apiLocale');
function resolveApiLocale(header) {
    const raw = Array.isArray(header) ? header.join(',') : header;
    if (typeof raw !== 'string' || !raw.trim())
        return exports.DEFAULT_API_LOCALE;
    const candidates = raw
        .slice(0, 512)
        .split(',')
        .map((part, index) => {
        const [tag = '', ...parameters] = part.trim().split(';');
        const quality = parameters.map((item) => /^\s*q\s*=\s*([0-9.]+)\s*$/i.exec(item)?.[1]).find(Boolean);
        const weight = quality === undefined ? 1 : Number(quality);
        return {
            primary: tag.trim().toLowerCase().split('-')[0] ?? '',
            weight: Number.isFinite(weight) ? weight : 0,
            index,
        };
    })
        .filter((item) => item.weight > 0)
        .sort((a, b) => b.weight - a.weight || a.index - b.index);
    for (const { primary } of candidates) {
        if (primary === 'en')
            return 'en';
        if (primary === 'zh')
            return 'zh-CN';
    }
    return exports.DEFAULT_API_LOCALE;
}
function requestLocale(request) {
    if (!request || typeof request !== 'object')
        return exports.DEFAULT_API_LOCALE;
    const target = request;
    if (target[LOCALE_KEY])
        return target[LOCALE_KEY];
    const locale = resolveApiLocale(target.headers?.['accept-language']);
    target[LOCALE_KEY] = locale;
    return locale;
}
//# sourceMappingURL=locale.js.map
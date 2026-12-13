"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.translate = translate;
exports.zh = zh;
exports.msg = msg;
exports.isLocalizedMessage = isLocalizedMessage;
exports.messageCode = messageCode;
exports.storedMessage = storedMessage;
exports.translateStored = translateStored;
exports.rethrowable = rethrowable;
const messages_1 = require("./messages");
const locale_1 = require("./locale");
const PLACEHOLDER = /\{(\w+)\}/g;
function entryOf(key) {
    return Object.hasOwn(messages_1.MESSAGES, key) ? messages_1.MESSAGES[key] : undefined;
}
function render(template, params) {
    if (!params)
        return template;
    return template.replace(PLACEHOLDER, (whole, name) => Object.hasOwn(params, name) ? String(params[name]) : whole);
}
function translate(locale, key, params) {
    const entry = entryOf(key);
    if (!entry)
        return key;
    return render(locale === 'en' ? entry.en : entry.zh, params);
}
function zh(key, params) {
    return translate(locale_1.DEFAULT_API_LOCALE, key, params);
}
function msg(key, params) {
    return params
        ? { message: zh(key, params), messageKey: key, messageParams: params }
        : { message: zh(key), messageKey: key };
}
function isLocalizedMessage(value) {
    return (!!value &&
        typeof value === 'object' &&
        typeof value.message === 'string' &&
        typeof value.messageKey === 'string' &&
        !!entryOf(value.messageKey));
}
function messageCode(key) {
    return entryOf(key)?.code;
}
const storedIndexes = new Map();
function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function storedIndex(scope) {
    const cached = storedIndexes.get(scope);
    if (cached)
        return cached;
    const index = { exact: new Map(), patterns: [] };
    for (const [key, entry] of Object.entries(messages_1.MESSAGES)) {
        if (!key.startsWith(scope))
            continue;
        const names = [...entry.zh.matchAll(PLACEHOLDER)].map((match) => match[1]);
        if (!names.length) {
            if (!index.exact.has(entry.zh))
                index.exact.set(entry.zh, key);
            continue;
        }
        const parts = entry.zh.split(PLACEHOLDER).filter((_part, position) => position % 2 === 0);
        const literal = parts.join('').length;
        if (!literal)
            continue;
        const pattern = new RegExp(`^${parts.map(escapeRegExp).join('([\\s\\S]+?)')}$`);
        index.patterns.push({ key, names, pattern, literal });
    }
    index.patterns.sort((a, b) => b.literal - a.literal);
    storedIndexes.set(scope, index);
    return index;
}
function storedMessage(text, scope = '') {
    const index = storedIndex(scope);
    const exact = index.exact.get(text);
    if (exact)
        return { message: text, messageKey: exact };
    for (const candidate of index.patterns) {
        const match = candidate.pattern.exec(text);
        if (!match)
            continue;
        const params = {};
        candidate.names.forEach((name, position) => {
            params[name] = match[position + 1];
        });
        return { message: text, messageKey: candidate.key, messageParams: params };
    }
    return undefined;
}
function translateStored(locale, text, scope = '') {
    if (locale === locale_1.DEFAULT_API_LOCALE || !text)
        return text;
    const found = storedMessage(text, scope);
    return found ? translate(locale, found.messageKey, found.messageParams) : text;
}
function rethrowable(text) {
    return storedMessage(text) ?? text;
}
//# sourceMappingURL=translate.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.markdownToPlain = markdownToPlain;
exports.cleanText = cleanText;
exports.truncateText = truncateText;
exports.escapeMarkup = escapeMarkup;
exports.avatarInitial = avatarInitial;
exports.cardDate = cardDate;
function markdownToPlain(markdown) {
    return markdown
        .replace(/```[^\n]*\n?/g, ' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/<\/?[a-z][^>]*>/gi, ' ')
        .replace(/^\s{0,3}(?:#{1,6}\s+|>\s?|[-*+]\s+(?:\[[ xX]\]\s+)?|\d+[.)]\s+)/gm, '')
        .replace(/(\*\*|__|~~|`)/g, '')
        .replace(/(^|[\s(])[*_](\S[^*_]*?)[*_](?=[\s).,!?;:]|$)/g, '$1$2')
        .replace(/\s+/g, ' ')
        .trim();
}
const INVISIBLE = new Set([0x200b, 0x200c, 0x200d, 0x200e, 0x200f, 0x2028, 0x2029, 0xfeff]);
function cleanText(value) {
    return Array.from(value, (char) => {
        const code = char.codePointAt(0);
        return code < 0x20 || (code >= 0x7f && code <= 0x9f) || INVISIBLE.has(code) ? ' ' : char;
    })
        .join('')
        .replace(/\s+/g, ' ')
        .trim();
}
function truncateText(value, max) {
    const chars = Array.from(value);
    return chars.length > max ? chars.slice(0, max).join('').trimEnd() + '…' : value;
}
function escapeMarkup(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
function avatarInitial(name) {
    const first = Array.from(cleanText(name))[0];
    return first ? first.toLocaleUpperCase() : 'T';
}
function cardDate(value) {
    if (!value)
        return undefined;
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime()))
        return undefined;
    const pad = (part) => String(part).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
//# sourceMappingURL=og-text.js.map
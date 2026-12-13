"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTENT_MATCH_AFTER = exports.CONTENT_MATCH_BEFORE = void 0;
exports.contentMatchWindow = contentMatchWindow;
exports.CONTENT_MATCH_BEFORE = 80;
exports.CONTENT_MATCH_AFTER = 160;
function indexOfIgnoreCase(text, keyword) {
    const needle = keyword.toLowerCase();
    const lower = text.toLowerCase();
    if (lower.length === text.length)
        return lower.indexOf(needle);
    for (let index = 0; index + keyword.length <= text.length; index++)
        if (text.slice(index, index + keyword.length).toLowerCase() === needle)
            return index;
    return -1;
}
const isLowSurrogate = (code) => code >= 0xdc00 && code <= 0xdfff;
function contentMatchWindow(contentRaw, keyword) {
    const term = keyword;
    if (!contentRaw || !term.trim())
        return undefined;
    const index = indexOfIgnoreCase(contentRaw, term);
    if (index < 0)
        return undefined;
    let start = Math.max(0, index - exports.CONTENT_MATCH_BEFORE);
    let end = Math.min(contentRaw.length, index + term.length + exports.CONTENT_MATCH_AFTER);
    if (start > 0 && isLowSurrogate(contentRaw.charCodeAt(start)))
        start -= 1;
    if (end < contentRaw.length && isLowSurrogate(contentRaw.charCodeAt(end)))
        end += 1;
    return contentRaw.slice(start, end);
}
//# sourceMappingURL=post-search-match.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IMPORT_LIMITS = void 0;
exports.isWebUrl = isWebUrl;
exports.IMPORT_LIMITS = { categories: 1000, bookmarks: 10000 };
function isWebUrl(value) {
    try {
        const url = new URL(value);
        if (!['http:', 'https:'].includes(url.protocol))
            return false;
        return !url.username && !url.password;
    }
    catch {
        return false;
    }
}
//# sourceMappingURL=tab.rules.js.map
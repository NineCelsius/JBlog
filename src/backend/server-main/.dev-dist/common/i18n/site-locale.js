"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.siteDefaultLocale = siteDefaultLocale;
const locale_1 = require("./locale");
function siteDefaultLocale(env = process.env) {
    return env.SITE_DEFAULT_LOCALE?.trim() === 'en' ? 'en' : locale_1.DEFAULT_API_LOCALE;
}
//# sourceMappingURL=site-locale.js.map
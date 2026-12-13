"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REFRESH_VERSION_COOKIE_NAME = void 0;
exports.getRefreshVersionCookieOptions = getRefreshVersionCookieOptions;
exports.markRefreshCookieSettled = markRefreshCookieSettled;
exports.writeRefreshCookie = writeRefreshCookie;
exports.clearRefreshCookie = clearRefreshCookie;
exports.settleRefreshCookie = settleRefreshCookie;
const node_crypto_1 = require("node:crypto");
const auth_constants_1 = require("./auth.constants");
exports.REFRESH_VERSION_COOKIE_NAME = 'tixxin_rv';
function getRefreshVersionCookieOptions() {
    const { secure, sameSite } = (0, auth_constants_1.getRefreshCookieOptions)();
    return { httpOnly: false, sameSite, secure, path: '/', maxAge: auth_constants_1.REFRESH_TOKEN_TTL_MS };
}
function markRefreshCookieSettled(res) {
    res.cookie(exports.REFRESH_VERSION_COOKIE_NAME, (0, node_crypto_1.randomUUID)(), getRefreshVersionCookieOptions());
}
function writeRefreshCookie(res, token) {
    res.cookie(auth_constants_1.REFRESH_COOKIE_NAME, token, (0, auth_constants_1.getRefreshCookieOptions)());
    markRefreshCookieSettled(res);
}
function clearRefreshCookie(res) {
    res.clearCookie(auth_constants_1.REFRESH_COOKIE_NAME, { path: (0, auth_constants_1.getRefreshCookieOptions)().path });
    markRefreshCookieSettled(res);
}
async function settleRefreshCookie(res, action) {
    try {
        return await action();
    }
    catch (error) {
        markRefreshCookieSettled(res);
        throw error;
    }
}
//# sourceMappingURL=auth-cookies.js.map
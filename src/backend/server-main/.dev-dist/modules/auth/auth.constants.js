"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REFRESH_TOKEN_TTL_MS = exports.ACCESS_TOKEN_TTL_SECONDS = exports.REFRESH_COOKIE_NAME = void 0;
exports.getAccessSecret = getAccessSecret;
exports.getRefreshCookieOptions = getRefreshCookieOptions;
exports.REFRESH_COOKIE_NAME = 'tixxin_rt';
exports.ACCESS_TOKEN_TTL_SECONDS = 15 * 60;
exports.REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;
function getAccessSecret(secret) {
    if (!secret || secret.length < 32 || secret.includes('<required>')) {
        throw new Error('JWT_ACCESS_SECRET 必须显式配置至少 32 个字符的随机密钥');
    }
    return secret;
}
function getRefreshCookieOptions() {
    return {
        httpOnly: true,
        sameSite: 'lax',
        secure: !['development', 'test'].includes(process.env.NODE_ENV ?? ''),
        path: '/api/v1/auth',
        maxAge: exports.REFRESH_TOKEN_TTL_MS,
    };
}
//# sourceMappingURL=auth.constants.js.map
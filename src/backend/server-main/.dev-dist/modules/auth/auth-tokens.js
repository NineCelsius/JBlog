"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.dummyPasswordHash = void 0;
exports.sha256 = sha256;
exports.generateRefreshTokenPlain = generateRefreshTokenPlain;
exports.buildLoginResult = buildLoginResult;
exports.hashUserPassword = hashUserPassword;
exports.verifyUserPassword = verifyUserPassword;
const node_crypto_1 = require("node:crypto");
const argon2 = __importStar(require("argon2"));
const auth_constants_1 = require("./auth.constants");
function sha256(input) {
    return (0, node_crypto_1.createHash)('sha256').update(input).digest('hex');
}
exports.dummyPasswordHash = argon2.hash('non-account-timing-placeholder');
function generateRefreshTokenPlain() {
    return (0, node_crypto_1.randomBytes)(48).toString('base64url');
}
function buildLoginResult(jwtService, user, refreshTokenPlain, sessionId) {
    const payload = {
        sub: user.id,
        username: user.username,
        version: user.sessionVersion,
        sid: sessionId,
    };
    return {
        accessToken: jwtService.sign(payload),
        expiresIn: auth_constants_1.ACCESS_TOKEN_TTL_SECONDS,
        user: { id: user.id, username: user.username },
        refreshTokenPlain,
    };
}
async function hashUserPassword(password) {
    return argon2.hash(password, {
        type: argon2.argon2id,
        memoryCost: 65536,
        timeCost: 3,
        parallelism: 4,
    });
}
async function verifyUserPassword(hash, password) {
    return argon2.verify(hash, password).catch(() => false);
}
//# sourceMappingURL=auth-tokens.js.map
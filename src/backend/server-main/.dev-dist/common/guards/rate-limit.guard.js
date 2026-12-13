"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimitGuard = exports.PRESENCE_RATE_LIMIT = exports.SETUP_RATE_LIMIT = exports.RateLimitStore = void 0;
exports.rateLimitClientKey = rateLimitClientKey;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const node_net_1 = require("node:net");
const client_error_report_1 = require("../utils/client-error-report");
const i18n_1 = require("../i18n");
class RateLimitStore {
    capacity;
    entries = new Map();
    constructor(capacity = 10000) {
        this.capacity = capacity;
    }
    get size() {
        return this.entries.size;
    }
    consume(key, limit, windowMs, now = Date.now()) {
        let entry = this.entries.get(key);
        if (!entry || entry.expires <= now) {
            if (entry)
                this.entries.delete(key);
            if (this.entries.size >= this.capacity)
                this.evict(now);
            entry = { count: 0, expires: now + windowMs };
            this.entries.set(key, entry);
        }
        if (entry.count >= limit)
            return Math.max(1, Math.ceil((entry.expires - now) / 1000));
        entry.count += 1;
        return 0;
    }
    evict(now) {
        for (const [key, value] of this.entries) {
            if (value.expires <= now)
                this.entries.delete(key);
        }
        for (const key of this.entries.keys()) {
            if (this.entries.size < this.capacity)
                break;
            this.entries.delete(key);
        }
    }
}
exports.RateLimitStore = RateLimitStore;
function rateLimitClientKey(address) {
    if (!address)
        return 'unknown';
    const value = address.trim().toLowerCase();
    const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(value);
    if (mapped)
        return mapped[1];
    if (!value.includes(':') || (0, node_net_1.isIP)(value) !== 6)
        return value;
    const groups = expandIpv6(value);
    if (!groups)
        return value;
    if (groups.slice(0, 4).every((part) => part === '0'))
        return groups.join(':');
    return `${groups.slice(0, 4).join(':')}::/64`;
}
function expandIpv6(value) {
    const address = value.split('%')[0];
    if (address.includes('.'))
        return null;
    const [head, rest, extra] = address.split('::');
    if (extra !== undefined)
        return null;
    const left = head ? head.split(':') : [];
    const right = rest ? rest.split(':') : [];
    const groups = rest === undefined ? left : [...left, ...Array(8 - left.length - right.length).fill('0'), ...right];
    if (groups.length !== 8)
        return null;
    return groups.map((part) => Number.parseInt(part || '0', 16).toString(16));
}
exports.SETUP_RATE_LIMIT = 5;
exports.PRESENCE_RATE_LIMIT = 60;
function rateLimitDisabled(config) {
    const environment = config.get('NODE_ENV') ?? 'production';
    return ['development', 'test'].includes(environment) && config.get('RATE_LIMIT_DISABLED') === 'true';
}
let RateLimitGuard = class RateLimitGuard {
    config;
    store = new RateLimitStore();
    clientErrorStore = new RateLimitStore();
    clientErrorGlobalStore = new RateLimitStore(1);
    constructor(config) {
        this.config = config;
    }
    canActivate(context) {
        if (rateLimitDisabled(this.config))
            return true;
        const request = context.switchToHttp().getRequest();
        if (request.method === 'OPTIONS' || ['/health', '/ready'].includes(request.path))
            return true;
        if (request.method === 'POST' && (0, client_error_report_1.isClientErrorPath)(request.path)) {
            const client = rateLimitClientKey(request.ip ?? request.socket.remoteAddress);
            const retryAfter = this.clientErrorStore.consume(client, 5, 60000) ||
                this.clientErrorGlobalStore.consume('client-errors', 100, 60000);
            if (retryAfter)
                this.reject(context, retryAfter);
            return true;
        }
        if (request.method === 'POST' && /^\/api\/v1\/setup\/?$/.test(request.path))
            return this.consumeScoped(context, request, { scope: 'setup', limit: exports.SETUP_RATE_LIMIT, windowMs: 600000 });
        if (request.method === 'POST' && /^\/api\/v1\/presence(?:\/leave)?\/?$/.test(request.path))
            return this.consumeScoped(context, request, { scope: 'presence', limit: exports.PRESENCE_RATE_LIMIT, windowMs: 60000 });
        const login = request.path.endsWith('/auth/login') || request.path.endsWith('/auth/password');
        const refresh = request.path.endsWith('/auth/refresh');
        const view = request.path.endsWith('/view');
        const upload = request.path === '/api/v1/admin/media' && request.method === 'POST';
        const write = !['GET', 'HEAD'].includes(request.method);
        const media = !write &&
            (request.path.startsWith('/api/v1/media/') ||
                /^\/api\/v1\/subscriptions\/favicons\/[a-f0-9]{64}\.webp$/.test(request.path));
        const admin = /^\/api\/v1\/admin(?:\/|$)/.test(request.path);
        const scope = upload
            ? 'media-upload'
            : login
                ? 'login'
                : refresh
                    ? 'refresh'
                    : view
                        ? 'view'
                        : write
                            ? 'write'
                            : media
                                ? 'media-read'
                                : admin
                                    ? 'admin-read'
                                    : 'read';
        const limit = upload ? 20 : login ? 5 : refresh ? 30 : view ? 60 : write ? 10 : media ? 600 : admin ? 300 : 120;
        return this.consumeScoped(context, request, { scope, limit, windowMs: 60000 });
    }
    consumeScoped(context, request, quota) {
        const window = this.config.get('NODE_ENV') === 'test' ? 1000 : quota.windowMs;
        const retryAfter = this.store.consume(`${quota.scope}:${rateLimitClientKey(request.ip ?? request.socket.remoteAddress)}`, quota.limit, window);
        if (retryAfter)
            this.reject(context, retryAfter);
        return true;
    }
    reject(context, retryAfter) {
        context.switchToHttp().getResponse().setHeader('Retry-After', String(retryAfter));
        throw new common_1.HttpException((0, i18n_1.msg)('common.rateLimited'), common_1.HttpStatus.TOO_MANY_REQUESTS);
    }
};
exports.RateLimitGuard = RateLimitGuard;
exports.RateLimitGuard = RateLimitGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], RateLimitGuard);
//# sourceMappingURL=rate-limit.guard.js.map
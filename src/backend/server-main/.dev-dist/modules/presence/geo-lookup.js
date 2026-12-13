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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var GeoLookup_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeoLookup = exports.GEO_FILES = exports.DEFAULT_GEO_DIRECTORY = exports.UNKNOWN_LOCATION = void 0;
exports.parseRegion = parseRegion;
exports.normalizeIp = normalizeIp;
exports.maskIp = maskIp;
const node_fs_1 = require("node:fs");
const node_net_1 = require("node:net");
const node_path_1 = require("node:path");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
exports.UNKNOWN_LOCATION = Object.freeze({ country: '', region: '', city: '' });
exports.DEFAULT_GEO_DIRECTORY = '.geo';
exports.GEO_FILES = { 4: 'ip2region_v4.xdb', 6: 'ip2region_v6.xdb' };
const clean = (value) => (value && value !== '0' ? value.trim().slice(0, 60) : '');
function parseRegion(raw) {
    const parts = (raw ?? '').split('|');
    if (parts.length < 5)
        return exports.UNKNOWN_LOCATION;
    const code = (parts[4] ?? '').trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(code))
        return exports.UNKNOWN_LOCATION;
    return { country: code, region: clean(parts[1]), city: clean(parts[2]) };
}
function normalizeIp(value) {
    if (!value)
        return null;
    const ip = value.trim().replace(/^::ffff:(?=\d+\.\d+\.\d+\.\d+$)/i, '');
    const version = (0, node_net_1.isIP)(ip);
    return version === 4 || version === 6 ? { ip, version } : null;
}
function maskIp(value) {
    const parsed = normalizeIp(value);
    if (!parsed)
        return '';
    if (parsed.version === 4)
        return `${parsed.ip.split('.').slice(0, 3).join('.')}.*`;
    const [head = '', tail = ''] = parsed.ip.toLowerCase().split('::');
    const left = head ? head.split(':') : [];
    const right = tail ? tail.split(':') : [];
    const groups = parsed.ip.includes('::')
        ? [...left, ...Array(8 - left.length - right.length).fill('0'), ...right]
        : left;
    return `${groups
        .slice(0, 3)
        .map((group) => group.replace(/^0+(?=.)/, ''))
        .join(':')}::*`;
}
let GeoLookup = GeoLookup_1 = class GeoLookup {
    logger = new common_1.Logger('GeoLookup');
    directory;
    searchers = null;
    constructor(config) {
        this.directory = (0, node_path_1.resolve)(config?.get('GEO_DATA_DIRECTORY') || exports.DEFAULT_GEO_DIRECTORY);
    }
    static withSearchers(searchers) {
        const lookup = new GeoLookup_1();
        lookup.searchers = Promise.resolve(searchers);
        return lookup;
    }
    async locate(address) {
        const parsed = normalizeIp(address);
        if (!parsed)
            return exports.UNKNOWN_LOCATION;
        const searcher = (await this.load())[parsed.version];
        if (!searcher)
            return exports.UNKNOWN_LOCATION;
        try {
            return parseRegion(await searcher.search(parsed.ip));
        }
        catch {
            return exports.UNKNOWN_LOCATION;
        }
    }
    load() {
        this.searchers ??= this.open();
        return this.searchers;
    }
    async open() {
        const result = {};
        try {
            const ip2region = await import('ip2region.js');
            for (const version of [4, 6]) {
                const file = (0, node_path_1.join)(this.directory, exports.GEO_FILES[version]);
                if (!(0, node_fs_1.existsSync)(file))
                    continue;
                const kind = version === 4 ? ip2region.IPv4 : ip2region.IPv6;
                result[version] = ip2region.newWithVectorIndex(kind, file, ip2region.loadVectorIndexFromFile(file));
            }
        }
        catch (error) {
            this.logger.warn(`地区库加载失败，访问地区按未知记录：${error.message}`);
            return {};
        }
        if (!result[4] && !result[6])
            this.logger.log(`未找到地区库（${this.directory}），访问地区按未知记录`);
        return result;
    }
};
exports.GeoLookup = GeoLookup;
exports.GeoLookup = GeoLookup = GeoLookup_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GeoLookup);
//# sourceMappingURL=geo-lookup.js.map
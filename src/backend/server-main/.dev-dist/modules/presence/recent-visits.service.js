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
exports.RecentVisitsService = exports.RECENT_VISITS_PAGE_SIZE = exports.RECENT_VISIT_RETENTION_DAYS = void 0;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const geo_lookup_1 = require("./geo-lookup");
exports.RECENT_VISIT_RETENTION_DAYS = 7;
exports.RECENT_VISITS_PAGE_SIZE = 50;
const PRUNE_INTERVAL_MS = 60 * 60 * 1000;
let RecentVisitsService = class RecentVisitsService {
    em;
    prunedAt = 0;
    constructor(em) {
        this.em = em;
    }
    async record(input, now = new Date()) {
        const connection = this.em.fork().getConnection();
        await connection.execute(`insert into site_recent_visit (id, visited_at, masked_ip, country, region, city, device, path, referrer)
       values (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
            (0, node_crypto_1.randomUUID)(),
            now,
            (0, geo_lookup_1.maskIp)(input.ip),
            input.location.country,
            input.location.region,
            input.location.city,
            input.device,
            input.path,
            input.referrer,
        ]);
        if (now.getTime() - this.prunedAt < PRUNE_INTERVAL_MS)
            return;
        this.prunedAt = now.getTime();
        await connection.execute(`delete from site_recent_visit where visited_at < ?`, [
            new Date(now.getTime() - exports.RECENT_VISIT_RETENTION_DAYS * 86400000),
        ]);
    }
    async clear() {
        await this.em.fork().getConnection().execute('delete from site_recent_visit');
    }
    async list(page, now = new Date()) {
        const connection = this.em.fork().getConnection();
        const since = new Date(now.getTime() - exports.RECENT_VISIT_RETENTION_DAYS * 86400000);
        const [count] = await connection.execute(`select count(*)::int as total from site_recent_visit where visited_at >= ?`, [since]);
        const rows = await connection.execute(`select visited_at, masked_ip, country, region, city, device, path, referrer from site_recent_visit
       where visited_at >= ? order by visited_at desc, id limit ? offset ?`, [since, exports.RECENT_VISITS_PAGE_SIZE, (page - 1) * exports.RECENT_VISITS_PAGE_SIZE]);
        return {
            items: rows.map((row) => ({
                visitedAt: new Date(row.visited_at).toISOString(),
                maskedIp: row.masked_ip,
                country: row.country,
                region: row.region,
                city: row.city,
                device: row.device,
                path: row.path,
                referrer: row.referrer,
            })),
            total: count?.total ?? 0,
            page,
            pageSize: exports.RECENT_VISITS_PAGE_SIZE,
        };
    }
};
exports.RecentVisitsService = RecentVisitsService;
exports.RecentVisitsService = RecentVisitsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], RecentVisitsService);
//# sourceMappingURL=recent-visits.service.js.map
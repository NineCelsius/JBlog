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
exports.TrafficService = void 0;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const site_time_zone_1 = require("../site/site-time-zone");
const traffic_keys_1 = require("./traffic-keys");
const TOP = 10;
let TrafficService = class TrafficService {
    em;
    prunedDay = null;
    constructor(em) {
        this.em = em;
    }
    async record(em, day, input) {
        await this.increment(em, { day, dimension: 'page', key: input.path, cap: traffic_keys_1.TRAFFIC_KEYS_PER_DAY.page });
        if (input.referrer !== null)
            await this.increment(em, { day, dimension: 'referrer', key: input.referrer, cap: traffic_keys_1.TRAFFIC_KEYS_PER_DAY.referrer });
        if (input.device !== null)
            await this.increment(em, { day, dimension: 'device', key: input.device, cap: null });
        if (input.location) {
            const { country, region } = input.location;
            await this.increment(em, { day, dimension: 'country', key: country, cap: null });
            if (country)
                await this.increment(em, {
                    day,
                    dimension: 'region',
                    key: `${country}/${region}`,
                    cap: traffic_keys_1.TRAFFIC_KEYS_PER_DAY.region,
                });
        }
    }
    async prune(day) {
        if (this.prunedDay === day)
            return;
        this.prunedDay = day;
        await this.em
            .fork()
            .getConnection()
            .execute('delete from site_traffic_daily where day < ?::date', [(0, traffic_keys_1.shiftDay)(day, -traffic_keys_1.TRAFFIC_RETENTION_DAYS)]);
    }
    async report(days, now = new Date()) {
        const to = (0, site_time_zone_1.siteDay)(now, await (0, site_time_zone_1.readSiteTimeZone)(this.em.fork()));
        const from = (0, traffic_keys_1.shiftDay)(to, -(days - 1));
        const connection = this.em.fork().getConnection();
        const daily = await connection.execute(`select to_char(day, 'YYYY-MM-DD') as day, views, visitors from site_daily_stats
       where day between ?::date and ?::date`, [from, to]);
        const byDay = new Map(daily.map((row) => [row.day, row]));
        const series = Array.from({ length: days }, (_, index) => {
            const date = (0, traffic_keys_1.shiftDay)(from, index);
            const row = byDay.get(date);
            return { date, views: row?.views ?? 0, visitors: row?.visitors ?? 0 };
        });
        const grouped = await connection.execute(`select dimension, key, sum(count)::int as count from site_traffic_daily
       where day between ?::date and ?::date group by dimension, key order by count desc, key`, [from, to]);
        const of = (dimension) => grouped.filter((row) => row.dimension === dimension).map(({ key, count }) => ({ key, count }));
        const devices = of('device');
        return {
            from,
            to,
            days: series,
            totals: {
                views: series.reduce((sum, day) => sum + day.views, 0),
                visitors: series.reduce((sum, day) => sum + day.visitors, 0),
            },
            pages: of('page').slice(0, TOP),
            referrers: of('referrer').slice(0, TOP),
            devices: sumBy(devices, (key) => key.split('/')[0]),
            browsers: sumBy(devices, (key) => key.split('/')[1] ?? 'other'),
            countries: of('country'),
            regions: of('region').slice(0, TOP),
        };
    }
    async increment(em, { day, dimension, key, cap }) {
        const connection = em.getConnection();
        const context = em.getTransactionContext();
        const upsert = `insert into site_traffic_daily (id, day, dimension, key, count) select ?, ?::date, ?, ?, 1`;
        const conflict = ` on conflict (day, dimension, key) do update set count = site_traffic_daily.count + 1 returning id`;
        if (cap !== null && key !== traffic_keys_1.OTHER_KEY) {
            const rows = await connection.execute(`${upsert} where exists (select 1 from site_traffic_daily where day = ?::date and dimension = ? and key = ?)
           or (select count(*) from site_traffic_daily where day = ?::date and dimension = ?) < ?${conflict}`, [(0, node_crypto_1.randomUUID)(), day, dimension, key, day, dimension, key, day, dimension, cap], 'all', context);
            if (rows.length > 0)
                return;
            key = traffic_keys_1.OTHER_KEY;
        }
        await connection.execute(`${upsert}${conflict}`, [(0, node_crypto_1.randomUUID)(), day, dimension, key], 'all', context);
    }
};
exports.TrafficService = TrafficService;
exports.TrafficService = TrafficService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], TrafficService);
function sumBy(rows, pick) {
    const totals = new Map();
    for (const row of rows)
        totals.set(pick(row.key), (totals.get(pick(row.key)) ?? 0) + row.count);
    return [...totals]
        .map(([key, count]) => ({ key, count }))
        .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}
//# sourceMappingURL=traffic.service.js.map
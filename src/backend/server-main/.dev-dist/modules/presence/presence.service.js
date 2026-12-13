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
exports.PresenceService = void 0;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const site_presence_entity_1 = require("../../entities/site-presence.entity");
const presence_store_1 = require("./presence-store");
const presence_time_1 = require("./presence-time");
const presence_dto_1 = require("./presence.dto");
const geo_lookup_1 = require("./geo-lookup");
const recent_visits_service_1 = require("./recent-visits.service");
const traffic_keys_1 = require("./traffic-keys");
const traffic_service_1 = require("./traffic.service");
const CACHE_MS = 10_000;
const OWNER_PERSIST_MS = 5 * 60_000;
let PresenceService = class PresenceService {
    em;
    traffic;
    geo;
    recent;
    store = new presence_store_1.PresenceStore();
    settingsCache = null;
    statsCache = null;
    ownerPersistedAt = 0;
    clock;
    constructor(em, traffic, geo, recent) {
        this.em = em;
        this.traffic = traffic;
        this.geo = geo;
        this.recent = recent;
        this.clock = new presence_time_1.SiteDayClock(em);
    }
    async heartbeat(input, context) {
        const now = context.now ?? new Date();
        const ms = now.getTime();
        const settings = await this.loadSettings(ms);
        const page = (0, presence_dto_1.countablePath)(input.path);
        if (!context.automated)
            this.store.heartbeat(input.session, page, ms);
        if (context.isOwner)
            await this.touchOwner(now);
        const path = input.view ? page : null;
        if (path && !context.automated && context.visitorHash && this.store.claimView(context.visitorHash, path, ms))
            await this.countView(path, (0, traffic_keys_1.normalizeReferrer)(input.referrer), context, {
                now,
                recentVisits: settings.recentVisits,
            });
        return {
            online: settings.publicStats ? this.store.online(ms) : null,
            owner: settings.autoPresence ? this.ownerState(settings, ms) : null,
            stats: settings.publicStats ? await this.loadStats(now) : null,
            readers: settings.publicStats && page ? this.store.readers(page, ms) : null,
        };
    }
    async countView(path, referrer, context, { now, recentVisits }) {
        const location = await this.geo.locate(context.ip);
        await this.recordView(context.visitorHash, now, { path, referrer, userAgent: context.userAgent, location });
        if (recentVisits && !context.isOwner)
            await this.recent.record({ ip: context.ip, location, device: (0, traffic_keys_1.deviceKey)(context.userAgent), path, referrer }, now);
        this.statsCache = null;
        await this.traffic.prune(await this.clock.day(now));
    }
    leave(session) {
        this.store.leave(session);
    }
    async readers(path, now = new Date()) {
        const settings = await this.loadSettings(now.getTime());
        const page = (0, presence_dto_1.countablePath)(path);
        return { readers: settings.publicStats && page ? this.store.readers(page, now.getTime()) : null };
    }
    async settings() {
        const row = await this.loadSettings(Date.now(), true);
        return {
            autoPresence: row.autoPresence,
            publicStats: row.publicStats,
            invisible: row.invisible,
            recentVisits: row.recentVisits,
            ownerLastSeenAt: this.lastSeen(row)?.toISOString() ?? null,
        };
    }
    async saveSettings(input) {
        if (input.recentVisits === false)
            await this.recent.clear();
        await this.em.fork().transactional(async (em) => {
            const row = await this.ensureRow(em);
            if (input.autoPresence !== undefined)
                row.autoPresence = input.autoPresence;
            if (input.publicStats !== undefined)
                row.publicStats = input.publicStats;
            if (input.invisible !== undefined)
                row.invisible = input.invisible;
            if (input.recentVisits !== undefined)
                row.recentVisits = input.recentVisits;
            row.updatedAt = new Date();
        });
        this.settingsCache = null;
        return this.settings();
    }
    ownerState(settings, now) {
        if (settings.invisible)
            return { status: 'away', lastSeenAt: null };
        if (this.store.ownerOnline(now)) {
            return { status: 'online', lastSeenAt: new Date(this.store.ownerLastSeen()).toISOString() };
        }
        return { status: 'away', lastSeenAt: this.lastSeen(settings)?.toISOString() ?? null };
    }
    lastSeen(row) {
        const memory = this.store.ownerLastSeen();
        const stored = row.ownerLastSeenAt?.getTime() ?? null;
        const latest = Math.max(memory ?? -Infinity, stored ?? -Infinity);
        return Number.isFinite(latest) ? new Date(latest) : null;
    }
    async touchOwner(now) {
        this.store.ownerHeartbeat(now.getTime());
        if (now.getTime() - this.ownerPersistedAt < OWNER_PERSIST_MS)
            return;
        this.ownerPersistedAt = now.getTime();
        await this.em
            .fork()
            .getConnection()
            .execute(`insert into site_presence (id, auto_presence, public_stats, owner_last_seen_at, updated_at)
         values ('default', true, true, ?, ?)
         on conflict (id) do update set owner_last_seen_at = greatest(coalesce(site_presence.owner_last_seen_at, excluded.owner_last_seen_at), excluded.owner_last_seen_at)`, [now, now]);
        if (this.settingsCache)
            this.settingsCache.value.ownerLastSeenAt = now;
    }
    async recordView(visitorHash, now, page) {
        const day = await this.clock.day(now);
        await this.em.fork().transactional(async (em) => {
            const connection = em.getConnection();
            const firstToday = await connection.execute(`insert into site_visitor (visitor_hash, first_seen_at, last_seen_day) values (?, ?, ?)
         on conflict (visitor_hash) do update set last_seen_day = excluded.last_seen_day
         where site_visitor.last_seen_day < excluded.last_seen_day
         returning visitor_hash`, [visitorHash, now, day], 'all', em.getTransactionContext());
            await connection.execute(`insert into site_daily_stats (id, day, views, visitors) values (?, ?, 1, ?)
         on conflict (day) do update set views = site_daily_stats.views + 1,
           visitors = site_daily_stats.visitors + excluded.visitors`, [(0, node_crypto_1.randomUUID)(), day, firstToday.length > 0 ? 1 : 0], 'run', em.getTransactionContext());
            await this.traffic.record(em, day, {
                path: page.path,
                referrer: page.referrer,
                device: firstToday.length > 0 ? (0, traffic_keys_1.deviceKey)(page.userAgent) : null,
                location: firstToday.length > 0 ? page.location : null,
            });
        });
    }
    async loadStats(now) {
        if (this.statsCache && this.statsCache.expires > now.getTime())
            return this.statsCache.value;
        const [row] = await this.em
            .fork()
            .getConnection()
            .execute(`select (select count(*)::int from site_visitor) as visitors,
                coalesce((select views from site_daily_stats where day = ?), 0)::int as today,
                coalesce((select sum(views) from site_daily_stats), 0)::int as total`, [await this.clock.day(now)]);
        const value = { visitors: row?.visitors ?? 0, todayViews: row?.today ?? 0, totalViews: row?.total ?? 0 };
        this.statsCache = { value, expires: now.getTime() + CACHE_MS };
        return value;
    }
    async loadSettings(now, fresh = false) {
        if (!fresh && this.settingsCache && this.settingsCache.expires > now)
            return this.settingsCache.value;
        const em = this.em.fork();
        const row = await this.ensureRow(em);
        await em.flush();
        this.settingsCache = { value: row, expires: now + CACHE_MS };
        return row;
    }
    async ensureRow(em) {
        const existing = await em.findOne(site_presence_entity_1.SitePresence, { id: 'default' });
        if (existing)
            return existing;
        return em.create(site_presence_entity_1.SitePresence, {
            id: 'default',
            autoPresence: true,
            publicStats: true,
            invisible: false,
            recentVisits: false,
            ownerLastSeenAt: null,
            updatedAt: new Date(),
        });
    }
};
exports.PresenceService = PresenceService;
exports.PresenceService = PresenceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        traffic_service_1.TrafficService,
        geo_lookup_1.GeoLookup,
        recent_visits_service_1.RecentVisitsService])
], PresenceService);
//# sourceMappingURL=presence.service.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteDayClock = void 0;
const site_time_zone_1 = require("../site/site-time-zone");
const ZONE_CACHE_MS = 10_000;
class SiteDayClock {
    em;
    cache = null;
    constructor(em) {
        this.em = em;
    }
    async zone(now) {
        if (this.cache && this.cache.expires > now.getTime())
            return this.cache.zone;
        const zone = await (0, site_time_zone_1.readSiteTimeZone)(this.em.fork());
        this.cache = { zone, expires: now.getTime() + ZONE_CACHE_MS };
        return zone;
    }
    async day(now) {
        return (0, site_time_zone_1.siteDay)(now, await this.zone(now));
    }
}
exports.SiteDayClock = SiteDayClock;
//# sourceMappingURL=presence-time.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SITE_TIME_ZONE_SQL = exports.SITE_TIME_ZONE_PATTERN = exports.DEFAULT_SITE_TIME_ZONE = void 0;
exports.isSiteTimeZone = isSiteTimeZone;
exports.siteTimeZoneOf = siteTimeZoneOf;
exports.readSiteTimeZone = readSiteTimeZone;
exports.zonedParts = zonedParts;
exports.siteDay = siteDay;
exports.zonedDayStart = zonedDayStart;
exports.zonedDayStartOf = zonedDayStartOf;
exports.siteDayRange = siteDayRange;
exports.DEFAULT_SITE_TIME_ZONE = 'Asia/Shanghai';
exports.SITE_TIME_ZONE_PATTERN = /^(?:UTC|[A-Z][A-Za-z_-]+(?:\/[A-Za-z0-9_+-]+)+)$/;
function isSiteTimeZone(value) {
    if (typeof value !== 'string' || !exports.SITE_TIME_ZONE_PATTERN.test(value))
        return false;
    try {
        new Intl.DateTimeFormat('en-US', { timeZone: value });
        return true;
    }
    catch {
        return false;
    }
}
function siteTimeZoneOf(values) {
    return isSiteTimeZone(values?.timeZone) ? values.timeZone : exports.DEFAULT_SITE_TIME_ZONE;
}
exports.SITE_TIME_ZONE_SQL = `(select coalesce(nullif(values->>'timeZone',''),'${exports.DEFAULT_SITE_TIME_ZONE}') from site_settings where id='default')`;
async function readSiteTimeZone(em) {
    const [row] = await em.execute("select values->>'timeZone' as time_zone from site_settings where id = 'default'");
    return siteTimeZoneOf({ timeZone: row?.time_zone ?? undefined });
}
const formatters = new Map();
function formatter(timeZone) {
    let value = formatters.get(timeZone);
    if (!value) {
        value = new Intl.DateTimeFormat('en-CA', {
            timeZone,
            hourCycle: 'h23',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
        formatters.set(timeZone, value);
    }
    return value;
}
function zonedParts(date, timeZone) {
    const parts = Object.fromEntries(formatter(timeZone)
        .formatToParts(date)
        .map((part) => [part.type, part.value]));
    return {
        year: Number(parts.year),
        month: Number(parts.month),
        day: Number(parts.day),
        hour: Number(parts.hour),
        minute: Number(parts.minute),
        second: Number(parts.second),
    };
}
function siteDay(date, timeZone) {
    const { year, month, day } = zonedParts(date, timeZone);
    return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
function offsetAt(time, timeZone) {
    const p = zonedParts(new Date(time), timeZone);
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    return asUtc - Math.floor(time / 1000) * 1000;
}
function zonedDayStart(year, month, day, timeZone) {
    const guess = Date.UTC(year, month - 1, day);
    const first = guess - offsetAt(guess, timeZone);
    return new Date(guess - offsetAt(first, timeZone));
}
function zonedDayStartOf(value, timeZone) {
    const [year, month, day] = value.split('-').map(Number);
    return zonedDayStart(year, month, day, timeZone);
}
function siteDayRange(from, to, timeZone) {
    const end = to ? to.split('-').map(Number) : null;
    return {
        ...(from ? { $gte: zonedDayStartOf(from, timeZone) } : {}),
        ...(end ? { $lt: zonedDayStart(end[0], end[1], end[2] + 1, timeZone) } : {}),
    };
}
//# sourceMappingURL=site-time-zone.js.map
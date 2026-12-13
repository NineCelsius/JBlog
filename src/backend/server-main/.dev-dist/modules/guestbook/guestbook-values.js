"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GUESTBOOK_RULES = exports.PUBLIC_GUESTBOOK = void 0;
exports.unansweredGuestbookSql = unansweredGuestbookSql;
exports.guestbookRules = guestbookRules;
exports.guestbookId = guestbookId;
exports.visibleGuestbook = visibleGuestbook;
exports.guestbookFilter = guestbookFilter;
exports.encodeGuestbookCursor = encodeGuestbookCursor;
exports.decodeGuestbookCursor = decodeGuestbookCursor;
const common_1 = require("@nestjs/common");
const moment_values_1 = require("../moment/moment-values");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
exports.PUBLIC_GUESTBOOK = { status: 'published', deletedAt: null };
function unansweredGuestbookSql(alias = 'g') {
    if (!/^[a-z][a-z0-9_]*$/.test(alias))
        throw new Error('非法内部 SQL 别名');
    return `${alias}.deleted_at is null and ${alias}.status='published' and not ${alias}.is_owner
    and ${alias}.reply_to_id is null and not exists(select 1 from guestbook_message r
    where r.reply_to_id=${alias}.id and r.is_owner and r.status='published' and r.deleted_at is null)`;
}
const GUESTBOOK_RULE_KEYS = ['guestbook.rule.share', 'guestbook.rule.respect', 'guestbook.rule.noSpam'];
function guestbookRules(locale = i18n_1.DEFAULT_API_LOCALE) {
    return GUESTBOOK_RULE_KEYS.map((key, index) => ({ id: index + 1, text: (0, i18n_1.translate)(locale, key) }));
}
exports.GUESTBOOK_RULES = guestbookRules();
function guestbookId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('guestbook.idInvalid'));
    return id;
}
function visibleGuestbook(visitor) {
    return {
        deletedAt: null,
        $or: [{ status: 'published' }, ...(visitor ? [{ status: 'pending', visitorIdHash: visitor }] : [])],
    };
}
function guestbookFilter(query, timeZone = site_time_zone_1.DEFAULT_SITE_TIME_ZONE) {
    const where = {};
    if (query.q) {
        const value = '%' + query.q.replace(/[\\%_]/g, (char) => '\\' + char) + '%';
        where.$or = [{ content: { $ilike: value } }, { author: { $ilike: value } }];
    }
    if (query.date)
        where.createdAt = (0, site_time_zone_1.siteDayRange)(query.date, query.date, timeZone);
    return where;
}
const scope = (query) => (0, moment_values_1.submissionHash)({ q: query.q ?? '', date: query.date ?? '' });
function encodeGuestbookCursor(note, query) {
    return Buffer.from(JSON.stringify({ v: 1, id: note.id, at: note.createdAt.toISOString(), scope: scope(query) })).toString('base64url');
}
function decodeGuestbookCursor(value, query) {
    try {
        const parsed = JSON.parse(Buffer.from(value, 'base64url').toString());
        guestbookId(parsed.id);
        const date = new Date(parsed.at);
        if (parsed.v !== 1 ||
            typeof parsed.at !== 'string' ||
            !Number.isFinite(date.getTime()) ||
            date.toISOString() !== parsed.at ||
            parsed.scope !== scope(query))
            throw new Error('cursor');
        return { $or: [{ createdAt: { $lt: date } }, { createdAt: date, id: { $lt: parsed.id } }] };
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('guestbook.cursorInvalid'));
    }
}
//# sourceMappingURL=guestbook-values.js.map
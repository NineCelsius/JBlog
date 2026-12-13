"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PUBLIC_ORDER = exports.PUBLIC_SQL = exports.RECOLLECTION_LIMIT = exports.RECOLLECTION_EXCERPT = exports.DEFAULT_AVATAR = exports.FLASH_NOT_FOUND = void 0;
exports.siteDayStart = siteDayStart;
exports.visibleToVisitor = visibleToVisitor;
exports.buildFlashPublicWhere = buildFlashPublicWhere;
exports.buildFlashSearchWhere = buildFlashSearchWhere;
exports.formatFlashRecollection = formatFlashRecollection;
const common_1 = require("@nestjs/common");
const core_1 = require("@mikro-orm/core");
const site_1 = require("../../common/constants/site");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
exports.FLASH_NOT_FOUND = 3001;
exports.DEFAULT_AVATAR = '/avatar.svg';
exports.RECOLLECTION_EXCERPT = 300;
exports.RECOLLECTION_LIMIT = 12;
exports.PUBLIC_SQL = 'user_id = ? and is_draft = false and is_archived = false';
exports.PUBLIC_ORDER = [{ isPinned: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }];
function siteDayStart(value, timeZone, offset = 0) {
    const [year, month, day] = value.split('-').map(Number);
    return (0, site_time_zone_1.zonedDayStart)(year, month, day + offset, timeZone);
}
function visibleToVisitor(comment, visitor) {
    return comment.status === 'published' || (comment.status === 'pending' && !!visitor && comment.authorId === visitor);
}
function buildFlashPublicWhere(query, timeZone) {
    if (query.archived)
        throw new common_1.BadRequestException((0, i18n_1.msg)('flash.archivedAdminOnly'));
    if (query.userId && query.userId !== site_1.SITE_OWNER_ID)
        throw new common_1.BadRequestException((0, i18n_1.msg)('flash.ownerOnly'));
    const where = { userId: site_1.SITE_OWNER_ID, isDraft: false, isArchived: false };
    if (query.tag)
        where.tags = { $contains: [query.tag] };
    if (query.type)
        where.type = query.type;
    const starts = [query.date, query.from]
        .filter((day) => !!day)
        .map((day) => siteDayStart(day, timeZone).getTime());
    const ends = [query.date, query.to]
        .filter((day) => !!day)
        .map((day) => siteDayStart(day, timeZone, 1).getTime());
    if (starts.length || ends.length) {
        where.createdAt = {
            ...(starts.length ? { $gte: new Date(Math.max(...starts)) } : {}),
            ...(ends.length ? { $lt: new Date(Math.min(...ends)) } : {}),
        };
    }
    return where;
}
function buildFlashSearchWhere(query, timeZone) {
    const kw = '%' + query.q.replace(/[\\%_]/g, (char) => '\\' + char) + '%';
    const matched = {
        $or: [
            { content: { $ilike: kw } },
            {
                [(0, core_1.raw)((alias) => `exists(select 1 from jsonb_array_elements_text(${alias}.tags) as tag where tag ilike ?)`, [kw])]: true,
            },
        ],
    };
    return { $and: [buildFlashPublicWhere(query, timeZone), matched] };
}
function formatFlashRecollection(row) {
    return {
        id: row.id,
        content: row.content,
        createdAt: new Date(row.created_at).toISOString(),
    };
}
//# sourceMappingURL=flash-query.js.map
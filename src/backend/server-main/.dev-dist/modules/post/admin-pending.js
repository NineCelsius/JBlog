"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PENDING_COUNTS_QUERY = exports.PENDING_COUNT_SQL = void 0;
exports.PENDING_COUNT_SQL = {
    pendingComments: `(select count(*)::int from comment where status='pending')`,
    pendingFlashComments: `(select count(*)::int from flash_comment where status='pending')`,
    pendingMomentComments: `(select count(*)::int from moment_comment c join moment m on m.id=c.moment_id
            where c.status='pending' and c.deleted_at is null and m.deleted_at is null)`,
    pendingGuestbook: `(select count(*)::int from guestbook_message where status='pending' and deleted_at is null)`,
    pendingLinkApplications: `(select count(*)::int from friend_link_application where status='pending')`,
};
exports.PENDING_COUNTS_QUERY = `select ${Object.entries(exports.PENDING_COUNT_SQL)
    .map(([key, sql]) => `${sql} as "${key}"`)
    .join(', ')}`;
//# sourceMappingURL=admin-pending.js.map
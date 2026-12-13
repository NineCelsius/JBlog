"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.visibleCommentWhere = visibleCommentWhere;
exports.visibleCommentSql = visibleCommentSql;
exports.unansweredCommentSql = unansweredCommentSql;
function visibleCommentWhere() {
    return {
        status: 'published',
        $or: [
            { parent: null },
            { parent: { status: 'published', $or: [{ parent: null }, { parent: { status: 'published', parent: null } }] } },
        ],
    };
}
function visibleCommentSql(alias = 'c') {
    if (!/^[a-z][a-z0-9_]*$/.test(alias))
        throw new Error('非法内部 SQL 别名');
    return `${alias}.status='published' and (${alias}.parent_id is null or exists(select 1 from comment visible_parent where visible_parent.id=${alias}.parent_id and visible_parent.status='published' and (visible_parent.parent_id is null or exists(select 1 from comment visible_root where visible_root.id=visible_parent.parent_id and visible_root.status='published' and visible_root.parent_id is null))))`;
}
function unansweredCommentSql(alias = 'c') {
    return `${visibleCommentSql(alias)} and ${alias}.parent_id is null and not ${alias}.is_owner
    and exists(select 1 from post p where p.id=${alias}.post_id and p.status='published' and p.deleted_at is null)
    and not exists(select 1 from comment r where r.parent_id=${alias}.id and r.is_owner and ${visibleCommentSql('r')})`;
}
//# sourceMappingURL=comment-visibility.js.map
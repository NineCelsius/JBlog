"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.albumMessages = void 0;
const error_codes_1 = require("../../constants/error-codes");
const types_1 = require("./types");
exports.albumMessages = (0, types_1.defineMessages)({
    'album.idInvalid': { zh: '相册编号不合法', en: 'Invalid album ID' },
    'album.photoIdInvalid': { zh: '照片编号不合法', en: 'Invalid photo ID' },
    'album.notFound': { zh: '相册不存在', en: 'Album not found' },
    'album.notFoundOrPrivate': {
        zh: '相册不存在或尚未公开',
        en: 'Album not found or not yet published',
    },
    'album.notFoundOrDeleted': { zh: '相册不存在或已删除', en: 'Album not found or has been deleted' },
    'album.photoNotFound': { zh: '照片不存在或已删除', en: 'Photo not found or has been deleted' },
    'album.createRejectsRevision': {
        zh: '创建相册不能携带编辑版本',
        en: 'Creating an album cannot include an edit revision',
    },
    'album.createRequiresFields': {
        zh: '创建相册需要标题和提交标识',
        en: 'Creating an album requires a title and a submission ID',
    },
    'album.editRequiresRevision': {
        zh: '编辑相册需要当前版本，不能携带创建标识',
        en: 'Editing requires the current revision and cannot include a creation ID',
    },
    'album.photoCreateRejectsRevision': {
        zh: '新增照片不能携带编辑版本',
        en: 'Adding a photo cannot include an edit revision',
    },
    'album.photoEditRequiresRevision': {
        zh: '编辑照片需要当前版本',
        en: 'Editing a photo requires the current revision',
    },
    'album.submissionHandled': {
        zh: '此提交已处理，请核查原相册或照片',
        en: 'This submission has already been processed. Please check the original album or photo.',
        code: error_codes_1.ErrorCode.SubmissionConflict,
    },
    'album.modifiedKeepInput': {
        zh: '内容已被修改，请保留输入并重新读取',
        en: 'The content has been modified. Keep your input and reload.',
        code: error_codes_1.ErrorCode.RevisionConflict,
    },
    'album.changedBeforeDelete': {
        zh: '内容已变化，请重新读取后确认删除',
        en: 'The content has changed. Please reload and confirm the deletion again.',
        code: error_codes_1.ErrorCode.RevisionConflict,
    },
    'album.coverMediaInvalid': { zh: '封面请选择有效的媒体库图片', en: 'Choose a valid cover image from the media library' },
    'album.mediaInvalid': { zh: '请选择有效的媒体库图片', en: 'Choose a valid image from the media library' },
    'album.sourceExclusive': {
        zh: '每张照片必须恰好选择一种图片来源；切换时请明确清空另一来源',
        en: 'Each photo must have exactly one image source. When switching, clear the other source explicitly.',
    },
    'album.photosEmpty': { zh: '请至少选择一张照片', en: 'Select at least one photo' },
    'album.appendRejectsSubmission': {
        zh: '批量追加不接受提交标识与编辑版本，请使用单张新增',
        en: 'Bulk append does not accept submission IDs or edit revisions. Use single add instead.',
    },
});
//# sourceMappingURL=album.messages.js.map
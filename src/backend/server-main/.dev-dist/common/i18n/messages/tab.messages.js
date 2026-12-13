"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tabMessages = void 0;
const types_1 = require("./types");
exports.tabMessages = (0, types_1.defineMessages)({
    'tab.categoryNotFound': { zh: '分类不存在，请重新读取后再试', en: 'Category not found. Reload and try again.' },
    'tab.bookmarkNotFound': { zh: '书签不存在，请重新读取后再试', en: 'Bookmark not found. Reload and try again.' },
    'tab.urlInvalid': {
        zh: '书签地址只允许不含账号密码的 HTTP 或 HTTPS 地址',
        en: 'Bookmark URLs must be HTTP or HTTPS without credentials',
    },
    'tab.importModeInvalid': {
        zh: '导入策略只能是合并、追加或覆盖',
        en: 'Import mode must be merge, append, or replace',
    },
    'tab.importTooMany': {
        zh: '单次导入最多 {categories} 个分类和 {bookmarks} 个书签',
        en: 'A single import accepts at most {categories} categories and {bookmarks} bookmarks',
    },
    'tab.importCategoryUnknown': {
        zh: '书签「{name}」引用了导入内容里不存在的分类',
        en: 'Bookmark "{name}" references a category that is not part of the import',
    },
    'tab.importCategoryDuplicate': {
        zh: '导入内容里有重名的分类，请先合并同名分类',
        en: 'The import contains duplicate category names. Merge them before importing.',
    },
    'tab.reorderUnknown': {
        zh: '排序更新含有不存在的编号，请重新读取后再试',
        en: 'The reorder request contains unknown IDs. Reload and try again.',
    },
});
//# sourceMappingURL=tab.messages.js.map
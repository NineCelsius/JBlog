import { c as contentRelationTypeKey } from './types-CCCK7fzJ.mjs';

function validContentRelations(value) {
  return Array.isArray(value) && value.length <= 12 && value.every((item) => item && [
    "post",
    "project",
    "gallery"
  ].includes(item.type) && Number.isSafeInteger(item.id) && item.id > 0 && item.id <= 2147483647);
}
function copyContentRelations(value) {
  return (value ?? []).map(({ type, id }) => ({
    type,
    id
  }));
}
function contentRelationSummary(value, t) {
  return (value ?? []).map((item) => t("common.contentRelation.summaryItem", {
    type: t(contentRelationTypeKey(item.type)),
    id: item.id
  })).join(" \u2192 ") || t("common.contentRelation.unset");
}

export { contentRelationSummary as a, copyContentRelations as c, validContentRelations as v };
//# sourceMappingURL=editor-SnOybEGj.mjs.map

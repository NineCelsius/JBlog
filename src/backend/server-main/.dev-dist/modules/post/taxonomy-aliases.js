"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerTaxonomyRename = registerTaxonomyRename;
exports.canonicalTaxonomyLabel = canonicalTaxonomyLabel;
const common_1 = require("@nestjs/common");
const taxonomy_alias_entity_1 = require("../../entities/taxonomy-alias.entity");
const post_folder_entity_1 = require("../../entities/post-folder.entity");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const i18n_1 = require("../../common/i18n");
async function registerTaxonomyRename(em, kind, oldLabel, newLabel) {
    await em.nativeUpdate(taxonomy_alias_entity_1.TaxonomyAlias, { kind, target: oldLabel }, { target: newLabel });
    em.create(taxonomy_alias_entity_1.TaxonomyAlias, { kind, alias: oldLabel, target: newLabel });
}
async function canonicalTaxonomyLabel(em, kind, label) {
    const entry = await em.findOne(taxonomy_alias_entity_1.TaxonomyAlias, { kind, alias: label });
    if (!entry)
        return label;
    const exists = kind === 'folders'
        ? await em.count(post_folder_entity_1.PostFolder, { label: entry.target })
        : await em.count(post_tag_entity_1.PostTag, { label: entry.target });
    if (!exists)
        throw new common_1.ConflictException((0, i18n_1.msg)('post.taxonomyAliasTargetDeleted'));
    return entry.target;
}
//# sourceMappingURL=taxonomy-aliases.js.map
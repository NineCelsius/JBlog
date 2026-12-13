"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importSiteAndPolicySettings = importSiteAndPolicySettings;
const common_1 = require("@nestjs/common");
const gallery_settings_entity_1 = require("../../entities/gallery-settings.entity");
const link_settings_entity_1 = require("../../entities/link-settings.entity");
const i18n_1 = require("../../common/i18n");
async function importSiteAndPolicySettings(em, sites, comments, current, payload, result) {
    await sites.save({ ...payload.site, revision: current.siteRevision }, (0, i18n_1.zh)('site.reasonImport'));
    await comments.savePolicy({
        requireApproval: payload.requireCommentApproval,
        revision: current.policyRevision,
    });
    if (payload.gallerySettings) {
        const settings = await em.findOneOrFail(gallery_settings_entity_1.GallerySettings, { id: 'default' }, { refresh: true });
        if (settings.revision !== current.gallerySettingsRevision)
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.gallerySettingsChanged'));
        settings.gear = payload.gallerySettings.gear;
        settings.revision += 1;
        settings.updatedAt = new Date();
    }
    if (payload.linkSettings) {
        const settings = await em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' }, { refresh: true });
        if (settings.revision !== current.linkSettingsRevision)
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.linkSettingsChanged'));
        settings.rules = payload.linkSettings.rules;
        settings.revision += 1;
        settings.updatedAt = new Date();
    }
    result.settings = true;
}
//# sourceMappingURL=content-import-settings.js.map
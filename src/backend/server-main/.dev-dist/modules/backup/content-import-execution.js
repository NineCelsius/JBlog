"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertUploadFileValid = assertUploadFileValid;
exports.applyImportPayload = applyImportPayload;
exports.handleImportFailure = handleImportFailure;
const common_1 = require("@nestjs/common");
const content_import_entity_1 = require("../../entities/content-import.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
const content_import_dto_1 = require("./content-import-dto");
const content_import_media_1 = require("./content-import-media");
const content_import_posts_1 = require("./content-import-posts");
const content_import_flashes_1 = require("./content-import-flashes");
const content_import_moments_1 = require("./content-import-moments");
const content_import_guestbook_1 = require("./content-import-guestbook");
const content_import_gallery_1 = require("./content-import-gallery");
const content_import_projects_1 = require("./content-import-projects");
const content_import_relations_1 = require("./content-import-relations");
const content_import_links_1 = require("./content-import-links");
const content_import_prompts_1 = require("./content-import-prompts");
const content_import_subscriptions_1 = require("./content-import-subscriptions");
const content_import_settings_1 = require("./content-import-settings");
function assertUploadFileValid(file) {
    if (!file?.buffer?.length ||
        !file.originalname.toLowerCase().endsWith('.json') ||
        /[\\/]/.test(file.originalname) ||
        [...file.originalname].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127))
        throw new common_1.BadRequestException((0, i18n_1.msg)('backup.invalidPackageFile'));
}
async function applyImportPayload(params) {
    const { em, storage, posts, flashes, sites, comments, current, payload, written, includeSettings } = params;
    const result = {
        posts: [],
        flashes: [],
        moments: [],
        guestbook: [],
        gallery: [],
        projects: [],
        links: [],
        prompts: [],
        subscriptions: [],
        comments: 0,
        media: 0,
        files: 0,
        settings: false,
    };
    await (0, content_import_media_1.importMediaAssets)(em, storage, current, payload, written, result);
    await (0, content_import_media_1.importTaxonomies)(em, payload);
    await (0, content_import_posts_1.importPosts)(em, posts, current, payload, result);
    await (0, content_import_flashes_1.importFlashes)(em, flashes, current, payload, result);
    await (0, content_import_moments_1.importMoments)(em, payload, current, result);
    await (0, content_import_guestbook_1.importGuestbook)(em, payload, current, result);
    await (0, content_import_gallery_1.importGallery)(em, payload, current, result);
    await (0, content_import_projects_1.importProjects)(em, payload, current, result);
    await (0, content_import_relations_1.importContentRelations)(em, payload, current, result);
    await (0, content_import_links_1.importLinks)(em, payload, current, result);
    await (0, content_import_prompts_1.importPrompts)(em, payload, current, result);
    await (0, content_import_subscriptions_1.importSubscriptions)(em, payload, current, result);
    if (includeSettings) {
        await (0, content_import_settings_1.importSiteAndPolicySettings)(em, sites, comments, current, payload, result);
    }
    return result;
}
async function handleImportFailure(params) {
    const { em, storage, id, actorId, written, error, locale } = params;
    try {
        const job = await em.fork().findOne(content_import_entity_1.ContentImport, { id, actorId });
        if (job?.completedAt)
            return (0, content_import_dto_1.formatImportJobDto)(job, locale);
        for (const key of written)
            await em
                .fork()
                .transactional(async (tx) => {
                await (0, media_references_1.lockMedia)(tx);
                if (!(await tx.findOne(media_asset_entity_1.MediaAsset, { id: key.slice(0, -5) })))
                    await storage.remove(key);
            })
                .catch(() => undefined);
        await em.fork().nativeUpdate(content_import_entity_1.ContentImport, { id, completedAt: null }, {
            startedAt: null,
            lastError: error instanceof common_1.HttpException ? error.message : (0, i18n_1.zh)('backup.importRolledBack'),
        });
    }
    catch {
        throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('backup.importResultUnknown'));
    }
    if (error instanceof common_1.HttpException)
        throw error;
    throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('backup.importRolledBack'));
}
//# sourceMappingURL=content-import-execution.js.map
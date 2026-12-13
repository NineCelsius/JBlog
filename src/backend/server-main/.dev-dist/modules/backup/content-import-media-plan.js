"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeMediaImportPlan = makeMediaImportPlan;
const node_crypto_1 = require("node:crypto");
const media_references_1 = require("../media/media-references");
const about_settings_1 = require("../site/about-settings");
const i18n_1 = require("../../common/i18n");
async function makeMediaImportPlan(input, current, requiredValues, storage, includeSettings, errors) {
    if (includeSettings)
        requiredValues.push(...(0, about_settings_1.siteImageValues)(input.site));
    const required = new Set((0, media_references_1.managedMediaIds)(requiredValues));
    const incoming = new Map(input.media.map((item) => [item.id, item]));
    const present = new Map(current.media.map((item) => [item.id, item]));
    for (const id of required) {
        if (!incoming.has(id) && !present.has(id))
            errors.push((0, i18n_1.zh)('backup.planMediaUnregistered', { id }));
        if (present.get(id)?.deleted || (!present.has(id) && incoming.get(id)?.deleted))
            errors.push((0, i18n_1.zh)('backup.planMediaRecycled', { id }));
    }
    const media = [];
    for (const id of new Set([...incoming.keys(), ...required])) {
        const source = incoming.get(id), existing = present.get(id);
        if (!source && !existing)
            continue;
        if (source && existing && source.sha256 !== existing.sha256) {
            errors.push((0, i18n_1.zh)('backup.planMediaIdConflict', { id }));
            continue;
        }
        let file = null;
        if (required.has(id) || source?.base64) {
            try {
                file = await storage.readIfExists(`${id}.webp`);
            }
            catch {
                errors.push((0, i18n_1.zh)('backup.planMediaUnreadable', { id }));
            }
            if (file && (0, node_crypto_1.createHash)('sha256').update(file).digest('hex') !== (existing?.sha256 ?? source?.sha256))
                errors.push((0, i18n_1.zh)('backup.planMediaIntegrity', { id }));
            if (!file && !source?.base64)
                errors.push((0, i18n_1.zh)('backup.planMediaFileMissing', { id }));
        }
        const skip = !existing && !source?.base64 && !required.has(id);
        media.push({ id, create: !existing && !skip, writeFile: !file && !!source?.base64, skip });
    }
    return media;
}
//# sourceMappingURL=content-import-media-plan.js.map
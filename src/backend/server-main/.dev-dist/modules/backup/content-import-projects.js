"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importProjects = importProjects;
const project_entity_1 = require("../../entities/project.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_references_1 = require("../media/media-references");
async function importProjects(em, payload, plan, result) {
    for (const source of payload.projects ?? []) {
        const target = plan.projects.find((project) => project.sourceId === source.sourceId);
        if (target.skip)
            continue;
        const { coverMediaId, ...values } = source.values;
        const project = em.create(project_entity_1.Project, {
            ...values,
            relatedContent: [],
            status: 'draft',
            coverMedia: coverMediaId ? em.getReference(media_asset_entity_1.MediaAsset, coverMediaId) : null,
            createdAt: new Date(source.createdAt),
            publishedAt: source.publishedAt ? new Date(source.publishedAt) : null,
        });
        await em.flush();
        await (0, media_references_1.synchronizeMediaReferences)(em, `project:${project.id}`, 'project', coverMediaId ? [`/api/v1/media/${coverMediaId}.webp`] : [], { project });
        result.projects.push({ sourceId: source.sourceId, id: project.id });
    }
}
//# sourceMappingURL=content-import-projects.js.map
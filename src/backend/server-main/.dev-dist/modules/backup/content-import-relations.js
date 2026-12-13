"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importContentRelations = importContentRelations;
const post_entity_1 = require("../../entities/post.entity");
const post_revision_entity_1 = require("../../entities/post-revision.entity");
const project_entity_1 = require("../../entities/project.entity");
const gallery_photo_entity_1 = require("../../entities/gallery-photo.entity");
const content_relation_plan_1 = require("./content-relation-plan");
async function importContentRelations(em, payload, plan, result) {
    const created = { post: result.posts, project: result.projects, gallery: result.gallery };
    let applied = 0;
    for (const type of ['post', 'project', 'gallery']) {
        for (const target of created[type]) {
            const source = (0, content_relation_plan_1.relationSources)(payload, type).find((item) => item.sourceId === target.sourceId);
            const related = (0, content_relation_plan_1.mappedRelations)(type, source.sourceId, source.values.relatedContent ?? [], plan.relationMapping ?? {}, created);
            applied += related.length;
            if (type === 'post') {
                const post = await em.findOneOrFail(post_entity_1.Post, { id: target.id });
                post.relatedContent = related;
                const revision = await em.findOneOrFail(post_revision_entity_1.PostRevision, { post, revision: post.revision });
                revision.snapshot = { ...revision.snapshot, relatedContent: related };
            }
            else if (type === 'project') {
                const project = await em.findOneOrFail(project_entity_1.Project, { id: target.id });
                project.relatedContent = related;
            }
            else {
                const gallery = await em.findOneOrFail(gallery_photo_entity_1.GalleryPhoto, { id: target.id });
                gallery.relatedContent = related;
            }
        }
    }
    result.relations = { applied, omitted: plan.omittedRelations ?? 0 };
    await em.flush();
}
//# sourceMappingURL=content-import-relations.js.map
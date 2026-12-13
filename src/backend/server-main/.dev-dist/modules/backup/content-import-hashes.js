"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postContentHash = postContentHash;
exports.flashContentHash = flashContentHash;
exports.momentContentHash = momentContentHash;
exports.galleryContentHash = galleryContentHash;
exports.projectContentHash = projectContentHash;
exports.promptContentHash = promptContentHash;
exports.subscriptionContentHash = subscriptionContentHash;
exports.calculateImportBasis = calculateImportBasis;
const content_package_1 = require("./content-package");
function postContentHash(values) {
    return (0, content_package_1.packageHash)({
        title: values.title.trim(),
        summary: values.summary ?? '',
        cover: values.cover ?? '',
        coverAlt: values.coverAlt ?? '',
        seoTitle: values.seoTitle ?? '',
        seoDescription: values.seoDescription ?? '',
        seoNoindex: values.seoNoindex ?? false,
        category: values.category,
        folder: values.folder.trim(),
        contentRaw: values.contentRaw ?? '',
        pinned: values.pinned ?? false,
        readTimeMinutes: values.readTimeMinutes ?? 5,
        tags: [...new Set(values.tags.map((tag) => tag.trim()))].sort(),
    });
}
function flashContentHash(values) {
    return (0, content_package_1.packageHash)({
        content: values.content?.trim() ?? '',
        tags: [...new Set((values.tags ?? []).map((tag) => tag.trim()))].sort(),
        images: values.images ?? [],
        type: values.type ?? 'memo',
        isPinned: values.isPinned ?? false,
    });
}
function momentContentHash(values, articleHash) {
    return (0, content_package_1.packageHash)({
        content: values.content?.trim() ?? '',
        topics: [...new Set(values.topics ?? [])].sort(),
        images: values.images ?? [],
        location: values.location || null,
        device: values.device || null,
        mood: values.mood || null,
        linkedLink: values.linkedLink ?? null,
        articleHash,
        isPinned: values.isPinned ?? false,
    });
}
function galleryContentHash(values) {
    const { status, relatedContent, ...content } = values;
    void status;
    void relatedContent;
    return (0, content_package_1.packageHash)({ ...content, externalUrl: values.externalUrl ?? null });
}
function projectContentHash(values) {
    const { status, relatedContent, ...content } = values;
    void status;
    void relatedContent;
    return (0, content_package_1.packageHash)(content);
}
function promptContentHash(values) {
    const { status, ...content } = values;
    void status;
    return (0, content_package_1.packageHash)({ ...content, tags: [...new Set(values.tags)].sort() });
}
function subscriptionContentHash(values) {
    const { status, faviconDomain, ...content } = values;
    void status;
    void faviconDomain;
    return (0, content_package_1.packageHash)(content);
}
function calculateImportBasis(params) {
    const { generation, current, aliases, addresses, includeSettings, site, policy, input, gallerySettings, linkSettings, } = params;
    return (0, content_package_1.packageHash)({
        context: generation,
        guestbook: current.guestbook,
        gallery: current.gallery,
        projects: current.projects,
        links: current.links,
        prompts: current.prompts ?? [],
        subscriptions: current.subscriptions ?? [],
        posts: current.posts.map((post) => ({ id: post.sourceId, values: post.values })),
        flashes: current.flashes.map((flash) => ({ id: flash.sourceId, values: flash.values })),
        moments: current.moments.map((note) => ({
            id: note.sourceId,
            values: note.values,
            deleted: note.deleted,
            comments: note.comments,
        })),
        folders: current.folders,
        tags: current.tags,
        aliases: aliases.map((alias) => ({ kind: alias.kind, alias: alias.alias, target: alias.target })),
        addresses: addresses.map((item) => ({ slug: item.slug, post: item.post.id })),
        media: current.media.map((item) => ({ id: item.id, sha256: item.sha256, deleted: item.deleted })),
        settings: includeSettings
            ? [
                site.revision,
                policy.revision,
                input.gallerySettings ? gallerySettings.revision : null,
                input.linkSettings ? linkSettings.revision : null,
            ]
            : null,
    });
}
//# sourceMappingURL=content-import-hashes.js.map
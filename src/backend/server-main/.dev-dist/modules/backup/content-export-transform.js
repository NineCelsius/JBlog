"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildExportPackage = buildExportPackage;
const post_snapshot_1 = require("../post/post-snapshot");
const site_settings_service_1 = require("../site/site-settings.service");
const content_export_items_1 = require("./content-export-items");
function buildExportPackage(data, mediaIncluded) {
    const { posts, comments, flashes, flashComments, assets, moments, guestbook, gallery, projects, links, prompts, subscriptions, linkSettings, gallerySettings, momentComments, folders, tags, site, policy, } = data;
    const byPost = new Map();
    for (const comment of comments) {
        const group = byPost.get(comment.post.id) ?? [];
        group.push({
            sourceId: comment.id,
            parentId: comment.parent?.id ?? null,
            author: comment.authorSnapshot.name,
            avatar: comment.authorSnapshot.avatar,
            content: comment.content,
            isOwner: comment.isOwner,
            status: comment.status,
            createdAt: comment.createdAt.toISOString(),
        });
        byPost.set(comment.post.id, group);
    }
    const byFlash = new Map();
    for (const comment of flashComments) {
        const group = byFlash.get(comment.flashNote.id) ?? [];
        group.push({
            author: comment.authorName,
            avatar: comment.authorAvatar,
            content: comment.content,
            status: comment.status,
            createdAt: comment.createdAt.toISOString(),
        });
        byFlash.set(comment.flashNote.id, group);
    }
    const { announcementUpdatedAt, ...siteValues } = (0, site_settings_service_1.withPresenceDefaults)(site.values);
    void announcementUpdatedAt;
    const { gallery: exportedGallery, gallerySettings: exportedGallerySettings } = (0, content_export_items_1.exportGalleryItems)(gallery, gallerySettings);
    const { links: exportedLinks, linkSettings: exportedLinkSettings } = (0, content_export_items_1.exportLinkItems)(links, linkSettings);
    const result = {
        format: 'tixxin-content',
        version: 22,
        omittedRelations: 0,
        exportedAt: new Date().toISOString(),
        mediaIncluded,
        posts: posts.map((post) => {
            const values = (0, post_snapshot_1.postSnapshot)(post);
            delete values.contentSections;
            return {
                sourceId: post.id,
                createdAt: post.createdAt.toISOString(),
                publishedAt: post.publishedAt.toISOString(),
                deleted: !!post.deletedAt,
                values,
                comments: byPost.get(post.id) ?? [],
            };
        }),
        flashes: flashes.map((note) => ({
            sourceId: note.id,
            createdAt: note.createdAt.toISOString(),
            values: {
                content: note.content,
                tags: note.tags,
                images: note.images,
                type: note.type,
                isPinned: note.isPinned,
                isDraft: note.isDraft,
                isArchived: note.isArchived,
            },
            comments: byFlash.get(note.id) ?? [],
        })),
        moments: moments.map((note) => ({
            sourceId: note.id,
            createdAt: note.createdAt.toISOString(),
            publishedAt: note.publishedAt?.toISOString() ?? null,
            deleted: !!note.deletedAt,
            values: {
                content: note.content,
                topics: note.topics,
                images: note.images,
                location: note.location ?? null,
                device: note.device ?? null,
                mood: note.mood ?? null,
                linkedArticleId: note.linkedArticle?.id ?? null,
                linkedLink: note.linkedLink ?? null,
                status: note.status,
                isPinned: note.isPinned,
            },
            comments: momentComments
                .filter((comment) => comment.moment.id === note.id)
                .map((comment) => ({
                sourceId: comment.id,
                author: comment.author,
                avatar: comment.avatar,
                content: comment.content,
                isOwner: comment.isOwner,
                status: comment.status,
                deleted: !!comment.deletedAt,
                createdAt: comment.createdAt.toISOString(),
                replyToId: comment.replyTo?.id ?? null,
            })),
        })),
        guestbook: guestbook.map((message) => ({
            sourceId: message.id,
            createdAt: message.createdAt.toISOString(),
            deleted: !!message.deletedAt,
            author: message.author,
            avatar: message.avatar,
            content: message.content,
            isOwner: message.isOwner,
            status: message.status,
            isPinned: message.isPinned,
            replyToId: message.replyTo?.id ?? null,
            ...(message.browser ? { browser: message.browser } : {}),
            ...(message.region ? { region: message.region } : {}),
        })),
        gallery: exportedGallery,
        gallerySettings: exportedGallerySettings,
        projects: (0, content_export_items_1.exportProjectItems)(projects),
        links: exportedLinks,
        linkSettings: exportedLinkSettings,
        prompts: (0, content_export_items_1.exportPromptItems)(prompts),
        subscriptions: (0, content_export_items_1.exportSubscriptionItems)(subscriptions),
        folders: folders.map((folder) => folder.label),
        tags: tags.map((tag) => ({ label: tag.label, color: tag.color })),
        site: siteValues,
        requireCommentApproval: policy.requireApproval,
        media: assets.map((asset) => ({
            id: asset.id,
            name: asset.originalName,
            alt: asset.alt,
            description: asset.description,
            sha256: asset.sha256,
            byteSize: asset.byteSize,
            width: asset.width,
            height: asset.height,
            createdAt: asset.createdAt.toISOString(),
            deleted: !!asset.deletedAt,
        })),
    };
    const targets = new Set([
        ...result.posts.filter((row) => !row.deleted).map((row) => `post:${row.sourceId}`),
        ...result.projects.filter((row) => !row.deleted).map((row) => `project:${row.sourceId}`),
        ...result.gallery.filter((row) => !row.deleted).map((row) => `gallery:${row.sourceId}`),
    ]);
    for (const row of [...result.posts, ...result.projects, ...result.gallery]) {
        const original = row.values.relatedContent ?? [];
        row.values.relatedContent = original.filter((relation) => targets.has(`${relation.type}:${relation.id}`));
        result.omittedRelations += original.length - row.values.relatedContent.length;
    }
    return result;
}
//# sourceMappingURL=content-export-transform.js.map
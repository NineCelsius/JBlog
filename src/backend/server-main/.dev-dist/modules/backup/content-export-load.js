"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertExportCounts = assertExportCounts;
exports.loadExportRows = loadExportRows;
exports.assertExportRows = assertExportRows;
exports.loadExportTaxonomy = loadExportTaxonomy;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const post_entity_1 = require("../../entities/post.entity");
const comment_entity_1 = require("../../entities/comment.entity");
const flash_note_entity_1 = require("../../entities/flash-note.entity");
const flash_comment_entity_1 = require("../../entities/flash-comment.entity");
const moment_entity_1 = require("../../entities/moment.entity");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const gallery_photo_entity_1 = require("../../entities/gallery-photo.entity");
const gallery_settings_entity_1 = require("../../entities/gallery-settings.entity");
const project_entity_1 = require("../../entities/project.entity");
const friend_link_entity_1 = require("../../entities/friend-link.entity");
const subscription_entity_1 = require("../../entities/subscription.entity");
const image_prompt_entity_1 = require("../../entities/image-prompt.entity");
const link_settings_entity_1 = require("../../entities/link-settings.entity");
const post_folder_entity_1 = require("../../entities/post-folder.entity");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const site_settings_entity_1 = require("../../entities/site-settings.entity");
const comment_policy_entity_1 = require("../../entities/comment-policy.entity");
const site_1 = require("../../common/constants/site");
const content_package_1 = require("./content-package");
const COUNT_SQL = `select (select count(*)::int from post) as posts, (select count(*)::int from flash_note) as flashes, (select count(*)::int from moment) as moments, (select count(*)::int from guestbook_message) as guestbook, (select count(*)::int from gallery_photo) as gallery, (select count(*)::int from project) as projects, (select count(*)::int from friend_link) as links, (select count(*)::int from image_prompt) as prompts, (select count(*)::int from subscription) as subscriptions, ((select count(*) from comment)+(select count(*) from flash_comment)+(select count(*) from moment_comment))::int as comments, (select count(*)::int from media_asset) as media, (select coalesce(sum(octet_length(coalesce(content_raw,content_sections::text,''))),0)::text from post) as bytes`;
async function assertExportCounts(em) {
    const [counts] = await em.execute(COUNT_SQL);
    if (!counts ||
        counts.posts > 1000 ||
        counts.flashes > 2000 ||
        counts.moments > 2000 ||
        counts.guestbook > 2000 ||
        counts.gallery > 3000 ||
        counts.projects > 2000 ||
        counts.links > 2000 ||
        counts.prompts > 3000 ||
        counts.subscriptions > 3000 ||
        counts.comments > 10000 ||
        counts.media > 300 ||
        Number(counts.bytes) > content_package_1.MAX_PACKAGE_BYTES)
        throw new common_1.PayloadTooLargeException((0, i18n_1.msg)('backup.exportTooLarge'));
}
async function loadExportRows(em) {
    const posts = await em.find(post_entity_1.Post, {}, { populate: ['tags'], orderBy: { id: 'asc' } });
    const comments = await em.find(comment_entity_1.Comment, {}, { orderBy: { id: 'asc' } });
    const flashes = await em.find(flash_note_entity_1.FlashNote, { userId: site_1.SITE_OWNER_ID }, { orderBy: { id: 'asc' } });
    const flashComments = await em.find(flash_comment_entity_1.FlashComment, { flashNote: { userId: site_1.SITE_OWNER_ID } }, { orderBy: { createdAt: 'asc', id: 'asc' } });
    const assets = await em.find(media_asset_entity_1.MediaAsset, {}, { orderBy: { id: 'asc' } });
    const moments = await em.find(moment_entity_1.Moment, {}, { orderBy: { id: 'asc' } });
    const guestbook = await em.find(guestbook_message_entity_1.GuestbookMessage, {}, { orderBy: { id: 'asc' } });
    const gallery = await em.find(gallery_photo_entity_1.GalleryPhoto, {}, { orderBy: { id: 'asc' } });
    const projects = await em.find(project_entity_1.Project, {}, { orderBy: { id: 'asc' } });
    const links = await em.find(friend_link_entity_1.FriendLink, {}, { orderBy: { id: 'asc' } });
    const prompts = await em.find(image_prompt_entity_1.ImagePrompt, {}, { orderBy: { id: 'asc' } });
    const subscriptions = await em.find(subscription_entity_1.Subscription, {}, { orderBy: { id: 'asc' } });
    const linkSettings = await em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' });
    const gallerySettings = await em.findOneOrFail(gallery_settings_entity_1.GallerySettings, { id: 'default' });
    const momentComments = await em.find(moment_comment_entity_1.MomentComment, {}, { orderBy: { createdAt: 'asc', id: 'asc' } });
    return {
        posts,
        comments,
        flashes,
        flashComments,
        assets,
        moments,
        guestbook,
        gallery,
        projects,
        links,
        prompts,
        subscriptions,
        linkSettings,
        gallerySettings,
        momentComments,
    };
}
function assertExportRows(rows, mediaIncluded) {
    const { comments, flashComments, momentComments, assets } = rows;
    if (rows.posts.length > 1000 ||
        rows.flashes.length > 2000 ||
        rows.moments.length > 2000 ||
        rows.guestbook.length > 2000 ||
        rows.gallery.length > 3000 ||
        rows.projects.length > 2000 ||
        rows.links.length > 2000 ||
        rows.prompts.length > 3000 ||
        rows.subscriptions.length > 3000 ||
        comments.length + flashComments.length + momentComments.length > 10000 ||
        assets.length > 300)
        throw new common_1.PayloadTooLargeException((0, i18n_1.msg)('backup.exportTooLarge'));
    if (mediaIncluded && assets.reduce((sum, asset) => sum + asset.width * asset.height, 0) > 100000000)
        throw new common_1.PayloadTooLargeException((0, i18n_1.msg)('backup.exportMediaTooLarge'));
}
async function loadExportTaxonomy(em) {
    const folders = await em.find(post_folder_entity_1.PostFolder, {}, { orderBy: { label: 'asc' } });
    const tags = await em.find(post_tag_entity_1.PostTag, {}, { orderBy: { label: 'asc' } });
    const site = await em.findOneOrFail(site_settings_entity_1.SiteSettings, { id: 'default' });
    const policy = await em.findOneOrFail(comment_policy_entity_1.CommentPolicy, { id: 'default' });
    return { folders, tags, site, policy };
}
//# sourceMappingURL=content-export-load.js.map
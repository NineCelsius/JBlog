"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mikroOrmOptions = void 0;
const migrations_1 = require("@mikro-orm/migrations");
const postgresql_1 = require("@mikro-orm/postgresql");
const seeder_1 = require("@mikro-orm/seeder");
const admin_user_entity_1 = require("../entities/admin-user.entity");
const admin_session_entity_1 = require("../entities/admin-session.entity");
const audit_entry_entity_1 = require("../entities/audit-entry.entity");
const content_context_entity_1 = require("../entities/content-context.entity");
const content_import_entity_1 = require("../entities/content-import.entity");
const comment_entity_1 = require("../entities/comment.entity");
const comment_submission_entity_1 = require("../entities/comment-submission.entity");
const comment_like_entity_1 = require("../entities/comment-like.entity");
const comment_policy_entity_1 = require("../entities/comment-policy.entity");
const site_settings_entity_1 = require("../entities/site-settings.entity");
const flash_comment_entity_1 = require("../entities/flash-comment.entity");
const flash_like_entity_1 = require("../entities/flash-like.entity");
const flash_note_entity_1 = require("../entities/flash-note.entity");
const moment_entity_1 = require("../entities/moment.entity");
const moment_comment_entity_1 = require("../entities/moment-comment.entity");
const moment_like_entity_1 = require("../entities/moment-like.entity");
const moment_reaction_entity_1 = require("../entities/moment-reaction.entity");
const development_fixture_entity_1 = require("../entities/development-fixture.entity");
const guestbook_message_entity_1 = require("../entities/guestbook-message.entity");
const guestbook_reaction_entity_1 = require("../entities/guestbook-reaction.entity");
const gallery_photo_entity_1 = require("../entities/gallery-photo.entity");
const gallery_settings_entity_1 = require("../entities/gallery-settings.entity");
const album_entity_1 = require("../entities/album.entity");
const album_photo_entity_1 = require("../entities/album-photo.entity");
const project_entity_1 = require("../entities/project.entity");
const subscription_entity_1 = require("../entities/subscription.entity");
const subscription_settings_entity_1 = require("../entities/subscription-settings.entity");
const image_prompt_entity_1 = require("../entities/image-prompt.entity");
const friend_link_entity_1 = require("../entities/friend-link.entity");
const friend_link_application_entity_1 = require("../entities/friend-link-application.entity");
const link_settings_entity_1 = require("../entities/link-settings.entity");
const site_presence_entity_1 = require("../entities/site-presence.entity");
const site_recent_visit_entity_1 = require("../entities/site-recent-visit.entity");
const site_visitor_entity_1 = require("../entities/site-visitor.entity");
const site_daily_stats_entity_1 = require("../entities/site-daily-stats.entity");
const site_traffic_daily_entity_1 = require("../entities/site-traffic-daily.entity");
const tab_category_entity_1 = require("../entities/tab-category.entity");
const tab_bookmark_entity_1 = require("../entities/tab-bookmark.entity");
const post_entity_1 = require("../entities/post.entity");
const post_folder_entity_1 = require("../entities/post-folder.entity");
const post_revision_entity_1 = require("../entities/post-revision.entity");
const taxonomy_alias_entity_1 = require("../entities/taxonomy-alias.entity");
const post_address_entity_1 = require("../entities/post-address.entity");
const media_asset_entity_1 = require("../entities/media-asset.entity");
const media_reference_entity_1 = require("../entities/media-reference.entity");
const post_batch_operation_entity_1 = require("../entities/post-batch-operation.entity");
const post_like_entity_1 = require("../entities/post-like.entity");
const post_tag_entity_1 = require("../entities/post-tag.entity");
const post_view_entity_1 = require("../entities/post-view.entity");
const refresh_token_entity_1 = require("../entities/refresh-token.entity");
const operation_control_entity_1 = require("../entities/operation-control.entity");
const background_task_entity_1 = require("../entities/background-task.entity");
const owner_notification_entity_1 = require("../entities/owner-notification.entity");
const environment_1 = require("./environment");
const node_path_1 = require("node:path");
(0, environment_1.loadLocalEnvironment)();
const ORM_ENTITIES = [
    operation_control_entity_1.OperationControl,
    background_task_entity_1.BackgroundTask,
    owner_notification_entity_1.OwnerNotification,
    post_entity_1.Post,
    post_folder_entity_1.PostFolder,
    post_revision_entity_1.PostRevision,
    taxonomy_alias_entity_1.TaxonomyAlias,
    post_address_entity_1.PostAddress,
    media_asset_entity_1.MediaAsset,
    media_reference_entity_1.MediaReference,
    post_batch_operation_entity_1.PostBatchOperation,
    post_tag_entity_1.PostTag,
    post_like_entity_1.PostLike,
    post_view_entity_1.PostView,
    comment_entity_1.Comment,
    comment_submission_entity_1.CommentSubmission,
    comment_like_entity_1.CommentLike,
    comment_policy_entity_1.CommentPolicy,
    site_settings_entity_1.SiteSettings,
    site_settings_entity_1.SiteSettingsRevision,
    admin_user_entity_1.AdminUser,
    admin_session_entity_1.AdminSession,
    audit_entry_entity_1.AuditEntry,
    content_context_entity_1.ContentContext,
    content_import_entity_1.ContentImport,
    refresh_token_entity_1.RefreshToken,
    flash_note_entity_1.FlashNote,
    flash_comment_entity_1.FlashComment,
    flash_like_entity_1.FlashLike,
    moment_entity_1.Moment,
    moment_comment_entity_1.MomentComment,
    moment_like_entity_1.MomentLike,
    moment_reaction_entity_1.MomentReaction,
    development_fixture_entity_1.DevelopmentFixture,
    guestbook_message_entity_1.GuestbookMessage,
    guestbook_reaction_entity_1.GuestbookReaction,
    gallery_photo_entity_1.GalleryPhoto,
    gallery_settings_entity_1.GallerySettings,
    album_entity_1.Album,
    album_photo_entity_1.AlbumPhoto,
    project_entity_1.Project,
    subscription_entity_1.Subscription,
    subscription_settings_entity_1.SubscriptionSettings,
    image_prompt_entity_1.ImagePrompt,
    friend_link_entity_1.FriendLink,
    friend_link_application_entity_1.FriendLinkApplication,
    link_settings_entity_1.LinkSettings,
    site_presence_entity_1.SitePresence,
    site_recent_visit_entity_1.SiteRecentVisit,
    site_visitor_entity_1.SiteVisitor,
    site_daily_stats_entity_1.SiteDailyStats,
    site_traffic_daily_entity_1.SiteTrafficDaily,
    tab_category_entity_1.TabCategory,
    tab_bookmark_entity_1.TabBookmark,
];
exports.mikroOrmOptions = (0, postgresql_1.defineConfig)({
    clientUrl: (0, environment_1.requireDatabaseUrl)(),
    entities: [...ORM_ENTITIES],
    extensions: [migrations_1.Migrator, seeder_1.SeedManager],
    migrations: {
        snapshot: process.env.NODE_ENV !== 'test',
        path: (0, node_path_1.join)(__dirname, '../migrations'),
        pathTs: './src/migrations',
        fileName: (timestamp, name) => `${timestamp}_${name ?? 'migration'}`,
    },
    seeder: {
        path: './dist/seeders',
        pathTs: './src/seeders',
    },
    debug: process.env.LOG_SQL === 'true' ? ['query'] : false,
});
//# sourceMappingURL=mikro-orm.options.js.map
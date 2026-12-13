"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = exports.MESSAGE_TABLES = void 0;
const common_messages_1 = require("./common.messages");
const auth_messages_1 = require("./auth.messages");
const post_messages_1 = require("./post.messages");
const comment_messages_1 = require("./comment.messages");
const flash_messages_1 = require("./flash.messages");
const moment_messages_1 = require("./moment.messages");
const guestbook_messages_1 = require("./guestbook.messages");
const gallery_messages_1 = require("./gallery.messages");
const album_messages_1 = require("./album.messages");
const project_messages_1 = require("./project.messages");
const link_messages_1 = require("./link.messages");
const prompt_messages_1 = require("./prompt.messages");
const subscription_messages_1 = require("./subscription.messages");
const media_messages_1 = require("./media.messages");
const site_messages_1 = require("./site.messages");
const backup_messages_1 = require("./backup.messages");
const package_messages_1 = require("./package.messages");
const operations_messages_1 = require("./operations.messages");
const audit_messages_1 = require("./audit.messages");
const setup_messages_1 = require("./setup.messages");
const og_messages_1 = require("./og.messages");
const tab_messages_1 = require("./tab.messages");
exports.MESSAGE_TABLES = {
    common: common_messages_1.commonMessages,
    auth: auth_messages_1.authMessages,
    post: post_messages_1.postMessages,
    comment: comment_messages_1.commentMessages,
    flash: flash_messages_1.flashMessages,
    moment: moment_messages_1.momentMessages,
    guestbook: guestbook_messages_1.guestbookMessages,
    gallery: gallery_messages_1.galleryMessages,
    album: album_messages_1.albumMessages,
    project: project_messages_1.projectMessages,
    link: link_messages_1.linkMessages,
    prompt: prompt_messages_1.promptMessages,
    subscription: subscription_messages_1.subscriptionMessages,
    media: media_messages_1.mediaMessages,
    site: site_messages_1.siteMessages,
    backup: backup_messages_1.backupMessages,
    package: package_messages_1.packageMessages,
    operations: operations_messages_1.operationsMessages,
    audit: audit_messages_1.auditMessages,
    setup: setup_messages_1.setupMessages,
    og: og_messages_1.ogMessages,
    tab: tab_messages_1.tabMessages,
};
exports.MESSAGES = {
    ...common_messages_1.commonMessages,
    ...auth_messages_1.authMessages,
    ...post_messages_1.postMessages,
    ...comment_messages_1.commentMessages,
    ...flash_messages_1.flashMessages,
    ...moment_messages_1.momentMessages,
    ...guestbook_messages_1.guestbookMessages,
    ...gallery_messages_1.galleryMessages,
    ...album_messages_1.albumMessages,
    ...project_messages_1.projectMessages,
    ...link_messages_1.linkMessages,
    ...prompt_messages_1.promptMessages,
    ...subscription_messages_1.subscriptionMessages,
    ...media_messages_1.mediaMessages,
    ...site_messages_1.siteMessages,
    ...backup_messages_1.backupMessages,
    ...package_messages_1.packageMessages,
    ...operations_messages_1.operationsMessages,
    ...audit_messages_1.auditMessages,
    ...setup_messages_1.setupMessages,
    ...og_messages_1.ogMessages,
    ...tab_messages_1.tabMessages,
};
//# sourceMappingURL=index.js.map
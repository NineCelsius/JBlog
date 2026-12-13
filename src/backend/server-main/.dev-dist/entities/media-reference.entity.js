"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaReference = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
const post_entity_1 = require("./post.entity");
const flash_note_entity_1 = require("./flash-note.entity");
const comment_entity_1 = require("./comment.entity");
const flash_comment_entity_1 = require("./flash-comment.entity");
const moment_entity_1 = require("./moment.entity");
const moment_comment_entity_1 = require("./moment-comment.entity");
const guestbook_message_entity_1 = require("./guestbook-message.entity");
const gallery_photo_entity_1 = require("./gallery-photo.entity");
const album_photo_entity_1 = require("./album-photo.entity");
const project_entity_1 = require("./project.entity");
const subscription_entity_1 = require("./subscription.entity");
const friend_link_entity_1 = require("./friend-link.entity");
const image_prompt_entity_1 = require("./image-prompt.entity");
let MediaReference = class MediaReference {
    id;
    asset;
    sourceKey;
    kind;
    post;
    flashNote;
    revision;
    comment;
    flashComment;
    moment;
    momentComment;
    guestbookMessage;
    galleryPhoto;
    albumPhoto;
    project;
    subscription;
    friendLink;
    imagePrompt;
};
exports.MediaReference = MediaReference;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], MediaReference.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, deleteRule: 'restrict' }),
    __metadata("design:type", media_asset_entity_1.MediaAsset)
], MediaReference.prototype, "asset", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], MediaReference.prototype, "sourceKey", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], MediaReference.prototype, "kind", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => post_entity_1.Post, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", post_entity_1.Post)
], MediaReference.prototype, "post", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => flash_note_entity_1.FlashNote, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", flash_note_entity_1.FlashNote)
], MediaReference.prototype, "flashNote", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], MediaReference.prototype, "revision", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => comment_entity_1.Comment, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", comment_entity_1.Comment)
], MediaReference.prototype, "comment", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => flash_comment_entity_1.FlashComment, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", flash_comment_entity_1.FlashComment)
], MediaReference.prototype, "flashComment", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => moment_entity_1.Moment, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", moment_entity_1.Moment)
], MediaReference.prototype, "moment", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => moment_comment_entity_1.MomentComment, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", moment_comment_entity_1.MomentComment)
], MediaReference.prototype, "momentComment", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => guestbook_message_entity_1.GuestbookMessage, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", guestbook_message_entity_1.GuestbookMessage)
], MediaReference.prototype, "guestbookMessage", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => gallery_photo_entity_1.GalleryPhoto, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", gallery_photo_entity_1.GalleryPhoto)
], MediaReference.prototype, "galleryPhoto", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => album_photo_entity_1.AlbumPhoto, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", album_photo_entity_1.AlbumPhoto)
], MediaReference.prototype, "albumPhoto", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => project_entity_1.Project, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", project_entity_1.Project)
], MediaReference.prototype, "project", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => subscription_entity_1.Subscription, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", subscription_entity_1.Subscription)
], MediaReference.prototype, "subscription", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => friend_link_entity_1.FriendLink, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", friend_link_entity_1.FriendLink)
], MediaReference.prototype, "friendLink", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => image_prompt_entity_1.ImagePrompt, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", image_prompt_entity_1.ImagePrompt)
], MediaReference.prototype, "imagePrompt", void 0);
exports.MediaReference = MediaReference = __decorate([
    (0, core_1.Entity)({ tableName: 'media_reference' }),
    (0, core_1.Unique)({ properties: ['asset', 'sourceKey'] })
], MediaReference);
//# sourceMappingURL=media-reference.entity.js.map
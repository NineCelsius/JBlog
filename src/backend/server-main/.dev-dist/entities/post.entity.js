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
exports.Post = exports.POST_STATUSES = exports.POST_CATEGORIES = void 0;
const core_1 = require("@mikro-orm/core");
const post_tag_entity_1 = require("./post-tag.entity");
exports.POST_CATEGORIES = ['tech', 'life'];
exports.POST_STATUSES = ['draft', 'published', 'archived'];
let Post = class Post {
    [core_1.OptionalProps];
    relatedContent = [];
    id;
    title;
    revision = 0;
    slug;
    coverAlt;
    seoTitle;
    seoDescription;
    seoNoindex = false;
    summary;
    cover;
    category;
    folder;
    readTimeMinutes;
    contentRaw;
    contentSections;
    pinned = false;
    status = 'published';
    publishedAt;
    views = 0;
    likes = 0;
    commentCount = 0;
    tags = new core_1.Collection(this);
    createdAt = new Date();
    updatedAt = new Date();
    deletedAt;
};
exports.Post = Post;
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Post.prototype, "relatedContent", void 0);
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], Post.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Post.prototype, "title", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], Post.prototype, "slug", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "coverAlt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "seoTitle", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "seoDescription", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Post.prototype, "seoNoindex", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Post.prototype, "summary", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "cover", void 0);
__decorate([
    (0, core_1.Enum)({ items: () => exports.POST_CATEGORIES, nativeEnumName: 'post_category' }),
    __metadata("design:type", String)
], Post.prototype, "category", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Post.prototype, "folder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer' }),
    __metadata("design:type", Number)
], Post.prototype, "readTimeMinutes", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "contentRaw", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Post.prototype, "contentSections", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Post.prototype, "pinned", void 0);
__decorate([
    (0, core_1.Enum)({ items: () => exports.POST_STATUSES, nativeEnumName: 'post_status' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], Post.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    (0, core_1.Index)(),
    __metadata("design:type", Date)
], Post.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "views", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "likes", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "commentCount", void 0);
__decorate([
    (0, core_1.ManyToMany)({ entity: () => post_tag_entity_1.PostTag, pivotTable: 'post_tag_map' }),
    __metadata("design:type", Object)
], Post.prototype, "tags", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], Post.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], Post.prototype, "updatedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    (0, core_1.Index)(),
    __metadata("design:type", Date)
], Post.prototype, "deletedAt", void 0);
exports.Post = Post = __decorate([
    (0, core_1.Entity)({ tableName: 'post' }),
    (0, core_1.Index)({
        name: 'post_title_trgm_idx',
        expression: 'create index "post_title_trgm_idx" on "post" using gin ("title" gin_trgm_ops)',
    }),
    (0, core_1.Index)({
        name: 'post_summary_trgm_idx',
        expression: 'create index "post_summary_trgm_idx" on "post" using gin ("summary" gin_trgm_ops)',
    }),
    (0, core_1.Index)({
        name: 'post_content_raw_trgm_idx',
        expression: 'create index "post_content_raw_trgm_idx" on "post" using gin ("content_raw" gin_trgm_ops)',
    })
], Post);
//# sourceMappingURL=post.entity.js.map
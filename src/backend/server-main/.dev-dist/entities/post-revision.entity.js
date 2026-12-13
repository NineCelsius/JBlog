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
exports.PostRevision = void 0;
const core_1 = require("@mikro-orm/core");
const post_entity_1 = require("./post.entity");
let PostRevision = class PostRevision {
    id;
    post;
    revision;
    snapshot;
    reason;
    createdAt = new Date();
};
exports.PostRevision = PostRevision;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], PostRevision.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => post_entity_1.Post, deleteRule: 'cascade' }),
    __metadata("design:type", post_entity_1.Post)
], PostRevision.prototype, "post", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer' }),
    __metadata("design:type", Number)
], PostRevision.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Object)
], PostRevision.prototype, "snapshot", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], PostRevision.prototype, "reason", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], PostRevision.prototype, "createdAt", void 0);
exports.PostRevision = PostRevision = __decorate([
    (0, core_1.Entity)({ tableName: 'post_revision' }),
    (0, core_1.Unique)({ properties: ['post', 'revision'] })
], PostRevision);
//# sourceMappingURL=post-revision.entity.js.map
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
exports.CommentSubmission = void 0;
const core_1 = require("@mikro-orm/core");
const comment_entity_1 = require("./comment.entity");
let CommentSubmission = class CommentSubmission {
    id;
    requestHash;
    comment;
    createdAt = new Date();
};
exports.CommentSubmission = CommentSubmission;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], CommentSubmission.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], CommentSubmission.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => comment_entity_1.Comment, nullable: true, deleteRule: 'set null' }),
    __metadata("design:type", Object)
], CommentSubmission.prototype, "comment", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Object)
], CommentSubmission.prototype, "createdAt", void 0);
exports.CommentSubmission = CommentSubmission = __decorate([
    (0, core_1.Entity)({ tableName: 'comment_submission' })
], CommentSubmission);
//# sourceMappingURL=comment-submission.entity.js.map
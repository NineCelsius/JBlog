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
exports.FriendLinkApplication = exports.LINK_APPLICATION_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
exports.LINK_APPLICATION_STATUSES = ['pending', 'approved', 'rejected'];
let FriendLinkApplication = class FriendLinkApplication {
    [core_1.OptionalProps];
    id;
    name;
    url;
    description = '';
    contact;
    message = '';
    status = 'pending';
    handledAt;
    createdLinkId;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.FriendLinkApplication = FriendLinkApplication;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], FriendLinkApplication.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FriendLinkApplication.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FriendLinkApplication.prototype, "url", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], FriendLinkApplication.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FriendLinkApplication.prototype, "contact", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], FriendLinkApplication.prototype, "message", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'pending' }),
    __metadata("design:type", String)
], FriendLinkApplication.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], FriendLinkApplication.prototype, "handledAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], FriendLinkApplication.prototype, "createdLinkId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], FriendLinkApplication.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], FriendLinkApplication.prototype, "updatedAt", void 0);
exports.FriendLinkApplication = FriendLinkApplication = __decorate([
    (0, core_1.Entity)({ tableName: 'friend_link_application' }),
    (0, core_1.Index)({ name: 'friend_link_application_status_created_idx', properties: ['status', 'createdAt'] }),
    (0, core_1.Index)({
        name: 'friend_link_application_pending_url_unique',
        expression: `create unique index "friend_link_application_pending_url_unique" on "friend_link_application" ("url") where "status" = 'pending'`,
    })
], FriendLinkApplication);
//# sourceMappingURL=friend-link-application.entity.js.map
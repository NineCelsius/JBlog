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
exports.OwnerNotification = void 0;
const core_1 = require("@mikro-orm/core");
let OwnerNotification = class OwnerNotification {
    id;
    eventKey;
    kind;
    sourceId;
    reason;
    readAt;
    createdAt = new Date();
};
exports.OwnerNotification = OwnerNotification;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], OwnerNotification.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Unique)(),
    __metadata("design:type", String)
], OwnerNotification.prototype, "eventKey", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], OwnerNotification.prototype, "kind", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], OwnerNotification.prototype, "sourceId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], OwnerNotification.prototype, "reason", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], OwnerNotification.prototype, "readAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Object)
], OwnerNotification.prototype, "createdAt", void 0);
exports.OwnerNotification = OwnerNotification = __decorate([
    (0, core_1.Entity)({ tableName: 'owner_notification' }),
    (0, core_1.Index)({ name: 'owner_notification_unread_index', properties: ['readAt', 'createdAt'] })
], OwnerNotification);
//# sourceMappingURL=owner-notification.entity.js.map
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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminAlbumController = exports.AlbumController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const album_service_1 = require("./album.service");
const album_dto_1 = require("./album.dto");
let AlbumController = class AlbumController {
    albums;
    constructor(albums) {
        this.albums = albums;
    }
    list(query) {
        return this.albums.list(query);
    }
    detail(id) {
        return this.albums.detail(id);
    }
};
exports.AlbumController = AlbumController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [album_dto_1.AlbumQuery]),
    __metadata("design:returntype", void 0)
], AlbumController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AlbumController.prototype, "detail", null);
exports.AlbumController = AlbumController = __decorate([
    (0, common_1.Controller)('albums'),
    __metadata("design:paramtypes", [album_service_1.AlbumService])
], AlbumController);
let AdminAlbumController = class AdminAlbumController {
    albums;
    constructor(albums) {
        this.albums = albums;
    }
    list(query) {
        return this.albums.list(query, true);
    }
    detail(id) {
        return this.albums.detail(id, true);
    }
    create(body) {
        return this.albums.save(null, body);
    }
    update(id, body) {
        return this.albums.save(id, body);
    }
    remove(id, query) {
        return this.albums.remove(id, query.revision);
    }
    appendPhotos(id, body) {
        return this.albums.appendPhotos(id, body);
    }
    createPhoto(id, body) {
        return this.albums.savePhoto(id, null, body);
    }
    updatePhoto(id, photoId, body) {
        return this.albums.savePhoto(id, photoId, body);
    }
    removePhoto(id, photoId, query) {
        return this.albums.removePhoto(id, photoId, query.revision);
    }
};
exports.AdminAlbumController = AdminAlbumController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [album_dto_1.AdminAlbumQuery]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [album_dto_1.SaveAlbumDto]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, album_dto_1.SaveAlbumDto]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, album_dto_1.AlbumRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/photos'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, album_dto_1.AppendAlbumPhotosDto]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "appendPhotos", null);
__decorate([
    (0, common_1.Post)(':id/photos/new'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, album_dto_1.SaveAlbumPhotoDto]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "createPhoto", null);
__decorate([
    (0, common_1.Patch)(':id/photos/:photoId'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('photoId', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, album_dto_1.SaveAlbumPhotoDto]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "updatePhoto", null);
__decorate([
    (0, common_1.Delete)(':id/photos/:photoId'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('photoId', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, album_dto_1.AlbumRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminAlbumController.prototype, "removePhoto", null);
exports.AdminAlbumController = AdminAlbumController = __decorate([
    (0, common_1.Controller)('admin/albums'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [album_service_1.AlbumService])
], AdminAlbumController);
//# sourceMappingURL=album.controller.js.map
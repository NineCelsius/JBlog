"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackupModule = void 0;
const common_1 = require("@nestjs/common");
const post_module_1 = require("../post/post.module");
const flash_module_1 = require("../flash/flash.module");
const site_module_1 = require("../site/site.module");
const comment_module_1 = require("../comment/comment.module");
const media_module_1 = require("../media/media.module");
const backup_controller_1 = require("./backup.controller");
const content_export_service_1 = require("./content-export.service");
const content_import_service_1 = require("./content-import.service");
const maintenance_controller_1 = require("./maintenance.controller");
const maintenance_service_1 = require("./maintenance.service");
let BackupModule = class BackupModule {
};
exports.BackupModule = BackupModule;
exports.BackupModule = BackupModule = __decorate([
    (0, common_1.Module)({
        imports: [post_module_1.PostModule, flash_module_1.FlashModule, site_module_1.SiteModule, comment_module_1.CommentModule, media_module_1.MediaModule],
        controllers: [backup_controller_1.BackupController, maintenance_controller_1.MaintenanceController],
        providers: [content_export_service_1.ContentExportService, content_import_service_1.ContentImportService, maintenance_service_1.MaintenanceService],
    })
], BackupModule);
//# sourceMappingURL=backup.module.js.map
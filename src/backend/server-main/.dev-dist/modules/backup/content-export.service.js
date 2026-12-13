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
exports.ContentExportService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const media_storage_1 = require("../media/media-storage");
const content_package_1 = require("./content-package");
const content_export_transform_1 = require("./content-export-transform");
const content_export_media_1 = require("./content-export-media");
const content_export_load_1 = require("./content-export-load");
let ContentExportService = class ContentExportService {
    em;
    storage;
    constructor(em, storage) {
        this.em = em;
        this.storage = storage;
    }
    async snapshot(mediaIncluded, manager) {
        const capture = (em) => this.capture(em, mediaIncluded);
        return manager
            ? capture(manager)
            : this.em.transactional(capture, { isolationLevel: core_1.IsolationLevel.REPEATABLE_READ });
    }
    async capture(em, mediaIncluded) {
        await (0, content_export_load_1.assertExportCounts)(em);
        const rows = await (0, content_export_load_1.loadExportRows)(em);
        (0, content_export_load_1.assertExportRows)(rows, mediaIncluded);
        const taxonomy = await (0, content_export_load_1.loadExportTaxonomy)(em);
        const result = (0, content_export_transform_1.buildExportPackage)({ ...rows, ...taxonomy }, mediaIncluded);
        const size = Buffer.byteLength(JSON.stringify(result));
        if (size > content_package_1.MAX_PACKAGE_BYTES)
            throw new common_1.PayloadTooLargeException((0, i18n_1.msg)('backup.packageOver50mb'));
        if (mediaIncluded) {
            await (0, content_export_media_1.packExportMedia)(this.storage, result.media, size);
        }
        return result;
    }
};
exports.ContentExportService = ContentExportService;
exports.ContentExportService = ContentExportService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        media_storage_1.MediaStorage])
], ContentExportService);
//# sourceMappingURL=content-export.service.js.map
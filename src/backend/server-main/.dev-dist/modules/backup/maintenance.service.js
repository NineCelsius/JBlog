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
exports.MaintenanceService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const node_crypto_1 = require("node:crypto");
const media_storage_1 = require("../media/media-storage");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const content_context_entity_1 = require("../../entities/content-context.entity");
const i18n_1 = require("../../common/i18n");
let MaintenanceService = class MaintenanceService {
    em;
    orm;
    storage;
    constructor(em, orm, storage) {
        this.em = em;
        this.orm = orm;
        this.storage = storage;
    }
    async diagnostics() {
        await this.em.execute('select 1');
        const [migrations, storage, context, media] = await Promise.all([
            this.orm.getMigrator().getPendingMigrations(),
            this.storage.probe(),
            this.em.findOneOrFail(content_context_entity_1.ContentContext, { id: 'default' }),
            this.em.count(media_asset_entity_1.MediaAsset, {}),
        ]);
        const drift = (await this.orm.schema.getUpdateSchemaSQL({ wrap: false })).trim().length > 0;
        return {
            checkedAt: new Date().toISOString(),
            databaseReachable: true,
            pendingMigrations: migrations.length,
            schemaDrift: drift,
            storage,
            mediaRecords: media,
            contentContextRequired: context.requireContext,
            runtime: {
                node: process.version,
                nodeSupported: Number(process.versions.node.split('.')[0]) === 26,
                environment: process.env.NODE_ENV ?? 'development',
            },
        };
    }
    async mediaCheck(locale = 'zh-CN') {
        const assets = await this.em.find(media_asset_entity_1.MediaAsset, {}, { fields: ['id', 'storageKey', 'sha256', 'byteSize', 'deletedAt'], orderBy: { id: 'asc' } });
        const problems = [];
        for (const asset of assets) {
            try {
                const bytes = await this.storage.readIfExists(asset.storageKey);
                if (!bytes)
                    problems.push({
                        id: asset.id,
                        deleted: !!asset.deletedAt,
                        reason: (0, i18n_1.translate)(locale, 'backup.mediaFileMissing'),
                    });
                else if (bytes.length !== asset.byteSize || (0, node_crypto_1.createHash)('sha256').update(bytes).digest('hex') !== asset.sha256)
                    problems.push({
                        id: asset.id,
                        deleted: !!asset.deletedAt,
                        reason: (0, i18n_1.translate)(locale, 'backup.mediaIntegrityMismatch'),
                    });
            }
            catch {
                problems.push({
                    id: asset.id,
                    deleted: !!asset.deletedAt,
                    reason: (0, i18n_1.translate)(locale, 'backup.mediaFileUnreadable'),
                });
            }
        }
        return { checkedAt: new Date().toISOString(), checked: assets.length, problems };
    }
};
exports.MaintenanceService = MaintenanceService;
exports.MaintenanceService = MaintenanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        postgresql_1.MikroORM,
        media_storage_1.MediaStorage])
], MaintenanceService);
//# sourceMappingURL=maintenance.service.js.map
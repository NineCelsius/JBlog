"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePackageGallery = parsePackageGallery;
exports.parsePackageGallerySettings = parsePackageGallerySettings;
exports.parsePackageProjects = parsePackageProjects;
const class_validator_1 = require("class-validator");
const gallery_photo_entity_1 = require("../../entities/gallery-photo.entity");
const gallery_values_1 = require("../gallery/gallery-values");
const project_values_1 = require("../project/project-values");
const content_package_helpers_1 = require("./content-package-helpers");
function parsePackageGallery(rawGallery, version, relations) {
    const gallery = (0, content_package_helpers_1.array)(version >= 4 ? rawGallery : [], 'gallery', 3000).map((value, index) => {
        const path = `gallery[${index}]`;
        const row = (0, content_package_helpers_1.record)(value, path, ['sourceId', 'createdAt', 'publishedAt', 'deleted', 'values']);
        const values = (0, content_package_helpers_1.record)(row.values, `${path}.values`, [
            'mediaId',
            ...(version >= 9 ? ['relatedContent'] : []),
            ...(version >= 7 ? ['externalUrl'] : []),
            'title',
            'description',
            'category',
            'takenOn',
            'location',
            'device',
            'status',
            'sortOrder',
        ]);
        const mediaId = version >= 7 && values.mediaId === null ? null : (0, content_package_helpers_1.text)(values.mediaId, `${path}.mediaId`, 36, 1);
        const externalUrl = version >= 7 && values.externalUrl !== null
            ? (0, gallery_values_1.galleryExternalUrl)((0, content_package_helpers_1.text)(values.externalUrl, `${path}.externalUrl`, 2048, 1))
            : null;
        if ((mediaId !== null && !(0, class_validator_1.isUUID)(mediaId, '4')) ||
            Boolean(mediaId) === Boolean(externalUrl) ||
            !gallery_photo_entity_1.GALLERY_STATUSES.includes(values.status))
            (0, content_package_helpers_1.fail)(path);
        const takenOn = values.takenOn === null ? null : (0, content_package_helpers_1.text)(values.takenOn, `${path}.takenOn`, 10, 10);
        if (takenOn !== null && (!/^\d{4}-\d{2}-\d{2}$/.test(takenOn) || !(0, class_validator_1.isISO8601)(takenOn, { strict: true })))
            (0, content_package_helpers_1.fail)(`${path}.takenOn`);
        if (!Number.isInteger(values.sortOrder) ||
            Number(values.sortOrder) < -1000000 ||
            Number(values.sortOrder) > 1000000)
            (0, content_package_helpers_1.fail)(`${path}.sortOrder`);
        return {
            sourceId: (0, content_package_helpers_1.number)(row.sourceId, `${path}.sourceId`),
            createdAt: (0, content_package_helpers_1.date)(row.createdAt, `${path}.createdAt`),
            publishedAt: row.publishedAt === null ? null : (0, content_package_helpers_1.date)(row.publishedAt, `${path}.publishedAt`),
            deleted: (0, content_package_helpers_1.boolean)(row.deleted, `${path}.deleted`),
            values: {
                mediaId: mediaId?.toLowerCase() ?? null,
                relatedContent: relations(values.relatedContent, `${path}.relatedContent`, 'gallery', (0, content_package_helpers_1.number)(row.sourceId, `${path}.sourceId`)),
                externalUrl,
                title: (0, content_package_helpers_1.text)(values.title, `${path}.title`, 160, 1).trim(),
                description: (0, content_package_helpers_1.text)(values.description, `${path}.description`, 5000).trim(),
                category: (0, content_package_helpers_1.text)(values.category, `${path}.category`, 40).trim(),
                takenOn,
                location: (0, content_package_helpers_1.text)(values.location, `${path}.location`, 160).trim(),
                device: (0, content_package_helpers_1.text)(values.device, `${path}.device`, 160).trim(),
                status: values.status,
                sortOrder: Number(values.sortOrder),
            },
        };
    });
    if (new Set(gallery.map((photo) => photo.sourceId)).size !== gallery.length)
        (0, content_package_helpers_1.fail)('package.fieldGalleryIdDuplicate');
    return gallery;
}
function parsePackageGallerySettings(rawSettings, version) {
    if (version < 4)
        return null;
    const settings = (0, content_package_helpers_1.record)(rawSettings, 'gallerySettings', ['gear']);
    return {
        gear: (0, content_package_helpers_1.array)(settings.gear, 'gallerySettings.gear', 12).map((value) => {
            const row = (0, content_package_helpers_1.record)(value, 'package.fieldGalleryGear', ['icon', 'name', 'description']);
            if (typeof row.icon !== 'string' || !['lucide:camera', 'lucide:circle', 'lucide:smartphone'].includes(row.icon))
                (0, content_package_helpers_1.fail)('package.fieldGalleryGearIcon');
            return {
                icon: row.icon,
                name: (0, content_package_helpers_1.text)(row.name, 'package.fieldGalleryGearName', 80, 1).trim(),
                description: (0, content_package_helpers_1.text)(row.description, 'package.fieldGalleryGearDescription', 300).trim(),
            };
        }),
    };
}
function parsePackageProjects(rawProjects, version, relations) {
    const projects = (0, content_package_helpers_1.array)(version >= 5 ? rawProjects : [], 'projects', 2000).map((value, index) => {
        const path = `projects[${index}]`;
        const row = (0, content_package_helpers_1.record)(value, path, ['sourceId', 'createdAt', 'publishedAt', 'deleted', 'values']);
        const values = (0, content_package_helpers_1.record)(row.values, `${path}.values`, [
            'title',
            ...(version >= 9 ? ['relatedContent'] : []),
            'description',
            'coverMediaId',
            'tags',
            'links',
            'progress',
            'status',
            'sortOrder',
        ]);
        const coverMediaId = values.coverMediaId === null ? null : (0, content_package_helpers_1.text)(values.coverMediaId, `${path}.coverMediaId`, 36, 1);
        if (coverMediaId !== null && !(0, class_validator_1.isUUID)(coverMediaId, '4'))
            (0, content_package_helpers_1.fail)(`${path}.coverMediaId`);
        if (typeof values.progress !== 'string' ||
            !['active', 'dev', 'archived'].includes(values.progress) ||
            typeof values.status !== 'string' ||
            !['draft', 'published', 'withdrawn'].includes(values.status))
            (0, content_package_helpers_1.fail)(`${path}.progress/status`);
        if (!Number.isInteger(values.sortOrder) ||
            Number(values.sortOrder) < -1000000 ||
            Number(values.sortOrder) > 1000000)
            (0, content_package_helpers_1.fail)(`${path}.sortOrder`);
        const tagLabels = new Set();
        const tags = (0, content_package_helpers_1.array)(values.tags, `${path}.tags`, 20)
            .map((tagVal) => {
            const tag = (0, content_package_helpers_1.record)(tagVal, `${path}.tags`, ['label', 'color']);
            if (typeof tag.color !== 'string' || !['emerald', 'blue', 'amber', 'sky', 'rose', 'slate'].includes(tag.color))
                (0, content_package_helpers_1.fail)(`${path}.tags.color`);
            return {
                label: (0, content_package_helpers_1.text)(tag.label, `${path}.tags.label`, 40, 1).trim(),
                color: tag.color,
            };
        })
            .filter((tag) => {
            const key = tag.label.toLowerCase();
            if (tagLabels.has(key))
                return false;
            tagLabels.add(key);
            return true;
        });
        const kinds = new Set();
        const links = (0, content_package_helpers_1.array)(values.links, `${path}.links`, 4).map((linkVal) => {
            const link = (0, content_package_helpers_1.record)(linkVal, `${path}.links`, ['kind', 'href']);
            const kind = (0, content_package_helpers_1.text)(link.kind, `${path}.links.kind`, 20, 1);
            if (!['source', 'demo', 'docs', 'download'].includes(kind) || kinds.has(kind))
                (0, content_package_helpers_1.fail)(`${path}.links.kind`);
            kinds.add(kind);
            const href = (0, content_package_helpers_1.text)(link.href, `${path}.links.href`, 2048, 1).trim();
            if (!/^https?:\/\//i.test(href))
                (0, content_package_helpers_1.fail)(`${path}.links.href`);
            try {
                return { kind: kind, href: (0, project_values_1.projectUrl)(href) };
            }
            catch {
                return (0, content_package_helpers_1.fail)(`${path}.links.href`);
            }
        });
        return {
            sourceId: (0, content_package_helpers_1.number)(row.sourceId, `${path}.sourceId`),
            createdAt: (0, content_package_helpers_1.date)(row.createdAt, `${path}.createdAt`),
            publishedAt: row.publishedAt === null ? null : (0, content_package_helpers_1.date)(row.publishedAt, `${path}.publishedAt`),
            deleted: (0, content_package_helpers_1.boolean)(row.deleted, `${path}.deleted`),
            values: {
                title: (0, content_package_helpers_1.text)(values.title, `${path}.title`, 160, 1).trim(),
                relatedContent: relations(values.relatedContent, `${path}.relatedContent`, 'project', (0, content_package_helpers_1.number)(row.sourceId, `${path}.sourceId`)),
                description: (0, content_package_helpers_1.text)(values.description, `${path}.description`, 5000).trim(),
                coverMediaId: coverMediaId?.toLowerCase() ?? null,
                tags,
                links,
                progress: values.progress,
                status: values.status,
                sortOrder: Number(values.sortOrder),
            },
        };
    });
    if (new Set(projects.map((project) => project.sourceId)).size !== projects.length)
        (0, content_package_helpers_1.fail)('package.fieldProjectIdDuplicate');
    return projects;
}
//# sourceMappingURL=content-package-showcase.js.map
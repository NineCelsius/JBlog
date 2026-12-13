"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.localizedPlan = localizedPlan;
exports.formatImportJobDto = formatImportJobDto;
const content_package_1 = require("./content-package");
const i18n_1 = require("../../common/i18n");
const PLAN_ROWS = [
    'posts',
    'flashes',
    'moments',
    'guestbook',
    'gallery',
    'projects',
    'links',
    'prompts',
    'subscriptions',
];
function localizedPlan(plan, locale) {
    if (locale === i18n_1.DEFAULT_API_LOCALE)
        return plan;
    const view = { ...plan, errors: plan.errors.map((text) => (0, i18n_1.translateStored)(locale, text)) };
    for (const name of PLAN_ROWS) {
        const rows = plan[name];
        if (rows)
            view[name] = rows.map((row) => ({
                ...row,
                reason: (0, i18n_1.translateStored)(locale, row.reason),
            }));
    }
    return view;
}
function formatImportJobDto(job, locale = i18n_1.DEFAULT_API_LOCALE) {
    const { basis: ignoredBasis, ...stored } = job.plan;
    void ignoredBasis;
    const plan = localizedPlan(stored, locale);
    return {
        ticket: job.id,
        confirmation: (0, content_package_1.packageHash)(job.plan),
        settingsPreview: job.includeSettings ? job.payload?.site : undefined,
        gallerySettingsPreview: job.includeSettings ? job.payload?.gallerySettings : undefined,
        linkSettingsPreview: job.includeSettings ? job.payload?.linkSettings : undefined,
        strategy: job.strategy,
        includeSettings: job.includeSettings,
        plan,
        createdAt: job.createdAt.toISOString(),
        expiresAt: job.expiresAt.toISOString(),
        started: !!job.startedAt,
        completed: !!job.completedAt,
        expired: !job.completedAt && job.expiresAt <= new Date(),
        result: job.result,
        error: job.lastError ? (0, i18n_1.translateStored)(locale, job.lastError) : job.lastError,
    };
}
//# sourceMappingURL=content-import-dto.js.map
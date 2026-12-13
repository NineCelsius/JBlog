"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportGalleryItems = exportGalleryItems;
exports.exportProjectItems = exportProjectItems;
exports.exportLinkItems = exportLinkItems;
exports.exportPromptItems = exportPromptItems;
exports.exportSubscriptionItems = exportSubscriptionItems;
function exportGalleryItems(gallery, gallerySettings) {
    return {
        gallery: gallery.map((photo) => ({
            sourceId: photo.id,
            createdAt: photo.createdAt.toISOString(),
            publishedAt: photo.publishedAt?.toISOString() ?? null,
            deleted: !!photo.deletedAt,
            values: {
                mediaId: photo.media?.id ?? null,
                relatedContent: photo.relatedContent ?? [],
                externalUrl: photo.externalUrl ?? null,
                title: photo.title,
                description: photo.description,
                category: photo.category,
                takenOn: photo.takenOn ?? null,
                location: photo.location,
                device: photo.device,
                status: photo.status,
                sortOrder: photo.sortOrder,
            },
        })),
        gallerySettings: { gear: gallerySettings.gear },
    };
}
function exportProjectItems(projects) {
    return projects.map((project) => ({
        sourceId: project.id,
        createdAt: project.createdAt.toISOString(),
        publishedAt: project.publishedAt?.toISOString() ?? null,
        deleted: !!project.deletedAt,
        values: {
            title: project.title,
            relatedContent: project.relatedContent ?? [],
            description: project.description,
            coverMediaId: project.coverMedia?.id ?? null,
            tags: project.tags,
            links: project.links,
            progress: project.progress,
            status: project.status,
            sortOrder: project.sortOrder,
        },
    }));
}
function exportLinkItems(links, linkSettings) {
    return {
        links: links.map((link) => ({
            sourceId: link.id,
            createdAt: link.createdAt.toISOString(),
            publishedAt: link.publishedAt?.toISOString() ?? null,
            deleted: !!link.deletedAt,
            values: {
                name: link.name,
                description: link.description,
                url: link.url,
                logoMediaId: link.logoMedia?.id ?? null,
                logoUrl: link.logoUrl ?? null,
                status: link.status,
                isFeatured: link.isFeatured,
                sortOrder: link.sortOrder,
            },
        })),
        linkSettings: { rules: linkSettings.rules },
    };
}
function exportPromptItems(prompts) {
    return prompts.map((prompt) => ({
        sourceId: prompt.id,
        createdAt: prompt.createdAt.toISOString(),
        publishedAt: prompt.publishedAt?.toISOString() ?? null,
        values: {
            title: prompt.title,
            description: prompt.description,
            prompt: prompt.prompt,
            negativePrompt: prompt.negativePrompt,
            model: prompt.model,
            tags: prompt.tags,
            mediaId: prompt.media?.id ?? null,
            externalImageUrl: prompt.externalImageUrl ?? null,
            imageAlt: prompt.imageAlt,
            sourceUrl: prompt.sourceUrl,
            status: prompt.status,
        },
    }));
}
function exportSubscriptionItems(subscriptions) {
    return subscriptions.map((subscription) => ({
        sourceId: subscription.id,
        createdAt: subscription.createdAt.toISOString(),
        publishedAt: subscription.publishedAt?.toISOString() ?? null,
        deleted: !!subscription.deletedAt,
        values: {
            name: subscription.name,
            description: subscription.description,
            url: subscription.url ?? null,
            platform: subscription.platform ?? null,
            category: subscription.category,
            currency: subscription.currency,
            amount: subscription.amount,
            billingCycle: subscription.billingCycle,
            startDate: subscription.startDate ?? null,
            nextBillingDate: subscription.nextBillingDate ?? null,
            trialEndDate: subscription.trialEndDate ?? null,
            endDate: subscription.endDate ?? null,
            pausedPeriods: subscription.pausedPeriods ?? [],
            planName: subscription.planName ?? null,
            paymentMethod: subscription.paymentMethod ?? null,
            subscriptionStatus: subscription.subscriptionStatus,
            notes: subscription.notes,
            iconMediaId: subscription.iconMedia?.id ?? null,
            faviconDomain: subscription.faviconDomain ?? null,
            priceHistory: subscription.priceHistory,
            status: subscription.status,
            sortOrder: subscription.sortOrder,
        },
    }));
}
//# sourceMappingURL=content-export-items.js.map
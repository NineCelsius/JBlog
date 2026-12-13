"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QUOTE_FIELD_PATTERN = exports.QUOTE_API_TEXT_LIMIT = exports.QUOTE_SOURCES = void 0;
exports.defaultQuoteSettings = defaultQuoteSettings;
exports.normalizeQuotes = normalizeQuotes;
exports.normalizeQuoteApi = normalizeQuoteApi;
exports.withQuoteDefaults = withQuoteDefaults;
const i18n_1 = require("../../common/i18n");
const site_navigation_1 = require("./site-navigation");
exports.QUOTE_SOURCES = ['local', 'api', 'mixed'];
exports.QUOTE_API_TEXT_LIMIT = 200;
exports.QUOTE_FIELD_PATTERN = /^[A-Za-z0-9_$[\]\-.]*$/;
function defaultQuoteSettings(locale = (0, i18n_1.siteDefaultLocale)()) {
    const quotes = locale === 'en'
        ? [
            'A journey of a thousand miles begins with a single step.',
            'Stay curious, keep exploring.',
            'The best time to plant a tree was twenty years ago. The second best time is now.',
            'Well begun is half done.',
            'Little by little, one travels far.',
        ]
        : [
            '路漫漫其修远兮，吾将上下而求索。',
            '保持热爱，奔赴山海。',
            '种一棵树最好的时间是十年前，其次是现在。',
            '心之所向，素履以往。',
            '不积跬步，无以至千里。',
        ];
    return { quotes, quoteSource: 'local', quoteApiUrl: '', quoteApiField: '' };
}
const fail = (message) => {
    throw new site_navigation_1.SiteExtrasError(message);
};
const trimmedText = (value) => (typeof value === 'string' ? value.trim() : '');
function normalizeQuotes(value) {
    if (!Array.isArray(value))
        return fail((0, i18n_1.msg)('site.quotesFormatInvalid'));
    const quotes = value.map(trimmedText);
    if (quotes.length > site_navigation_1.SITE_LIMITS.quotes)
        fail((0, i18n_1.msg)('site.quotesTooMany', { max: site_navigation_1.SITE_LIMITS.quotes }));
    if (quotes.some((quote) => !quote || quote.length > site_navigation_1.SITE_LIMITS.quote))
        fail((0, i18n_1.msg)('site.quoteLength', { max: site_navigation_1.SITE_LIMITS.quote }));
    if (new Set(quotes).size !== quotes.length)
        fail((0, i18n_1.msg)('site.quotesDuplicate'));
    return quotes;
}
function normalizeQuoteApi(input, result) {
    const source = input.quoteSource;
    if (source !== undefined) {
        if (!exports.QUOTE_SOURCES.includes(String(source)))
            fail((0, i18n_1.msg)('site.quoteSourceInvalid'));
        result.quoteSource = source;
    }
    if (input.quoteApiUrl !== undefined) {
        const url = trimmedText(input.quoteApiUrl);
        if (url.length > site_navigation_1.SITE_LIMITS.quoteApiUrl || (url && !(0, site_navigation_1.isHttpUrl)(url)))
            fail((0, i18n_1.msg)('site.quoteApiUrlInvalid'));
        result.quoteApiUrl = url;
    }
    if (input.quoteApiField !== undefined) {
        const field = trimmedText(input.quoteApiField);
        if (field.length > site_navigation_1.SITE_LIMITS.quoteApiField || !exports.QUOTE_FIELD_PATTERN.test(field))
            fail((0, i18n_1.msg)('site.quoteApiFieldInvalid'));
        result.quoteApiField = field;
    }
}
function withQuoteDefaults(values) {
    const defaults = defaultQuoteSettings();
    return {
        quotes: values.quotes ?? defaults.quotes,
        quoteSource: exports.QUOTE_SOURCES.includes(String(values.quoteSource))
            ? values.quoteSource
            : defaults.quoteSource,
        quoteApiUrl: values.quoteApiUrl ?? '',
        quoteApiField: values.quoteApiField ?? '',
    };
}
//# sourceMappingURL=site-quote-settings.js.map
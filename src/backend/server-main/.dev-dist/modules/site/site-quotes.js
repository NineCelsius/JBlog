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
exports.PreviewQuoteApiDto = exports.QUOTE_API_SAMPLE_LIMIT = void 0;
exports.sanitizeQuoteText = sanitizeQuoteText;
exports.quoteFieldTokens = quoteFieldTokens;
exports.readQuoteField = readQuoteField;
exports.parseQuoteResponse = parseQuoteResponse;
exports.normalizeQuoteTexts = normalizeQuoteTexts;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const site_navigation_1 = require("./site-navigation");
exports.QUOTE_API_SAMPLE_LIMIT = 5;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
function sanitizeQuoteText(input, max = site_navigation_1.SITE_LIMITS.quote) {
    if (typeof input !== 'string')
        return null;
    const text = Array.from(input)
        .map((char) => {
        const code = char.codePointAt(0) ?? 0;
        return code < 0x20 || code === 0x7f ? ' ' : char;
    })
        .join('')
        .replace(/\s+/g, ' ')
        .trim();
    if (!text || text.length > max)
        return null;
    return text;
}
function quoteFieldTokens(field) {
    const tokens = [];
    const pattern = /([^.[\]]+)|\[(\d+)\]/g;
    let match;
    while ((match = pattern.exec(field)))
        tokens.push(match[1] !== undefined ? match[1] : Number(match[2]));
    return tokens;
}
function resolvePath(json, tokens) {
    let node = json;
    for (const token of tokens) {
        if (node === null || typeof node !== 'object')
            return undefined;
        node = node[token];
    }
    return node;
}
function collectTexts(node, out) {
    if (typeof node === 'string')
        out.push(node);
    else if (Array.isArray(node))
        for (const item of node)
            if (typeof item === 'string')
                out.push(item);
}
function readQuoteField(json, field) {
    const texts = [];
    if (field)
        collectTexts(resolvePath(json, quoteFieldTokens(field)), texts);
    else
        collectTexts(json, texts);
    return texts;
}
function parseQuoteResponse(body, field) {
    try {
        return readQuoteField(JSON.parse(body), field);
    }
    catch {
        return [];
    }
}
function normalizeQuoteTexts(texts, max = site_navigation_1.QUOTE_API_TEXT_LIMIT) {
    const quotes = [];
    const seen = new Set();
    for (const raw of texts) {
        const text = sanitizeQuoteText(raw, max);
        if (!text || seen.has(text))
            continue;
        seen.add(text);
        quotes.push(text);
    }
    return quotes;
}
class PreviewQuoteApiDto {
    url;
    field;
}
exports.PreviewQuoteApiDto = PreviewQuoteApiDto;
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.quoteApiUrl),
    __metadata("design:type", String)
], PreviewQuoteApiDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.quoteApiField),
    __metadata("design:type", String)
], PreviewQuoteApiDto.prototype, "field", void 0);
//# sourceMappingURL=site-quotes.js.map
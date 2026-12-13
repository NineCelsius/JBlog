"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePostMarkdown = parsePostMarkdown;
const markdown_it_1 = __importDefault(require("markdown-it"));
const parser = new markdown_it_1.default({ html: false, linkify: true });
function parsePostMarkdown(raw) {
    const tokens = parser.parse(raw, {});
    const sections = [];
    let headingIndex = 0;
    for (let index = 0; index < tokens.length; index += 1) {
        const token = tokens[index];
        if (token.type === 'heading_open') {
            sections.push({
                type: 'heading',
                level: Number(token.tag.slice(1)),
                text: tokens[index + 1]?.content ?? '',
                id: `heading-${++headingIndex}`,
            });
        }
        else if (token.type === 'fence' || token.type === 'code_block') {
            sections.push({ type: 'code', text: token.content, language: token.info.trim().split(/\s+/)[0] || 'text' });
        }
        else if (token.type === 'paragraph_open' && tokens[index + 1]?.type === 'inline') {
            sections.push({ type: 'paragraph', text: tokens[index + 1].content });
        }
    }
    return sections;
}
//# sourceMappingURL=post-markdown.js.map
import { m as markdownLinks } from './markdownLinks-CCfCTadL.mjs';
import { m as markdownTaskLabels } from './markdownTaskLabels-DNz5b6Nx.mjs';
import MarkdownIt from 'markdown-it';
import taskLists from 'markdown-it-task-lists';
import DOMPurify from 'isomorphic-dompurify';

var md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true,
  typographer: true
}).use(taskLists, {
  enabled: false,
  label: false
}).use(markdownTaskLabels).use(markdownLinks);
md.linkify.set({ fuzzyLink: true });
function renderFlashMarkdown(raw, options = {}) {
  if (!raw) return "";
  const html = md.render(raw, { markdownLinks: options });
  return DOMPurify.sanitize(html, { ADD_ATTR: [
    "target",
    "rel",
    "type",
    "checked",
    "disabled",
    "aria-label"
  ] });
}

export { renderFlashMarkdown as r };
//# sourceMappingURL=flashMarkdown-BX5DFl7u.mjs.map

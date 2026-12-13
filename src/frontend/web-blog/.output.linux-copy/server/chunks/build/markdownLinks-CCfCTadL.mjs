var MARKDOWN_FALLBACK_LABELS = {
  "article.markdown.code": "\u4EE3\u7801",
  "article.markdown.plainText": "\u6587\u672C",
  "article.markdown.viewImage": "\u67E5\u770B\u5927\u56FE",
  "article.markdown.viewImageWithAlt": "\u67E5\u770B\u5927\u56FE\uFF1A{alt}",
  "article.markdown.newWindow": "\uFF08\u5728\u65B0\u7A97\u53E3\u6253\u5F00\uFF09"
};
function markdownLabel(t, key, params) {
  const text = t?.(key, params);
  if (text && text !== key) return text;
  return (MARKDOWN_FALLBACK_LABELS[key] ?? key).replace(/\{(\w+)\}/g, (match, name) => params && name in params ? String(params[name]) : match);
}
function newWindowHint(escape, t) {
  return `<span class="markdown-link__icon iconify i-lucide:external-link" aria-hidden="true"></span><span class="sr-only">${escape(markdownLabel(t, "article.markdown.newWindow"))}</span>`;
}
function isExternalLink(href, siteUrl) {
  let site;
  try {
    const candidate = new URL(siteUrl ?? "");
    if (/^https?:$/.test(candidate.protocol)) site = candidate;
  } catch {
  }
  try {
    const base = site ?? new URL("https://markdown.invalid");
    const link = new URL(href, base);
    return /^https?:$/.test(link.protocol) && (link.origin !== base.origin || !site && /^(?:https?:|\/\/)/i.test(href));
  } catch {
    return false;
  }
}
function attrText(token, name) {
  const value = token.attrGet(name);
  return value === null ? "" : String(value);
}
function markdownLinks(md) {
  md.core.ruler.push("markdown-links", (state) => {
    const { siteUrl, ugc = false, t } = state.env.markdownLinks ?? {};
    let hintHtml;
    for (const block of state.tokens) {
      if (block.type !== "inline" || !block.children) continue;
      const children = [];
      const newWindows = [];
      for (const token of block.children) {
        if (token.type === "link_open") {
          const external = isExternalLink(attrText(token, "href"), siteUrl);
          if (external) token.attrSet("target", "_blank");
          const newWindow = attrText(token, "target") === "_blank";
          if (external || newWindow) {
            const rel = new Set(attrText(token, "rel").toLowerCase().split(/\s+/).filter(Boolean));
            rel.delete("opener");
            for (const value of [
              "noopener",
              "noreferrer",
              ...ugc ? ["nofollow", "ugc"] : []
            ]) rel.add(value);
            token.attrSet("rel", [...rel].join(" "));
          }
          newWindows.push(newWindow);
        } else if (token.type === "link_close" && newWindows.pop()) {
          const hint = new state.Token("html_inline", "", 0);
          hint.content = hintHtml ??= newWindowHint(md.utils.escapeHtml, t);
          children.push(hint);
        }
        children.push(token);
      }
      block.children = children;
    }
  });
}

export { markdownLabel as a, markdownLinks as m };
//# sourceMappingURL=markdownLinks-CCfCTadL.mjs.map

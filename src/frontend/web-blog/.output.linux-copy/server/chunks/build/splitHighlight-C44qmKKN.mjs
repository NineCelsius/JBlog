function splitHighlight(text, keyword) {
  const needle = keyword?.trim();
  if (!needle) return [{
    text,
    match: false
  }];
  const pattern = new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "giu");
  const parts = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index;
    if (index > cursor) parts.push({
      text: text.slice(cursor, index),
      match: false
    });
    parts.push({
      text: match[0],
      match: true
    });
    cursor = index + match[0].length;
  }
  if (cursor < text.length) parts.push({
    text: text.slice(cursor),
    match: false
  });
  return parts.length ? parts : [{
    text,
    match: false
  }];
}

export { splitHighlight as s };
//# sourceMappingURL=splitHighlight-C44qmKKN.mjs.map

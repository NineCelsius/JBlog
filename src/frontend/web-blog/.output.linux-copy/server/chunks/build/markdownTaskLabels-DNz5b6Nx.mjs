var checkboxPattern = /^<input class="task-list-item-checkbox"/;
var TASK_ITEM_LABEL_KEY = "flash-moment.markdown.taskItem";
var TASK_ITEM_FALLBACK_LABEL = "\u5F85\u529E\u4E8B\u9879";
function taskItemLabel(t) {
  const text = t?.(TASK_ITEM_LABEL_KEY);
  return text && text !== "flash-moment.markdown.taskItem" ? text : TASK_ITEM_FALLBACK_LABEL;
}
function plainText(tokens) {
  return tokens.map((token) => token.type === "text" || token.type === "code_inline" ? token.content : "").join("").replace(/\s+/g, " ").trim();
}
function markdownTaskLabels(md) {
  md.core.ruler.push("task-list-labels", (state) => {
    const t = state.env?.markdownLinks?.t;
    for (const token of state.tokens) {
      const children = token.type === "inline" ? token.children : null;
      const checkbox = children?.find((child) => child.type === "html_inline" && checkboxPattern.test(child.content));
      if (!children || !checkbox) continue;
      const label = plainText(children.slice(children.indexOf(checkbox) + 1)) || taskItemLabel(t);
      checkbox.content = checkbox.content.replace(checkboxPattern, `$& aria-label="${md.utils.escapeHtml(label)}"`);
    }
  });
}

export { markdownTaskLabels as m };
//# sourceMappingURL=markdownTaskLabels-DNz5b6Nx.mjs.map

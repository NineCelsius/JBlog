var projectProgressLabels = {
  active: "\u7EF4\u62A4\u4E2D",
  dev: "\u5F00\u53D1\u4E2D",
  archived: "\u5DF2\u5F52\u6863"
};
var projectStatusLabels = {
  draft: "\u8349\u7A3F",
  published: "\u5DF2\u516C\u5F00",
  withdrawn: "\u5DF2\u64A4\u56DE"
};
var projectTagColors = [
  "emerald",
  "blue",
  "amber",
  "sky",
  "rose",
  "slate"
];
var projectLinkLabels = {
  source: "\u6E90\u4EE3\u7801",
  demo: "\u5728\u7EBF\u9884\u89C8",
  docs: "\u6587\u6863",
  download: "\u4E0B\u8F7D"
};
var projectProgresses = Object.keys(projectProgressLabels);
var projectProgressLabelKeys = {
  active: "misc.project.progress.active",
  dev: "misc.project.progress.dev",
  archived: "misc.project.progress.archived"
};
var projectLinkLabelKeys = {
  source: "misc.project.link.source",
  demo: "misc.project.link.demo",
  docs: "misc.project.link.docs",
  download: "misc.project.link.download"
};
function projectProgressLabel(progress, t) {
  return t(projectProgressLabelKeys[progress]);
}
function projectLinkLabel(kind, t) {
  return t(projectLinkLabelKeys[kind]);
}

export { projectStatusLabels as a, projectTagColors as b, projectLinkLabels as c, projectProgressLabel as d, projectProgresses as e, projectLinkLabelKeys as f, projectLinkLabel as g, projectProgressLabels as p };
//# sourceMappingURL=types-DXMmUvU4.mjs.map

function projectQuery(query) {
  const page = Number(query.page);
  return {
    q: typeof query.q === "string" ? query.q.slice(0, 200).trim() || void 0 : void 0,
    progress: [
      "active",
      "dev",
      "archived"
    ].includes(String(query.progress)) ? String(query.progress) : void 0,
    tag: typeof query.tag === "string" ? query.tag.slice(0, 40).trim() || void 0 : void 0,
    page: Number.isInteger(page) && page >= 1 && page <= 1e4 ? page : 1,
    pageSize: 12
  };
}

export { projectQuery as p };
//# sourceMappingURL=query-BqGl3txJ.mjs.map

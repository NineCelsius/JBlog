function linkQuery(query) {
  const page = Number(query.page);
  return {
    q: typeof query.q === "string" ? query.q.slice(0, 200).trim() || void 0 : void 0,
    featured: query.featured === "true" || query.featured === "false" ? query.featured : void 0,
    page: Number.isInteger(page) && page >= 1 && page <= 1e4 ? page : 1,
    pageSize: 12
  };
}

export { linkQuery as l };
//# sourceMappingURL=query-RT5iZveu.mjs.map

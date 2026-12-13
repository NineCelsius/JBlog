function albumQuery(query) {
  const page = Number(query.page);
  return {
    q: typeof query.q === "string" ? query.q.slice(0, 200).trim() || void 0 : void 0,
    page: Number.isInteger(page) && page >= 1 && page <= 1e4 ? page : 1,
    pageSize: 12
  };
}
function albumId(value) {
  if (typeof value === "number") return Number.isSafeInteger(value) && value > 0 ? value : null;
  return typeof value === "string" && /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value)) ? Number(value) : null;
}

export { albumQuery as a, albumId as b };
//# sourceMappingURL=query-CzrsXdUu.mjs.map

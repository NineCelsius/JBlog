function galleryQuery(query) {
  const page = Number(query.page);
  return {
    q: typeof query.q === "string" ? query.q.slice(0, 200).trim() || void 0 : void 0,
    category: typeof query.category === "string" ? query.category.slice(0, 40) : void 0,
    page: Number.isInteger(page) && page >= 1 && page <= 1e4 ? page : 1,
    pageSize: 12
  };
}
function galleryPhotoId(value) {
  return typeof value === "string" && /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value)) ? Number(value) : null;
}

export { galleryPhotoId as a, galleryQuery as g };
//# sourceMappingURL=query-CVS5Ciln.mjs.map

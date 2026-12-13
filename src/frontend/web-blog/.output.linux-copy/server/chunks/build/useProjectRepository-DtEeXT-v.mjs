import { h as useRuntimeConfig, i as useAdminApi, e as currentTranslate, $ as $fetch } from '../virtual/entry.mjs';

function useProjectRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, ""), admin = useAdminApi(), t = currentTranslate();
  function failure(value) {
    const cause = value, statusCode = cause?.statusCode ?? cause?.status;
    const message = !statusCode || statusCode >= 500 ? t("misc.project.repository.unavailable") : typeof cause.data?.message === "string" ? cause.data.message : statusCode === 404 ? t("misc.project.repository.notFound") : t("misc.shared.requestRejected");
    return Object.assign(new Error(message, { cause: value }), { statusCode });
  }
  async function read(path, query, signal) {
    try {
      const result = await $fetch(base + path, {
        query: query ? { ...query } : void 0,
        signal,
        timeout: 1e4,
        retry: 0
      });
      if (result.code !== 0) throw new Error(t("misc.project.repository.incomplete"));
      return result.data;
    } catch (cause) {
      throw failure(cause);
    }
  }
  async function manage(path, options) {
    try {
      return await admin(path, options);
    } catch (cause) {
      throw failure(cause);
    }
  }
  return {
    list: (query, signal) => read("/projects", query, signal),
    detail: (id, signal) => read(`/projects/${id}`, void 0, signal),
    metadata: (signal) => read("/projects/metadata", void 0, signal),
    adminList: (query) => manage("/admin/projects", { query: { ...query } }),
    adminDetail: (id) => manage(`/admin/projects/${id}`),
    submission: (requestId) => manage(`/admin/projects/submissions/${requestId}`),
    save: (body, requestId, id, revision) => id ? manage(`/admin/projects/${id}`, {
      method: "PATCH",
      body: {
        ...body,
        revision
      }
    }) : manage("/admin/projects", {
      method: "POST",
      body: {
        ...body,
        requestId
      }
    }),
    update: (id, body, revision) => manage(`/admin/projects/${id}`, {
      method: "PATCH",
      body: {
        ...body,
        revision
      }
    }),
    remove: (id, revision) => manage(`/admin/projects/${id}`, {
      method: "DELETE",
      query: { revision }
    })
  };
}

export { useProjectRepository as u };
//# sourceMappingURL=useProjectRepository-DtEeXT-v.mjs.map

import { h as useRuntimeConfig, i as useAdminApi, e as currentTranslate, $ as $fetch } from '../virtual/entry.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';

function linkRequestFailure(value, t) {
  const cause = value, statusCode = cause?.statusCode ?? cause?.status;
  const message = !statusCode || statusCode >= 500 ? t("interaction.links.serviceUnavailable") : apiErrorMessage(value, statusCode === 404 ? "interaction.links.notFound" : "interaction.links.invalid", { t });
  return Object.assign(new Error(message, { cause: value }), { statusCode });
}
function failureStatus(cause) {
  return cause?.statusCode;
}
function failureText(cause, fallback) {
  return cause instanceof Error ? cause.message : fallback;
}
function useLinkRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, ""), admin = useAdminApi(), t = currentTranslate();
  async function read(path, query, signal) {
    try {
      const result = await $fetch(base + path, {
        query: query ? { ...query } : void 0,
        signal,
        timeout: 1e4,
        retry: 0
      });
      if (result.code !== 0) throw new Error(t("interaction.links.requestIncomplete"));
      return result.data;
    } catch (cause) {
      throw linkRequestFailure(cause, t);
    }
  }
  async function manage(path, options) {
    try {
      return await admin(path, options);
    } catch (cause) {
      throw linkRequestFailure(cause, t);
    }
  }
  return {
    list: (query, signal) => read("/links", query, signal),
    detail: (id, signal) => read(`/links/${id}`, void 0, signal),
    metadata: (signal) => read("/links/metadata", void 0, signal),
    adminList: (query) => manage("/admin/links", { query: { ...query } }),
    adminDetail: (id) => manage(`/admin/links/${id}`),
    submission: (requestId) => manage(`/admin/links/submissions/${requestId}`),
    save: (body, requestId, id, revision) => id ? manage(`/admin/links/${id}`, {
      method: "PATCH",
      body: {
        ...body,
        revision
      }
    }) : manage("/admin/links", {
      method: "POST",
      body: {
        ...body,
        requestId
      }
    }),
    update: (id, body, revision) => manage(`/admin/links/${id}`, {
      method: "PATCH",
      body: {
        ...body,
        revision
      }
    }),
    remove: (id, revision) => manage(`/admin/links/${id}`, {
      method: "DELETE",
      query: { revision }
    }),
    settings: () => manage("/admin/links/settings"),
    saveSettings: (body) => manage("/admin/links/settings", {
      method: "PATCH",
      body
    })
  };
}

export { failureStatus as a, failureText as f, linkRequestFailure as l, useLinkRepository as u };
//# sourceMappingURL=useLinkRepository-CDa85Vfc.mjs.map

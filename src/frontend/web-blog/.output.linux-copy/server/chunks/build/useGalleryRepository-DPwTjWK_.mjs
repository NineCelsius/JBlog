import { h as useRuntimeConfig, i as useAdminApi, e as currentTranslate, $ as $fetch } from '../virtual/entry.mjs';
import { c as copyContentRelations, v as validContentRelations } from './editor-SnOybEGj.mjs';

function galleryForm(photo) {
  return {
    relatedContent: copyContentRelations(photo?.relatedContent),
    source: photo?.source ?? (photo?.externalUrl ? "external" : "media"),
    mediaId: photo?.mediaId ?? "",
    externalUrl: photo?.externalUrl ?? "",
    title: photo?.title ?? "",
    description: photo?.description ?? "",
    category: photo?.category ?? "",
    takenOn: photo?.takenOn ?? null,
    location: photo?.location ?? "",
    device: photo?.device ?? "",
    status: photo?.status ?? "draft",
    sortOrder: photo?.sortOrder ?? 0
  };
}
function validGalleryForm(value) {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return (v.relatedContent === void 0 || validContentRelations(v.relatedContent)) && (v.source === void 0 || ["media", "external"].includes(v.source)) && (v.externalUrl === void 0 || typeof v.externalUrl === "string" && v.externalUrl.length <= 2048) && typeof v.mediaId === "string" && (!v.mediaId || /^[0-9a-f-]{36}$/i.test(v.mediaId)) && [
    [v.title, 160],
    [v.description, 5e3],
    [v.category, 40],
    [v.location, 160],
    [v.device, 160]
  ].every(([text, max]) => typeof text === "string" && text.length <= Number(max)) && (v.takenOn === null || typeof v.takenOn === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.takenOn) && Number.isFinite(Date.parse(v.takenOn))) && [
    "draft",
    "published",
    "withdrawn"
  ].includes(v.status) && Number.isInteger(v.sortOrder) && Math.abs(v.sortOrder) <= 1e6;
}
function parseGalleryRecovery(raw) {
  if (!raw || raw.length > 1e5) return null;
  try {
    const v = JSON.parse(raw);
    if (![1, 2].includes(v.version) || typeof v.context !== "string" || v.context.length > 200 || typeof v.requestId !== "string" || !/^[0-9a-f-]{36}$/i.test(v.requestId) || typeof v.savedAt !== "string" || v.id !== null && (!Number.isSafeInteger(v.id) || v.id < 1) || v.revision !== null && (!Number.isSafeInteger(v.revision) || v.revision < 0) || !validGalleryForm(v.form) || v.pendingCreate !== null && !validGalleryForm(v.pendingCreate)) return null;
    return {
      version: 2,
      context: v.context,
      id: v.id,
      revision: v.revision,
      requestId: v.requestId,
      form: galleryForm(v.form),
      pendingCreate: v.pendingCreate ? galleryForm(v.pendingCreate) : null,
      savedAt: v.savedAt
    };
  } catch {
    return null;
  }
}
function galleryPayload(form) {
  const { source, mediaId, externalUrl, ...values } = form;
  return {
    ...values,
    mediaId: source === "external" ? null : mediaId,
    externalUrl: source === "external" ? externalUrl : null
  };
}
function galleryUrlErrorKey(value) {
  if (!value) return "misc.gallery.url.required";
  if (!/^https?:\/\/[^/]/i.test(value) || /[\\\s]/u.test(value) || [...value].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127) || value.length > 2048) return "misc.gallery.url.invalidFormat";
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname || url.username || url.password) return "misc.gallery.url.incompleteOrCredentials";
    let decoded = value;
    for (let i = 0; i < 2; i++) decoded = decoded.replace(/%([0-9a-f]{2})/gi, (_all, hex) => String.fromCharCode(parseInt(hex, 16)));
    if (/\/api\/v1\/media\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.webp/i.test(decoded)) return "misc.gallery.url.managedMedia";
  } catch {
    return "misc.gallery.url.invalid";
  }
  return "";
}
var galleryUrlErrorFallback = {
  "misc.gallery.url.required": "\u8BF7\u8F93\u5165\u5B8C\u6574\u7684\u56FE\u7247\u5730\u5740",
  "misc.gallery.url.invalidFormat": "\u8BF7\u4F7F\u7528\u5B8C\u6574\u7684 HTTP(S) \u5730\u5740\uFF0C\u4E0D\u542B\u7A7A\u767D\u3001\u63A7\u5236\u5B57\u7B26\u6216\u53CD\u659C\u6760",
  "misc.gallery.url.incompleteOrCredentials": "\u5730\u5740\u4E0D\u5B8C\u6574\u6216\u542B\u6709\u51ED\u636E",
  "misc.gallery.url.managedMedia": "\u5A92\u4F53\u5E93\u56FE\u7247\u8BF7\u901A\u8FC7\u5A92\u4F53\u9009\u62E9\u5668\u5173\u8054",
  "misc.gallery.url.invalid": "\u8BF7\u8F93\u5165\u5B8C\u6574\u6709\u6548\u7684\u56FE\u7247\u5730\u5740"
};
function galleryUrlError(value, t) {
  const key = galleryUrlErrorKey(value);
  if (!key) return "";
  return t ? t(key) : galleryUrlErrorFallback[key];
}
function useGalleryRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, "");
  const admin = useAdminApi();
  const t = currentTranslate();
  function failure(value) {
    const cause = value;
    const statusCode = cause?.statusCode ?? cause?.status;
    const message = !statusCode || statusCode >= 500 ? t("misc.gallery.repository.unavailable") : typeof cause.data?.message === "string" ? cause.data.message : statusCode === 404 ? t("misc.gallery.repository.notFound") : t("misc.shared.requestRejected");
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
      if (result.code !== 0) throw new Error(t("misc.gallery.repository.incomplete"));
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
    list: (query, signal) => read("/gallery", query, signal),
    detail: (id, signal) => read(`/gallery/${id}`, void 0, signal),
    navigation: (id, query, signal) => read(`/gallery/${id}/navigation`, query, signal),
    metadata: (signal) => read("/gallery/metadata", void 0, signal),
    adminList: (query) => manage("/admin/gallery", { query: { ...query } }),
    adminDetail: (id) => manage(`/admin/gallery/${id}`),
    submission: (requestId) => manage(`/admin/gallery/submissions/${requestId}`),
    save: (body, requestId, id, revision) => id ? manage(`/admin/gallery/${id}`, {
      method: "PATCH",
      body: {
        ...galleryPayload(body),
        revision
      }
    }) : manage("/admin/gallery", {
      method: "POST",
      body: {
        ...galleryPayload(body),
        requestId
      }
    }),
    update: (id, body, revision) => manage(`/admin/gallery/${id}`, {
      method: "PATCH",
      body: {
        ...body,
        revision
      }
    }),
    remove: (id, revision) => manage(`/admin/gallery/${id}`, {
      method: "DELETE",
      query: { revision }
    }),
    settings: () => manage("/admin/gallery/settings"),
    saveSettings: (body) => manage("/admin/gallery/settings", {
      method: "PATCH",
      body
    })
  };
}

export { galleryForm as a, galleryUrlError as g, parseGalleryRecovery as p, useGalleryRepository as u };
//# sourceMappingURL=useGalleryRepository-DPwTjWK_.mjs.map

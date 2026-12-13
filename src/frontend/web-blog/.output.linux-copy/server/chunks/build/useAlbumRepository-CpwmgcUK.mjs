import { h as useRuntimeConfig, i as useAdminApi, e as currentTranslate, $ as $fetch } from '../virtual/entry.mjs';

function albumPayload(body) {
  return {
    title: body.title.trim(),
    description: body.description.trim(),
    coverMediaId: body.coverMediaId || null,
    status: body.status,
    sortOrder: body.sortOrder
  };
}
function albumPhotoPayload(body) {
  const media = "source" in body ? body.source === "media" : !!body.mediaId;
  return {
    mediaId: media ? body.mediaId || null : null,
    externalUrl: media ? null : (body.externalUrl ?? "").trim() || null,
    caption: body.caption.trim(),
    takenOn: body.takenOn || null,
    location: body.location.trim(),
    device: body.device.trim(),
    status: body.status,
    sortOrder: body.sortOrder
  };
}
function useAlbumRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, "");
  const admin = useAdminApi();
  const t = currentTranslate();
  function failure(value) {
    const cause = value;
    const statusCode = cause?.statusCode ?? cause?.status;
    const message = !statusCode || statusCode >= 500 ? t("misc.album.repository.unavailable") : typeof cause.data?.message === "string" ? cause.data.message : statusCode === 404 ? t("misc.album.repository.notFound") : t("misc.shared.requestRejected");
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
      if (result.code !== 0) throw new Error(t("misc.album.repository.incomplete"));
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
    list: (query, signal) => read("/albums", query, signal),
    detail: (id, signal) => read(`/albums/${id}`, void 0, signal),
    adminList: (query) => manage("/admin/albums", { query: { ...query } }),
    adminDetail: (id) => manage("/admin/albums/" + id),
    create: (body, requestId) => manage("/admin/albums", {
      method: "POST",
      body: {
        ...albumPayload(body),
        requestId
      }
    }),
    update: (id, body, revision) => manage(`/admin/albums/${id}`, {
      method: "PATCH",
      body: {
        ...albumPayload(body),
        revision
      }
    }),
    remove: (id, revision) => manage(`/admin/albums/${id}`, {
      method: "DELETE",
      query: { revision }
    }),
    createPhoto: (albumId, body, requestId) => manage(`/admin/albums/${albumId}/photos/new`, {
      method: "POST",
      body: {
        ...albumPhotoPayload(body),
        requestId
      }
    }),
    appendPhotos: (albumId, bodies, requestId) => manage(`/admin/albums/${albumId}/photos`, {
      method: "POST",
      body: {
        requestId,
        photos: bodies.map((body) => albumPhotoPayload(body))
      }
    }),
    updatePhoto: (albumId, photoId, body, revision) => manage(`/admin/albums/${albumId}/photos/${photoId}`, {
      method: "PATCH",
      body: {
        ...albumPhotoPayload(body),
        revision
      }
    }),
    removePhoto: (albumId, photoId, revision) => manage(`/admin/albums/${albumId}/photos/${photoId}`, {
      method: "DELETE",
      query: { revision }
    })
  };
}

export { albumPhotoPayload as a, useAlbumRepository as u };
//# sourceMappingURL=useAlbumRepository-CpwmgcUK.mjs.map

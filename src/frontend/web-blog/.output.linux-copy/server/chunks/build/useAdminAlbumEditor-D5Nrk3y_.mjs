import { b as useCurrentUser, c as useRouter, d as useNuxtApp, e as currentTranslate, f as useState, r as refreshNuxtData, g as randomUuid } from '../virtual/entry.mjs';
import { u as useAlbumRepository, a as albumPhotoPayload } from './useAlbumRepository-CpwmgcUK.mjs';
import { ref, computed, onScopeDispose } from 'vue';

function useAdminAlbumEditor(initialId) {
  const repo = useAlbumRepository();
  const auth = useCurrentUser();
  const router = useRouter();
  const app = useNuxtApp();
  const t = currentTranslate();
  const tenant = useState("page-content-context", () => "");
  const id = ref(initialId);
  const loaded = ref(null);
  const form = ref({
    title: "",
    description: "",
    coverMediaId: null,
    status: "draft",
    sortOrder: 0
  });
  const baseline = ref("");
  const pending = ref(false);
  const saving = ref(false);
  const photoBusy = ref(false);
  const error = ref("");
  const notice = ref("");
  let alive = true;
  const dirty = computed(() => JSON.stringify(form.value) !== baseline.value);
  const canSave = computed(() => !!form.value.title.trim() && !saving.value && !pending.value);
  function snapshot(album) {
    form.value = {
      title: album.title,
      description: album.description,
      coverMediaId: album.coverMediaId,
      status: album.status,
      sortOrder: album.sortOrder
    };
    baseline.value = JSON.stringify(form.value);
  }
  async function load() {
    if (!alive) return;
    pending.value = true;
    error.value = "";
    try {
      await auth.restore();
      if (!auth.currentUser.value) throw new Error(t("admin-media.albumEditor.loginRequired"));
      if (id.value === null) {
        snapshot({
          id: 0,
          title: "",
          description: "",
          cover: null,
          photoCount: 0,
          publishedAt: null,
          coverMediaId: null,
          status: "draft",
          revision: 0,
          sortOrder: 0,
          createdAt: "",
          updatedAt: ""
        });
        return;
      }
      const result = await repo.adminDetail(id.value);
      if (!alive) return;
      loaded.value = {
        album: result,
        photos: result.photos
      };
      snapshot(result);
    } catch (cause) {
      if (alive) error.value = cause instanceof Error ? cause.message : t("admin-media.albumEditor.loadFailed");
    } finally {
      if (alive) pending.value = false;
    }
  }
  async function save() {
    if (!canSave.value || !auth.currentUser.value) return;
    const user = auth.currentUser.value.id;
    const currentTenant = tenant.value;
    saving.value = true;
    error.value = "";
    notice.value = "";
    try {
      if (id.value === null) {
        const created = await repo.create(form.value, randomUuid());
        if (!alive || auth.currentUser.value?.id !== user || tenant.value !== currentTenant) return;
        id.value = created.id;
        await app.runWithContext(() => refreshNuxtData(["album-feed"]));
        notice.value = t("admin-media.albumEditor.created");
        await router.replace(`/admin/albums/${created.id}`);
        return;
      }
      const album = loaded.value?.album;
      if (!album) throw new Error(t("admin-media.albumEditor.loadFailed"));
      const saved = await repo.update(id.value, form.value, album.revision);
      if (!alive || auth.currentUser.value?.id !== user || tenant.value !== currentTenant) return;
      loaded.value = {
        album: saved,
        photos: loaded.value?.photos ?? []
      };
      snapshot(saved);
      notice.value = t("admin-media.albumEditor.saved");
      app.runWithContext(() => refreshNuxtData(["album-feed", `album-${saved.id}`]));
    } catch (cause) {
      if (!alive || auth.currentUser.value?.id !== user) return;
      error.value = cause instanceof Error ? cause.message : t("admin-media.albumEditor.saveFailed");
      if (cause.statusCode === 409) error.value += t("admin-media.albumEditor.conflictHint");
    } finally {
      if (alive) saving.value = false;
    }
  }
  async function mutatePhotos(task, success) {
    if (id.value === null || photoBusy.value || !auth.currentUser.value) return false;
    const user = auth.currentUser.value.id;
    const currentTenant = tenant.value;
    photoBusy.value = true;
    error.value = "";
    notice.value = "";
    try {
      await task();
      if (!alive || auth.currentUser.value?.id !== user || tenant.value !== currentTenant) return false;
      const result = await repo.adminDetail(id.value);
      if (!alive) return false;
      loaded.value = {
        album: result,
        photos: result.photos
      };
      snapshot(result);
      notice.value = success;
      app.runWithContext(() => refreshNuxtData(["album-feed", `album-${id.value}`]));
      return true;
    } catch (cause) {
      if (!alive || auth.currentUser.value?.id !== user) return false;
      error.value = cause instanceof Error ? cause.message : t("admin-media.albumEditor.saveFailed");
      if (cause.statusCode === 409) error.value += t("admin-media.albumEditor.conflictHint");
      return false;
    } finally {
      if (alive) photoBusy.value = false;
    }
  }
  function addPhoto(body) {
    const albumId = id.value;
    if (albumId === null) return Promise.resolve(false);
    return mutatePhotos(() => repo.createPhoto(albumId, body, randomUuid()), t("admin-media.albumEditor.photoAdded"));
  }
  function addPhotos(bodies) {
    const albumId = id.value;
    if (albumId === null || !bodies.length) return Promise.resolve(false);
    const base = (loaded.value?.photos ?? []).reduce((max, photo) => Math.max(max, photo.sortOrder), -1) + 1;
    const prepared = bodies.map((body, index) => ({
      ...body,
      sortOrder: base + index
    }));
    return mutatePhotos(() => repo.appendPhotos(albumId, prepared, randomUuid()), t("admin-media.albumEditor.photosAdded", { count: prepared.length }));
  }
  function updatePhoto(photo, body) {
    const albumId = id.value;
    if (albumId === null) return Promise.resolve(false);
    if (JSON.stringify(albumPhotoPayload(body)) === JSON.stringify(albumPhotoPayload(photo))) return Promise.resolve(false);
    return mutatePhotos(() => repo.updatePhoto(albumId, photo.id, body, photo.revision), t("admin-media.albumEditor.photoSaved"));
  }
  function removePhoto(photo) {
    const albumId = id.value;
    if (albumId === null || !(void 0).confirm(t("admin-media.albumEditor.photoDeleteConfirm"))) return Promise.resolve(false);
    return mutatePhotos(() => repo.removePhoto(albumId, photo.id, photo.revision), t("admin-media.albumEditor.photoDeleted"));
  }
  async function removeAlbum() {
    const album = loaded.value?.album;
    if (!album || saving.value || !(void 0).confirm(t("admin-media.albumEditor.deleteConfirm", { title: album.title }))) return;
    saving.value = true;
    error.value = "";
    try {
      await repo.remove(album.id, album.revision);
      if (!alive) return;
      app.runWithContext(() => refreshNuxtData(["album-feed"]));
      await router.replace("/admin/albums");
    } catch (cause) {
      if (alive) error.value = cause instanceof Error ? cause.message : t("admin-media.albumEditor.saveFailed");
    } finally {
      if (alive) saving.value = false;
    }
  }
  onScopeDispose(() => {
    alive = false;
  });
  return {
    id,
    form,
    album: computed(() => loaded.value?.album ?? null),
    photos: computed(() => loaded.value?.photos ?? []),
    pending,
    saving,
    photoBusy,
    dirty,
    canSave,
    error,
    notice,
    save,
    reload: load,
    addPhoto,
    addPhotos,
    updatePhoto,
    removePhoto,
    removeAlbum,
    isLoggedIn: auth.isLoggedIn
  };
}

export { useAdminAlbumEditor as u };
//# sourceMappingURL=useAdminAlbumEditor-D5Nrk3y_.mjs.map

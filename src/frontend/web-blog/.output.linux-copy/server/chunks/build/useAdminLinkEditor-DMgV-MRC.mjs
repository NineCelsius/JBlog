import { u as useAdminRecordEditor } from './useAdminRecordEditor-Dww_Pc9L.mjs';
import { u as useLinkRepository } from './useLinkRepository-CDa85Vfc.mjs';

var linkStatusLabelKeys = {
  draft: "admin-media.linkStatus.draft",
  published: "admin-media.linkStatus.published",
  withdrawn: "admin-media.linkStatus.withdrawn"
};

function linkForm(link) {
  return {
    name: link?.name ?? "",
    description: link?.description ?? "",
    url: link?.url ?? "",
    logoMediaId: link?.logoMediaId ?? null,
    logoUrl: link?.logoUrl ?? null,
    status: link?.status ?? "draft",
    isFeatured: link?.isFeatured ?? false,
    sortOrder: link?.sortOrder ?? 0
  };
}
function validLinkForm(value) {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return typeof v.name === "string" && v.name.length <= 80 && typeof v.description === "string" && v.description.length <= 300 && typeof v.url === "string" && v.url.length <= 2048 && (v.logoMediaId === null || typeof v.logoMediaId === "string" && /^[a-f0-9-]{36}$/i.test(v.logoMediaId)) && (v.logoUrl === null || typeof v.logoUrl === "string" && v.logoUrl.length <= 2048) && Object.hasOwn(linkStatusLabelKeys, v.status) && typeof v.isFeatured === "boolean" && Number.isInteger(v.sortOrder) && Math.abs(v.sortOrder) <= 1e6;
}
function parseLinkRecovery(raw) {
  if (!raw || raw.length > 1e5) return null;
  try {
    const value = JSON.parse(raw);
    if (value.version !== 1 || typeof value.context !== "string" || value.context.length > 200 || typeof value.requestId !== "string" || !/^[a-f0-9-]{36}$/i.test(value.requestId) || typeof value.savedAt !== "string" || value.id !== null && (!Number.isSafeInteger(value.id) || value.id < 1) || value.revision !== null && (!Number.isSafeInteger(value.revision) || value.revision < 0) || !validLinkForm(value.form) || value.pendingCreate !== null && !validLinkForm(value.pendingCreate)) return null;
    return {
      version: 1,
      context: value.context,
      id: value.id,
      revision: value.revision,
      requestId: value.requestId,
      savedAt: value.savedAt,
      form: linkForm(value.form),
      pendingCreate: value.pendingCreate ? linkForm(value.pendingCreate) : null
    };
  } catch {
    return null;
  }
}
function useAdminLinkEditor(initialId) {
  const repo = useLinkRepository();
  return useAdminRecordEditor({
    initialId,
    storagePrefix: "blog-link-editor",
    recoveryVersion: 1,
    parseRecovery: parseLinkRecovery,
    createDefaultForm: () => linkForm(),
    entityToForm: (entity) => linkForm(entity),
    cloneForm: (form) => linkForm(form),
    canSave: (form) => Boolean(form.name.trim() && form.url.trim()),
    repo: {
      adminDetail: (id) => repo.adminDetail(id),
      submission: (requestId) => repo.submission(requestId),
      save: (body, requestId, id, revision) => repo.save(body, requestId, id, revision)
    },
    refreshKeys: ["links-feed", "links-metadata"],
    redirectPath: (link) => `/admin/links/${link.id}`,
    messages: {
      loginRequired: "admin-media.linkEditor.loginRequired",
      contextChangedOnLoad: "admin-media.linkEditor.contextChangedOnLoad",
      migrationIssue: "admin-media.linkEditor.migrationIssue",
      recoveryUnreadable: "admin-media.linkEditor.recoveryUnreadable",
      loadFailed: "admin-media.linkEditor.loadFailed",
      persistFailed: "admin-media.linkEditor.persistFailed",
      contextChanged: "admin-media.linkEditor.contextChanged",
      submissionDeleted: "admin-media.linkEditor.submissionDeleted",
      saved: "admin-media.linkEditor.saved",
      savedDirty: "admin-media.linkEditor.verifiedDirty",
      saveFailed: "admin-media.linkEditor.saveFailed",
      pendingHint: "admin-media.linkEditor.pendingHint",
      reloadConfirm: "admin-media.linkEditor.reloadConfirm",
      recoveryMismatch: "admin-media.linkEditor.recoveryMismatch",
      restored: "admin-media.linkEditor.restored",
      discardFailed: "admin-media.linkEditor.discardFailed",
      merged: "admin-media.linkEditor.merged",
      leaveConfirm: "admin-media.linkEditor.leaveConfirm",
      contextSwitched: "admin-media.linkEditor.contextSwitched",
      recoveryNotRemoved: "admin-media.linkEditor.recoveryNotRemoved"
    }
  });
}

export { useAdminLinkEditor as u };
//# sourceMappingURL=useAdminLinkEditor-DMgV-MRC.mjs.map

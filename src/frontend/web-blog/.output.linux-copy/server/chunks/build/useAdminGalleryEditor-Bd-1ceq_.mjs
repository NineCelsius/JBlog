import { u as useGalleryRepository, p as parseGalleryRecovery, g as galleryUrlError, a as galleryForm } from './useGalleryRepository-DPwTjWK_.mjs';
import { u as useAdminRecordEditor } from './useAdminRecordEditor-Dww_Pc9L.mjs';

function useAdminGalleryEditor(initialId) {
  const repo = useGalleryRepository();
  return useAdminRecordEditor({
    initialId,
    storagePrefix: "blog-gallery-editor",
    recoveryVersion: 2,
    parseRecovery: parseGalleryRecovery,
    createDefaultForm: () => galleryForm(),
    entityToForm: (entity) => galleryForm(entity),
    cloneForm: (form) => galleryForm(form),
    canSave: (form) => Boolean(form.title.trim()) && (form.source === "external" ? !galleryUrlError(form.externalUrl) : Boolean(form.mediaId)),
    processAccepted: (accepted, currentForm) => {
      if (currentForm.source === accepted.source) {
        if (accepted.source === "media") accepted.externalUrl = currentForm.externalUrl;
        else accepted.mediaId = currentForm.mediaId;
      }
      return accepted;
    },
    repo: {
      adminDetail: (id) => repo.adminDetail(id),
      submission: (requestId) => repo.submission(requestId),
      save: (body, requestId, id, revision) => repo.save(body, requestId, id, revision)
    },
    refreshKeys: ["gallery-feed", "gallery-metadata"],
    redirectPath: (photo) => `/admin/gallery/${photo.id}`,
    messages: {
      loginRequired: "admin-media.galleryEditor.loginRequired",
      contextChangedOnLoad: "admin-media.galleryEditor.contextChangedOnLoad",
      migrationIssue: "admin-media.galleryEditor.migrationIssue",
      recoveryUnreadable: "admin-media.galleryEditor.recoveryUnreadable",
      loadFailed: "admin-media.galleryEditor.loadFailed",
      persistFailed: "admin-media.galleryEditor.persistFailed",
      contextChanged: "admin-media.galleryEditor.contextChanged",
      submissionDeleted: "admin-media.galleryEditor.submissionDeleted",
      saved: "admin-media.galleryEditor.saved",
      savedDirty: "admin-media.galleryEditor.verifiedDirty",
      saveFailed: "admin-media.galleryEditor.saveFailed",
      pendingHint: "admin-media.galleryEditor.pendingHint",
      reloadConfirm: "admin-media.galleryEditor.reloadConfirm",
      recoveryMismatch: "admin-media.galleryEditor.recoveryMismatch",
      restored: "admin-media.galleryEditor.restored",
      discardFailed: "admin-media.galleryEditor.discardFailed",
      merged: "admin-media.galleryEditor.merged",
      leaveConfirm: "admin-media.galleryEditor.leaveConfirm",
      contextSwitched: "admin-media.galleryEditor.contextSwitched"
    }
  });
}

export { useAdminGalleryEditor as u };
//# sourceMappingURL=useAdminGalleryEditor-Bd-1ceq_.mjs.map

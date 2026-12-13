import { c as copyContentRelations, v as validContentRelations } from './editor-SnOybEGj.mjs';
import { u as useAdminRecordEditor } from './useAdminRecordEditor-Dww_Pc9L.mjs';
import { u as useProjectRepository } from './useProjectRepository-DtEeXT-v.mjs';
import { p as projectProgressLabels, a as projectStatusLabels, b as projectTagColors, c as projectLinkLabels } from './types-DXMmUvU4.mjs';

function projectForm(project) {
  return {
    relatedContent: copyContentRelations(project?.relatedContent),
    title: project?.title ?? "",
    description: project?.description ?? "",
    coverMediaId: project?.coverMediaId ?? null,
    progress: project?.progress ?? "dev",
    status: project?.status ?? "draft",
    sortOrder: project?.sortOrder ?? 0,
    tags: project?.tags?.map(({ label, color }) => ({
      label,
      color
    })) ?? [],
    links: project?.links?.map(({ kind, href }) => ({
      kind,
      href
    })) ?? []
  };
}
function validProjectForm(value) {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return (v.relatedContent === void 0 || validContentRelations(v.relatedContent)) && typeof v.title === "string" && v.title.length <= 160 && typeof v.description === "string" && v.description.length <= 5e3 && (v.coverMediaId === null || typeof v.coverMediaId === "string" && /^[0-9a-f-]{36}$/i.test(v.coverMediaId)) && Object.hasOwn(projectProgressLabels, v.progress) && Object.hasOwn(projectStatusLabels, v.status) && Number.isInteger(v.sortOrder) && Math.abs(v.sortOrder) <= 1e6 && Array.isArray(v.tags) && v.tags.length <= 20 && v.tags.every((tag) => tag && typeof tag.label === "string" && tag.label.length <= 40 && projectTagColors.includes(tag.color)) && Array.isArray(v.links) && v.links.length <= 4 && v.links.every((link) => link && Object.hasOwn(projectLinkLabels, link.kind) && typeof link.href === "string" && link.href.length <= 2048);
}
function parseProjectRecovery(raw) {
  if (!raw || raw.length > 1e5) return null;
  try {
    const v = JSON.parse(raw);
    if (v.version !== 1 || typeof v.context !== "string" || v.context.length > 200 || typeof v.requestId !== "string" || !/^[0-9a-f-]{36}$/i.test(v.requestId) || typeof v.savedAt !== "string" || v.id !== null && (!Number.isSafeInteger(v.id) || v.id < 1) || v.revision !== null && (!Number.isSafeInteger(v.revision) || v.revision < 0) || !validProjectForm(v.form) || v.pendingCreate !== null && !validProjectForm(v.pendingCreate)) return null;
    return {
      version: 1,
      context: v.context,
      id: v.id,
      revision: v.revision,
      requestId: v.requestId,
      form: projectForm(v.form),
      pendingCreate: v.pendingCreate ? projectForm(v.pendingCreate) : null,
      savedAt: v.savedAt
    };
  } catch {
    return null;
  }
}
function useAdminProjectEditor(initialId) {
  const repo = useProjectRepository();
  return useAdminRecordEditor({
    initialId,
    storagePrefix: "blog-project-editor",
    recoveryVersion: 1,
    parseRecovery: parseProjectRecovery,
    createDefaultForm: () => projectForm(),
    entityToForm: (entity) => projectForm(entity),
    cloneForm: (form) => projectForm(form),
    canSave: (form) => Boolean(form.title.trim()),
    repo: {
      adminDetail: (id) => repo.adminDetail(id),
      submission: (requestId) => repo.submission(requestId),
      save: (body, requestId, id, revision) => repo.save(body, requestId, id, revision)
    },
    refreshKeys: ["projects-feed", "projects-metadata"],
    redirectPath: (project) => `/admin/projects/${project.id}`,
    messages: {
      loginRequired: "admin-media.projectEditor.loginRequired",
      contextChangedOnLoad: "admin-media.projectEditor.contextChangedLoad",
      migrationIssue: "admin-media.projectEditor.migrationPending",
      recoveryUnreadable: "admin-media.projectEditor.recoveryReadFailed",
      loadFailed: "admin-media.projectEditor.loadFailed",
      persistFailed: "admin-media.projectEditor.localSaveFailed",
      contextChanged: "admin-media.projectEditor.contextChanged",
      submissionDeleted: "admin-media.projectEditor.submissionDeleted",
      saved: "admin-media.projectEditor.saved",
      savedDirty: "admin-media.projectEditor.savedWithChanges",
      saveFailed: "admin-media.projectEditor.saveFailed",
      pendingHint: "admin-media.projectEditor.pendingCreateSuffix",
      reloadConfirm: "admin-media.projectEditor.reloadConfirm",
      recoveryMismatch: "admin-media.projectEditor.recoveryMismatch",
      restored: "admin-media.projectEditor.restored",
      discardFailed: "admin-media.projectEditor.discardFailed",
      merged: "admin-media.projectEditor.merged",
      leaveConfirm: "admin-media.projectEditor.leaveConfirm",
      contextSwitched: "admin-media.projectEditor.contextRestored"
    }
  });
}

export { useAdminProjectEditor as u };
//# sourceMappingURL=useAdminProjectEditor-De0nS2ht.mjs.map

import { e as currentTranslate, j as useToast } from '../virtual/entry.mjs';
import { ref } from 'vue';

function isSaveShortcut(event) {
  return (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && !event.isComposing && (event.key === "s" || event.key === "S" || event.code === "KeyS");
}
function useSaveShortcutLabel() {
  return ref("Ctrl+S");
}
function useAdminSaveShortcut(options) {
  const { info } = useToast();
  const t = currentTranslate();
  const label = useSaveShortcutLabel();
  function resolveSubmitter() {
    return options.submitter?.() ?? options.form.value?.querySelector('button[type="submit"]');
  }
  function handle(event) {
    if (!isSaveShortcut(event)) return;
    if (event.defaultPrevented) return;
    event.preventDefault();
    if (event.repeat) return;
    const form = options.form.value;
    if (!form?.isConnected || options.enabled?.() === false) return;
    if ((void 0).querySelector("dialog[open]")) return;
    const submitter = resolveSubmitter();
    if (!submitter || submitter.disabled || submitter.getAttribute("aria-busy") === "true") return;
    if (options.dirty && !options.dirty()) {
      info(t("admin-system.shared.nothingToSave"));
      return;
    }
    form.requestSubmit(submitter);
  }
  return {
    label,
    handle
  };
}

export { useAdminSaveShortcut as u };
//# sourceMappingURL=useAdminSaveShortcut-F2s-zPHw.mjs.map

import { watch, toValue } from 'vue';

var documents = /* @__PURE__ */ new WeakMap();
function useModalFocus(open, root, options) {
  function sync() {
  }
  watch([() => toValue(open), root], sync, { flush: "post" });
  return { isTopModal: () => !!root.value && documents.get(root.value.ownerDocument)?.layers.at(-1)?.root === root.value };
}

export { useModalFocus as u };
//# sourceMappingURL=useModalFocus-C_X7mrXZ.mjs.map

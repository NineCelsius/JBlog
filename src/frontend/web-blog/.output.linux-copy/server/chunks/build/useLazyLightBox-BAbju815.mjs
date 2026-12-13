import { ref, nextTick } from 'vue';

function useLazyLightBox() {
  const mounted = ref(false);
  const visible = ref(false);
  const index = ref(0);
  async function open(target) {
    index.value = target;
    if (!mounted.value) {
      mounted.value = true;
      await nextTick();
    }
    visible.value = true;
  }
  function close() {
    visible.value = false;
  }
  return {
    mounted,
    visible,
    index,
    open,
    close
  };
}

export { useLazyLightBox as u };
//# sourceMappingURL=useLazyLightBox-BAbju815.mjs.map

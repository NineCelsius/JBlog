/** @file useAlbumBookNavigation.ts @description 相簿翻页状态：方向、角度、过渡完成与减少动态效果的处理 */
import type { MaybeRefOrGetter } from 'vue'

export function useAlbumBookNavigation(photoCount: MaybeRefOrGetter<number>) {
  const total = computed(() => toValue(photoCount))
  const current = ref(0)
  const from = ref(0)
  const to = ref(0)
  const direction = ref<1 | -1>(1)
  const flipping = ref(false)
  const angle = ref(0)
  const reduced = ref(false)
  let flipTimer: ReturnType<typeof setTimeout> | undefined

  function settle() {
    clearTimeout(flipTimer)
    if (!flipping.value) return
    current.value = to.value
    flipping.value = false
  }
  function turn(step: 1 | -1) {
    if (flipping.value || total.value < 2) return
    direction.value = step
    from.value = current.value
    to.value = (current.value + step + total.value) % total.value
    if (reduced.value) {
      current.value = to.value
      return
    }
    flipping.value = true
    angle.value = step === 1 ? 0 : -180
    clearTimeout(flipTimer)
    // 过渡被打断时兜底复位，避免按钮一直停在禁用态
    flipTimer = setTimeout(settle, 680)
    // 等首帧写入起始角度后再改终点，CSS 过渡才能从页面边缘翻过去
    void nextTick(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          angle.value = step === 1 ? -180 : 0
        })
      })
    })
  }
  function finishFlip(event: TransitionEvent) {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return
    settle()
  }
  watch(total, () => {
    current.value = 0
    flipping.value = false
  })
  onMounted(() => {
    reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  onScopeDispose(() => clearTimeout(flipTimer))

  return { total, current, from, to, direction, flipping, angle, turn, finishFlip }
}

<!--
  @file HyperText.vue
  @description 逐字乱序显现的文字效果：字符先被随机占位字抖动，再按顺序落定为原文，
  鼠标进入或文字变化时重播（Inspira UI hyper-text 的 Vue 实现，去掉 motion-v 依赖）
  @author TixXin
  @since 2026-12-12
-->
<template>
  <span ref="root" class="hyper-text" :aria-label="text" @mouseenter="trigger">
    <span v-if="scrambling" class="hyper-text__scramble" aria-hidden="true">
      <span
        v-for="(letter, index) in displayText"
        :key="index"
        class="hyper-text__letter"
        :style="{ animationDelay: `${(index * step).toFixed(1)}ms` }"
        >{{ letter }}</span
      >
    </span>
    <template v-else>{{ text }}</template>
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    text?: string
    /** 整段落定所需的毫秒数，默认与 hyper-text 一致 */
    duration?: number
    /** 首次挂载就播放 */
    animateOnLoad?: boolean
  }>(),
  { text: '', duration: 800, animateOnLoad: true },
)
const { reducedMotion } = useMotionPreference()

const LATIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
// 汉字用常用字占位：与原文同为全角，动画期间行宽与换行不会跳
const CJK =
  '的一是了我不人在他有这个上们来到时大地为子中你说生国年着就那和要她出也得里后自以会家可下而过天去能对小多然心学都看好起发当没成只如事把还用第样道想作种开美总从无情己面最女但现前些所同日手又行意动方期它头经长儿回位分爱老因很给名法间斯知世什两次使身者被高已亲其进此话常与活正感'

const scrambling = ref(false)
const displayText = ref<string[]>([])
/** 每个字的入场延迟，与原组件按字数均分 duration 的口径一致 */
const step = computed(() => props.duration / Math.max(1, props.text.length * 10))

let frameId = 0
let startedAt = 0

function pick(pool: string) {
  return pool[Math.floor(Math.random() * pool.length)] ?? ''
}

/** 汉字与拉丁字母抖动占位，空格和标点保持原样，避免符号错位 */
function scramble(char: string) {
  const code = char.codePointAt(0) ?? 0
  if (code >= 0x4e00 && code <= 0x9fff) return pick(CJK)
  if (code >= 0x41 && code <= 0x5a) return pick(LATIN)
  if (code >= 0x61 && code <= 0x7a) return pick(LATIN).toLowerCase()
  return char
}

function stop() {
  if (frameId) cancelAnimationFrame(frameId)
  frameId = 0
  scrambling.value = false
}

function tick(now: number) {
  if (!startedAt) startedAt = now
  const progress = props.duration > 0 ? Math.min(1, (now - startedAt) / props.duration) : 1
  const revealed = progress * props.text.length
  displayText.value = Array.from(props.text, (char, index) => (index < revealed ? char : scramble(char)))
  if (progress < 1) {
    frameId = requestAnimationFrame(tick)
    return
  }
  // 落定后交回普通文本，换行与标点按整段处理
  frameId = 0
  scrambling.value = false
}

function trigger() {
  if (reducedMotion.value || !props.text) return
  if (frameId) cancelAnimationFrame(frameId)
  frameId = 0
  startedAt = 0
  displayText.value = Array.from(props.text, scramble)
  scrambling.value = true
  frameId = requestAnimationFrame(tick)
}

watch(
  () => props.text,
  () => trigger(),
)
watch(reducedMotion, (reduced) => {
  if (reduced) stop()
})
onMounted(() => {
  if (props.animateOnLoad) trigger()
})
onBeforeUnmount(() => {
  if (frameId) cancelAnimationFrame(frameId)
  frameId = 0
})
</script>

<style lang="scss" scoped>
.hyper-text {
  display: block;
}

.hyper-text__letter {
  display: inline-block;
  white-space: pre;
  animation: hyper-text-in 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
}

@keyframes hyper-text-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>

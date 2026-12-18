/** @file useMomentStore.ts @description 公开动态缓存与响应版本，较早读取不能覆盖已确认的互动结果 */
import type { MomentItem } from '~/features/moment/types'
import { invalidatePublicReads } from '~/utils/invalidatePublicReads'

export function useMomentStore() {
  const app = useNuxtApp()
  // 忆梦与朋友圈共用实体结构，但各自的缓存、代次与个性化标记必须隔离
  const { kind } = useTimeline()
  const scoped = (key: string) => `${key}:${kind.value}`
  const entries = useState<Record<string, MomentItem>>(scoped('moment-public-items'), () => Object.create(null))
  const versions = useState<Record<string, number>>(scoped('moment-item-versions'), () => Object.create(null))
  const clock = useState(scoped('moment-item-clock'), () => 0)
  const generation = useState(scoped('moment-collection-generation'), () => 0)
  const personalized = useState<Record<string, true>>(
    scoped('moment-personalized-items'),
    () => Object.create(null),
  )
  function accept(items: MomentItem[], started = clock.value, requestedGeneration = generation.value) {
    if (requestedGeneration !== generation.value) return
    for (const item of items) if ((versions.value[item.id] ?? 0) <= started) entries.value[item.id] = item
  }
  function patch(id: string, value: Partial<MomentItem>) {
    versions.value[id] = ++clock.value
    if (entries.value[id]) entries.value[id] = { ...entries.value[id]!, ...value }
  }
  function domain() {
    return kind.value === 'dream' ? ('dream-feed' as const) : ('moment-feed' as const)
  }
  function forget(id: string) {
    versions.value[id] = ++clock.value
    Reflect.deleteProperty(entries.value, id)
    invalidatePublicReads(app, [domain()])
  }
  function invalidate() {
    invalidatePublicReads(app, [domain()])
  }
  function markPersonalized(ids: string[], expectedGeneration: number) {
    if (generation.value !== expectedGeneration) return
    for (const id of ids) if (entries.value[id]) personalized.value[id] = true
  }
  return { entries, clock, generation, accept, patch, forget, invalidate, personalized, markPersonalized }
}

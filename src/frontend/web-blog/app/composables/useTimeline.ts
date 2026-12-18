/**
 * @file useTimeline.ts
 * @description 内容流种类：朋友圈（/moments）与忆梦（/dreams）共用同一套读写实现，仅按路由切换接口基址与缓存域
 */
import type { PublicReadDomain } from '~/utils/publicReadCache'

export type TimelineKind = 'moment' | 'dream'

/** 公开、后台与缓存命名都从这里派生，避免各组件各自判断路径 */
export function useTimeline() {
  const route = useRoute()
  const kind = computed<TimelineKind>(() =>
    /^\/(?:admin\/)?(?:dreams|dream-comments)(?:\/|$)/.test(route.path) ? 'dream' : 'moment',
  )
  const base = computed(() => (kind.value === 'dream' ? '/dreams' : '/moments'))
  const adminBase = computed(() => (kind.value === 'dream' ? '/admin/dreams' : '/admin/moments'))
  const feedDomain = computed<PublicReadDomain>(() => (kind.value === 'dream' ? 'dream-feed' : 'moment-feed'))
  const overviewDomain = computed<PublicReadDomain>(() =>
    kind.value === 'dream' ? 'dream-overview' : 'moment-overview',
  )
  const overviewKey = computed(() => `moment-overview:${kind.value}`)
  return { kind, base, adminBase, feedDomain, overviewDomain, overviewKey }
}

/** 仅需要判断种类时的轻量入口 */
export function useTimelineKind() {
  return useTimeline().kind
}

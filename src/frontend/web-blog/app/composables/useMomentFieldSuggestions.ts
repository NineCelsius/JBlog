/** @file useMomentFieldSuggestions.ts @description 动态编辑字段的历史候选读取；失败不阻断手工输入 */
import type { MomentFieldSuggestions } from '~/features/moment/types'

const emptySuggestions = (): MomentFieldSuggestions => ({ topics: [], locations: [], devices: [], moods: [] })

export function useMomentFieldSuggestions() {
  const repo = useMomentRepository()
  const suggestions = ref(emptySuggestions())
  const loading = ref(false)
  const loaded = ref(false)
  let sequence = 0

  async function load() {
    // 保存后可能紧接着再次刷新；用序号保证最后发起的请求覆盖较早的结果
    const current = ++sequence
    loading.value = true
    try {
      const next = await repo.fieldSuggestions()
      if (current !== sequence) return
      suggestions.value = next
      loaded.value = true
    } catch {
      // 候选只用于加速选择；接口失败时保留空列表，输入框仍可自由填写
    } finally {
      if (current === sequence) loading.value = false
    }
  }

  onMounted(load)
  return { suggestions, loading, loaded, load }
}

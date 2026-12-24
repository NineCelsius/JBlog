/**
 * @file useFlashTypes.ts
 * @description 闪念类型字典的共享状态：内置三类 + 后台新增的自定义类型，供编辑器、筛选与卡片复用。
 */
import type { FlashTypeOption } from '~/features/flash/types'

const BUILTIN_OPTIONS: FlashTypeOption[] = [
  { value: 'idea', label: '灵感', builtin: true },
  { value: 'todo', label: '待办', builtin: true },
  { value: 'memo', label: '随记', builtin: true },
]

const TYPE_ICONS: Record<string, string> = {
  idea: 'lucide:lightbulb',
  todo: 'lucide:check-square',
  memo: 'lucide:file-text',
}
const TYPE_LABEL_KEYS: Record<string, string> = {
  idea: 'flash-moment.flashType.idea',
  todo: 'flash-moment.flashType.todo',
  memo: 'flash-moment.flashType.memo',
}

export function useFlashTypes() {
  const { t } = useI18n()
  const staticSite = useStaticSite()
  const requestFetch = useRequestFetch()
  const items = useState<FlashTypeOption[]>('flash-type-options', () => [...BUILTIN_OPTIONS])
  const loaded = useState('flash-type-options-loaded', () => false)
  const pending = useState('flash-type-options-pending', () => false)

  async function load(force = false): Promise<void> {
    if (pending.value || (loaded.value && !force)) return
    // 静态站没有后端：预渲染阶段已把类型写进 payload，浏览器端不再请求。
    if (staticSite.value && import.meta.client) {
      loaded.value = true
      return
    }
    pending.value = true
    try {
      // 同源网关返回统一信封 { code, message, data }；兼容后端直连的裸结构。
      const response = await requestFetch<{
        data?: { items?: FlashTypeOption[] }
        items?: FlashTypeOption[]
      }>('/api/v1/flashes/types')
      const list = response.data?.items ?? response.items ?? []
      if (list.length) items.value = list
      loaded.value = true
    } catch {
      // 后端暂时不可用时保留内置三类，编辑与筛选仍可用。
      if (!items.value.length) items.value = [...BUILTIN_OPTIONS]
    } finally {
      pending.value = false
    }
  }

  // SSR 阶段必须先等待类型字典进入 payload；否则水合后 pending 仍为 true，自定义类型永远补不进来。
  onServerPrefetch(() => load())
  onMounted(() => {
    void load()
  })

  /** 后台新建类型成功后立即同步到所有使用处。 */
  function add(option: FlashTypeOption): void {
    if (!items.value.some((item) => item.value === option.value)) items.value = [...items.value, option]
    loaded.value = true
  }

  function label(value: string): string {
    const option = items.value.find((item) => item.value === value)
    if (option) return option.builtin && TYPE_LABEL_KEYS[value] ? t(TYPE_LABEL_KEYS[value]) : option.label
    return TYPE_LABEL_KEYS[value] ? t(TYPE_LABEL_KEYS[value]) : value
  }

  function icon(value: string): string {
    return TYPE_ICONS[value] ?? 'lucide:tag'
  }

  return { items, loaded, pending, load, add, label, icon }
}

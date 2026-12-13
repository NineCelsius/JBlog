/**
 * @file useDailyQuote.ts
 * @description 每日一言的服务端预取：来源包含接口时在渲染前取一条，SSR 与水合首帧都是接口结果。
 * 接口失败或没有返回文字时保留本地句子，卡片不会消失。
 */

import { pickQuote } from '~/features/site/footer'

export async function useDailyQuote() {
  const { settings } = useSiteSettings()
  const quote = useState<string>('daily-quote', () => pickQuote(settings.value.quotes ?? []))
  if ((settings.value.quoteSource ?? 'local') === 'local') return quote
  const { data } = await useAsyncData('site-daily-quote', async () => {
    try {
      const result = await $fetch<{ data: { text: string } }>('/api/v1/site/quote', { timeout: 10000, retry: 0 })
      return result.data?.text ?? ''
    } catch {
      return ''
    }
  })
  if (data.value) quote.value = data.value
  return quote
}

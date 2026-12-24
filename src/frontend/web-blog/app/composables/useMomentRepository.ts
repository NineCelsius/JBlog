/** @file useMomentRepository.ts @description 朋友圈同源 HTTP 仓储，失败使用可读提示并保留状态码 */
import type { MomentRepository } from '~/features/moment/repository'
import { ensureVisitorId } from '~/utils/visitorId'
import { flashMomentMessage } from '~/features/flash/messages'

export function useMomentRepository(): MomentRepository {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, '')
  // 忆梦与朋友圈共用同一套接口实现，仅基址与缓存域不同
  const { base: publicBase, adminBase } = useTimeline()
  const auth = useCurrentUser()
  const admin = useAdminApi()
  const pageContext = useState<string>('page-content-context', () => '')
  // 在 Nuxt 上下文内取得翻译函数，异步请求失败时仍按当前界面语言生成提示
  const translate = currentTranslate()
  const message = (key: string) => flashMomentMessage(key, translate)
  function failure(cause: unknown): Error {
    const error = cause as { statusCode?: number; status?: number; data?: { message?: unknown } }
    const statusCode = error?.statusCode ?? error?.status
    const text =
      !statusCode || statusCode >= 500
        ? message('flash-moment.request.momentUnavailable')
        : typeof error.data?.message === 'string'
          ? error.data.message
          : statusCode === 404
            ? message('flash-moment.request.momentNotFound')
            : message('flash-moment.request.momentInvalid')
    return Object.assign(new Error(text, { cause }), { statusCode })
  }
  async function request<T>(
    path: string,
    options: {
      method?: 'GET' | 'POST' | 'PUT'
      body?: unknown
      query?: Record<string, unknown>
      signal?: AbortSignal
    } = {},
  ): Promise<T> {
    try {
      const visitor = ensureVisitorId()
      const response = await $fetch<{ code: number; data: T; message: string }>(base + path, {
        ...options,
        body: options.body as Record<string, unknown> | undefined,
        headers: {
          ...(visitor ? { 'X-Visitor-Id': visitor } : {}),
          ...(pageContext.value ? { 'X-Content-Context': pageContext.value } : {}),
          ...(auth.accessToken.value ? { Authorization: `Bearer ${auth.accessToken.value}` } : {}),
        },
        retry: 0,
        timeout: 10000,
      })
      if (response.code !== 0) throw new Error(message('flash-moment.request.momentFailed'))
      return response.data
    } catch (cause) {
      throw failure(cause)
    }
  }
  async function manage<T>(path: string, options?: Parameters<typeof admin>[1]): Promise<T> {
    try {
      return await admin<T>(path, options)
    } catch (cause) {
      throw failure(cause)
    }
  }
  const path = (id: string) => `${publicBase.value}/${encodeURIComponent(id)}`
  return {
    list: (query, signal) => request(publicBase.value, { query: { ...query }, signal }),
    detail: (id, signal) => request(path(id), { signal }),
    overview: (signal) => request(publicBase.value + '/overview', { signal }),
    navigation: (id, signal) => request(path(id) + '/navigation', { signal }),
    comments: (id, page, signal) => request(path(id) + '/comments', { query: { page, pageSize: 15 }, signal }),
    like: (id, liked) => request(path(id) + '/like', { method: 'PUT', body: { liked } }),
    react: (id, emoji, reacted) => request(path(id) + '/reactions', { method: 'PUT', body: { emoji, reacted } }),
    comment: (id, value, owner) =>
      owner
        ? manage(adminBase.value + '/' + encodeURIComponent(id) + '/comments', {
            method: 'POST',
            body: { content: value.content, requestId: value.requestId, replyToId: value.replyToId },
          })
        : request(path(id) + '/comments', { method: 'POST', body: value }),
    adminList: (query) => manage(adminBase.value, { query: { ...query } }),
    adminDetail: (id) => manage(adminBase.value + '/' + encodeURIComponent(id)),
    fieldSuggestions: () => manage(adminBase.value + '/suggestions'),
    submission: (requestId) => manage(adminBase.value + '/submissions/' + encodeURIComponent(requestId)),
    update: (id, patch, revision) =>
      manage(adminBase.value + '/' + encodeURIComponent(id), { method: 'PATCH', body: { ...patch, revision } }),
    save: (value, requestId, id, revision) =>
      manage(id ? adminBase.value + '/' + encodeURIComponent(id) : adminBase.value, {
        method: id ? 'PATCH' : 'POST',
        // 空串表示不指定发布时间，提交 null 交回服务端取值
        body: { ...value, publishedAt: value.publishedAt || null, ...(id ? { revision } : { requestId }) },
      }),
    remove: (id, revision) =>
      manage(adminBase.value + '/' + encodeURIComponent(id), { method: 'DELETE', query: { revision } }),
    adminComments: (id, page) =>
      manage(adminBase.value + '/' + encodeURIComponent(id) + '/comments', { query: { page, pageSize: 15 } }),
    adminCommentLocation: (id, commentId) =>
      manage(
        adminBase.value + '/' + encodeURIComponent(id) + `/comments/${encodeURIComponent(commentId)}/location`,
      ),
    moderate: (id, commentId, status, expectedStatus) =>
      manage(adminBase.value + '/' + encodeURIComponent(id) + `/comments/${encodeURIComponent(commentId)}`, {
        method: 'PATCH',
        body: { status, expectedStatus },
      }),
    removeComment: (id, commentId) =>
      manage(adminBase.value + '/' + encodeURIComponent(id) + `/comments/${encodeURIComponent(commentId)}`, {
        method: 'DELETE',
      }),
  }
}

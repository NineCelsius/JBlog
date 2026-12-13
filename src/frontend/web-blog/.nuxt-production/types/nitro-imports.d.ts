declare global {
  const API_LOCALE_HEADER: typeof import('../../server/utils/requestLocale').API_LOCALE_HEADER
  const AUTH_VERSION_COOKIE: typeof import('../../server/utils/authVersionCookie').AUTH_VERSION_COOKIE
  const FLASH_FEED_TEXT: typeof import('../../server/utils/publicContent').FLASH_FEED_TEXT
  const H3Error: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').H3Error
  const H3Event: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').H3Event
  const RELEASE_LIMIT: typeof import('../../server/utils/releaseVersions').RELEASE_LIMIT
  const SITE_INDEXING_RETRY_MS: typeof import('../../server/utils/siteIndexing').SITE_INDEXING_RETRY_MS
  const SITE_INDEXING_TTL_MS: typeof import('../../server/utils/siteIndexing').SITE_INDEXING_TTL_MS
  const SSR_CACHED_PAGES: typeof import('../../server/utils/ssrCacheRoutes').SSR_CACHED_PAGES
  const SSR_PAGE_BROWSER_CACHE_CONTROL: typeof import('../../server/utils/ssrCacheRoutes').SSR_PAGE_BROWSER_CACHE_CONTROL
  const __buildAssetsURL: typeof import('../../../../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_patch_hash=hk2u72nnnbqvcz7psxn3v4xnie_nxit6j44qtpcmc3lqmyqzj6xve/node_modules/@nuxt/nitro-server/dist/runtime/utils/paths').buildAssetsURL
  const __publicAssetsURL: typeof import('../../../../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_patch_hash=hk2u72nnnbqvcz7psxn3v4xnie_nxit6j44qtpcmc3lqmyqzj6xve/node_modules/@nuxt/nitro-server/dist/runtime/utils/paths').publicAssetsURL
  const absolutizeHtml: typeof import('../../server/utils/publicContent').absolutizeHtml
  const absolutizeLinks: typeof import('../../server/utils/releaseVersions').absolutizeLinks
  const appendCorsHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendCorsHeaders
  const appendCorsPreflightHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendCorsPreflightHeaders
  const appendCspSource: typeof import('../../server/utils/cspSources').appendCspSource
  const appendHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendHeader
  const appendHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendHeaders
  const appendResponseHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendResponseHeader
  const appendResponseHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').appendResponseHeaders
  const asSitemapUrl: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+sitemap@8.5.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/sitemap/dist/runtime/server/composables/asSitemapUrl').asSitemapUrl
  const assertMethod: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').assertMethod
  const cachedEventHandler: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/cache').cachedEventHandler
  const cachedFunction: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/cache').cachedFunction
  const callNodeListener: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').callNodeListener
  const canCacheMediaResponse: typeof import('../../server/utils/trustedProxy').canCacheMediaResponse
  const clearResponseHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').clearResponseHeaders
  const clearSession: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').clearSession
  const clientIpForUpstream: typeof import('../../server/utils/requestIdentity').clientIpForUpstream
  const compareVersions: typeof import('../../server/utils/releaseVersions').compareVersions
  const createApp: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createApp
  const createAppEventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createAppEventHandler
  const createError: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createError
  const createEvent: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createEvent
  const createEventStream: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createEventStream
  const createProxyTrust: typeof import('../../server/utils/trustedProxy').createProxyTrust
  const createRouter: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').createRouter
  const createSiteIndexingLookup: typeof import('../../server/utils/siteIndexing').createSiteIndexingLookup
  const createSitePathResolver: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/utils').createSitePathResolver
  const currentRequestIdentity: typeof import('../../server/utils/requestIdentity').currentRequestIdentity
  const currentRequestLocale: typeof import('../../server/utils/requestLocale').currentRequestLocale
  const defaultContentType: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defaultContentType
  const defineAppConfig: typeof import('../../../../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_patch_hash=hk2u72nnnbqvcz7psxn3v4xnie_nxit6j44qtpcmc3lqmyqzj6xve/node_modules/@nuxt/nitro-server/dist/runtime/utils/config').defineAppConfig
  const defineCachedEventHandler: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/cache').defineCachedEventHandler
  const defineCachedFunction: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/cache').defineCachedFunction
  const defineEventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineEventHandler
  const defineI18nConfig: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/composables/shared').defineI18nConfig
  const defineI18nLocale: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/composables/shared').defineI18nLocale
  const defineI18nLocaleDetector: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/composables/server').defineI18nLocaleDetector
  const defineLazyEventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineLazyEventHandler
  const defineNitroErrorHandler: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/error/utils').defineNitroErrorHandler
  const defineNitroPlugin: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/plugin').defineNitroPlugin
  const defineNodeListener: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineNodeListener
  const defineNodeMiddleware: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineNodeMiddleware
  const defineRenderHandler: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/renderer').defineRenderHandler
  const defineRequestMiddleware: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineRequestMiddleware
  const defineResponseMiddleware: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineResponseMiddleware
  const defineRouteMeta: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/meta').defineRouteMeta
  const defineSitemapEventHandler: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+sitemap@8.5.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/sitemap/dist/runtime/server/composables/defineSitemapEventHandler').defineSitemapEventHandler
  const defineTask: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/task').defineTask
  const defineWebSocket: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineWebSocket
  const defineWebSocketHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').defineWebSocketHandler
  const deleteCookie: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').deleteCookie
  const dynamicEventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').dynamicEventHandler
  const enterRequestIdentity: typeof import('../../server/utils/requestIdentity').enterRequestIdentity
  const enterRequestLocale: typeof import('../../server/utils/requestLocale').enterRequestLocale
  const escapeXml: typeof import('../../server/utils/publicContent').escapeXml
  const eventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').eventHandler
  const feedLocale: typeof import('../../server/utils/publicContent').feedLocale
  const fetchWithEvent: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fetchWithEvent
  const fromNodeMiddleware: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fromNodeMiddleware
  const fromPlainHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fromPlainHandler
  const fromWebHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').fromWebHandler
  const getBotDetection: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getBotDetection').getBotDetection
  const getBotInfo: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getBotDetection').getBotInfo
  const getCookie: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getCookie
  const getCookieLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').getCookieLocale
  const getHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getHeader
  const getHeaderLanguage: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').getHeaderLanguage
  const getHeaderLanguages: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').getHeaderLanguages
  const getHeaderLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').getHeaderLocale
  const getHeaderLocales: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').getHeaderLocales
  const getHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getHeaders
  const getMethod: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getMethod
  const getNitroOrigin: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getNitroOrigin').getNitroOrigin
  const getPathLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').getPathLocale
  const getPathRobotConfig: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getPathRobotConfig').getPathRobotConfig
  const getProxyRequestHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getProxyRequestHeaders
  const getQuery: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getQuery
  const getQueryLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').getQueryLocale
  const getRequestFingerprint: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestFingerprint
  const getRequestHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestHeader
  const getRequestHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestHeaders
  const getRequestHost: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestHost
  const getRequestIP: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestIP
  const getRequestPath: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestPath
  const getRequestProtocol: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestProtocol
  const getRequestURL: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestURL
  const getRequestWebStream: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRequestWebStream
  const getResponseHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseHeader
  const getResponseHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseHeaders
  const getResponseStatus: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseStatus
  const getResponseStatusText: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getResponseStatusText
  const getRouteRules: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/route-rules').getRouteRules
  const getRouterParam: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRouterParam
  const getRouterParams: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getRouterParams
  const getSession: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getSession
  const getSiteConfig: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteConfig').getSiteConfig
  const getSiteIndexable: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteIndexable').getSiteIndexable
  const getSiteRobotConfig: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getSiteRobotConfig').getSiteRobotConfig
  const getSiteRouteRules: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getRouteRules').getSiteRouteRules
  const getValidatedQuery: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getValidatedQuery
  const getValidatedRouterParams: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').getValidatedRouterParams
  const handleCacheHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').handleCacheHeaders
  const handleCors: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').handleCors
  const invalidateSiteSearchIndexing: typeof import('../../server/utils/siteIndexing').invalidateSiteSearchIndexing
  const isBot: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getBotDetection').isBot
  const isCorsOriginAllowed: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isCorsOriginAllowed
  const isError: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isError
  const isEvent: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isEvent
  const isEventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isEventHandler
  const isInternalRequest: typeof import('../../server/utils/requestIdentity').isInternalRequest
  const isMethod: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isMethod
  const isPreflightRequest: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isPreflightRequest
  const isSsrCachedPage: typeof import('../../server/utils/ssrCacheRoutes').isSsrCachedPage
  const isStream: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isStream
  const isWebResponse: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').isWebResponse
  const latestDate: typeof import('../../server/utils/publicContent').latestDate
  const lazyEventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').lazyEventHandler
  const localeForUpstream: typeof import('../../server/utils/requestLocale').localeForUpstream
  const mapLimit: typeof import('../../server/utils/publicContent').mapLimit
  const mentionsMigration: typeof import('../../server/utils/releaseVersions').mentionsMigration
  const nitroPlugin: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/plugin').nitroPlugin
  const parseCookies: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').parseCookies
  const parseVersion: typeof import('../../server/utils/releaseVersions').parseVersion
  const prepareSsrCachedPageRevalidation: typeof import('../../server/utils/ssrCacheRoutes').prepareSsrCachedPageRevalidation
  const promisifyNodeListener: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').promisifyNodeListener
  const proxyRequest: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').proxyRequest
  const publicApi: typeof import('../../server/utils/publicContent').publicApi
  const publicArticleFeed: typeof import('../../server/utils/publicContent').publicArticleFeed
  const publicArticleFeedContent: typeof import('../../server/utils/publicContent').publicArticleFeedContent
  const publicFeedUrl: typeof import('../../server/utils/publicContent').publicFeedUrl
  const publicFlashes: typeof import('../../server/utils/publicContent').publicFlashes
  const publicMetadata: typeof import('../../server/utils/publicContent').publicMetadata
  const publicMoments: typeof import('../../server/utils/publicContent').publicMoments
  const publicPagedItems: typeof import('../../server/utils/publicContent').publicPagedItems
  const publicPosts: typeof import('../../server/utils/publicContent').publicPosts
  const publicSiteSettings: typeof import('../../server/utils/publicContent').publicSiteSettings
  const publicSiteUrl: typeof import('../../server/utils/publicContent').publicSiteUrl
  const purgeSsrCache: typeof import('../../server/utils/ssrCache').purgeSsrCache
  const readBody: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readBody
  const readFormData: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readFormData
  const readMultipartFormData: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readMultipartFormData
  const readRawBody: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readRawBody
  const readValidatedBody: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').readValidatedBody
  const removeResponseHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').removeResponseHeader
  const resolveEventClientIp: typeof import('../../server/utils/requestIdentity').resolveEventClientIp
  const resolveEventLocale: typeof import('../../server/utils/requestLocale').resolveEventLocale
  const resolveProxyClientIp: typeof import('../../server/utils/trustedProxy').resolveProxyClientIp
  const runTask: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/task').runTask
  const sanitizeStatusCode: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sanitizeStatusCode
  const sanitizeStatusMessage: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sanitizeStatusMessage
  const scriptOrigin: typeof import('../../server/utils/cspSources').scriptOrigin
  const sealSession: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sealSession
  const searchIndexingOf: typeof import('../../server/utils/siteIndexing').searchIndexingOf
  const send: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').send
  const sendError: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendError
  const sendFeed: typeof import('../../server/utils/publicContent').sendFeed
  const sendIterable: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendIterable
  const sendNoContent: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendNoContent
  const sendProxy: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendProxy
  const sendRedirect: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendRedirect
  const sendStream: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendStream
  const sendWebResponse: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').sendWebResponse
  const serveStatic: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').serveStatic
  const setCookie: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setCookie
  const setCookieLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').setCookieLocale
  const setHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setHeader
  const setHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setHeaders
  const setResponseHeader: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setResponseHeader
  const setResponseHeaders: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setResponseHeaders
  const setResponseStatus: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').setResponseStatus
  const shouldPurgeSsrCache: typeof import('../../server/utils/ssrCache').shouldPurgeSsrCache
  const siteDefaultLocale: typeof import('../../server/utils/requestLocale').siteDefaultLocale
  const siteSearchIndexing: typeof import('../../server/utils/siteIndexing').siteSearchIndexing
  const skipsSiteIndexing: typeof import('../../server/utils/siteIndexing').skipsSiteIndexing
  const splitCookiesString: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').splitCookiesString
  const stripAuthVersionCookie: typeof import('../../server/utils/authVersionCookie').stripAuthVersionCookie
  const summarizeReleases: typeof import('../../server/utils/releaseVersions').summarizeReleases
  const toEventHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toEventHandler
  const toNodeListener: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toNodeListener
  const toPlainHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toPlainHandler
  const toWebHandler: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toWebHandler
  const toWebRequest: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').toWebRequest
  const tryCookieLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').tryCookieLocale
  const tryHeaderLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').tryHeaderLocale
  const tryHeaderLocales: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').tryHeaderLocales
  const tryPathLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').tryPathLocale
  const tryQueryLocale: typeof import('../../../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/h3').tryQueryLocale
  const unsealSession: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').unsealSession
  const updateSession: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').updateSession
  const updateSiteConfig: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/updateSiteConfig').updateSiteConfig
  const useAppConfig: typeof import('../../../../../node_modules/.pnpm/@nuxt+nitro-server@4.6.4_patch_hash=hk2u72nnnbqvcz7psxn3v4xnie_nxit6j44qtpcmc3lqmyqzj6xve/node_modules/@nuxt/nitro-server/dist/runtime/utils/app-config').useAppConfig
  const useBase: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').useBase
  const useEvent: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/context').useEvent
  const useImage: typeof import('../../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/server/utils/image').useImage
  const useNitroApp: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/app').useNitroApp
  const useNitroOrigin: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/useNitroOrigin').useNitroOrigin
  const useRuntimeConfig: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/config').useRuntimeConfig
  const useRuntimeConfigNuxtRobots: typeof import('../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/useRuntimeConfigNuxtRobots').useRuntimeConfigNuxtRobots
  const useSession: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').useSession
  const useStorage: typeof import('../../../../../node_modules/.pnpm/nitropack@2.13.6_@parcel+watcher@2.6.0_oxc-parser@0.141.0_rolldown@1.2.7_srvx@1.0.8_vite@8.2._en7ilpp52qy3cgfble7hdub4tu/node_modules/nitropack/dist/runtime/internal/storage').useStorage
  const useTranslation: typeof import('../../../../../node_modules/.pnpm/@intlify+h3@0.7.4/node_modules/@intlify/h3/dist/index').useTranslation
  const withSiteTrailingSlash: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/utils').withSiteTrailingSlash
  const withSiteUrl: typeof import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/utils').withSiteUrl
  const writeEarlyHints: typeof import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index').writeEarlyHints
}
// for type re-export
declare global {
  // @ts-ignore
  export type { EventHandler, EventHandlerRequest, EventHandlerResponse, EventHandlerObject, H3EventContext } from '../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index'
  import('../../../../../node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index')
  // @ts-ignore
  export type { getNitroOrigin } from '../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getNitroOrigin'
  import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getNitroOrigin')
  // @ts-ignore
  export type { getSiteConfig } from '../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteConfig'
  import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteConfig')
  // @ts-ignore
  export type { getSiteIndexable } from '../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteIndexable'
  import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteIndexable')
  // @ts-ignore
  export type { updateSiteConfig } from '../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/updateSiteConfig'
  import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/updateSiteConfig')
  // @ts-ignore
  export type { useNitroOrigin } from '../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/useNitroOrigin'
  import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/useNitroOrigin')
  // @ts-ignore
  export type { createSitePathResolver, withSiteTrailingSlash, withSiteUrl } from '../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/utils'
  import('../../../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/utils')
  // @ts-ignore
  export type { BotDetectionContext } from '../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getBotDetection.d'
  import('../../../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getBotDetection.d')
  // @ts-ignore
  export type { GithubRelease, ReleaseItem, ReleaseSummary } from '../../server/utils/releaseVersions'
  import('../../server/utils/releaseVersions')
  // @ts-ignore
  export type { RequestIdentity } from '../../server/utils/requestIdentity'
  import('../../server/utils/requestIdentity')
}
export { H3Event, H3Error, appendCorsHeaders, appendCorsPreflightHeaders, appendHeader, appendHeaders, appendResponseHeader, appendResponseHeaders, assertMethod, callNodeListener, clearResponseHeaders, clearSession, createApp, createAppEventHandler, createError, createEvent, createEventStream, createRouter, defaultContentType, defineEventHandler, defineLazyEventHandler, defineNodeListener, defineNodeMiddleware, defineRequestMiddleware, defineResponseMiddleware, defineWebSocket, defineWebSocketHandler, deleteCookie, dynamicEventHandler, eventHandler, fetchWithEvent, fromNodeMiddleware, fromPlainHandler, fromWebHandler, getCookie, getHeader, getHeaders, getMethod, getProxyRequestHeaders, getQuery, getRequestFingerprint, getRequestHeader, getRequestHeaders, getRequestHost, getRequestIP, getRequestPath, getRequestProtocol, getRequestURL, getRequestWebStream, getResponseHeader, getResponseHeaders, getResponseStatus, getResponseStatusText, getRouterParam, getRouterParams, getSession, getValidatedQuery, getValidatedRouterParams, handleCacheHeaders, handleCors, isCorsOriginAllowed, isError, isEvent, isEventHandler, isMethod, isPreflightRequest, isStream, isWebResponse, lazyEventHandler, parseCookies, promisifyNodeListener, proxyRequest, readBody, readFormData, readMultipartFormData, readRawBody, readValidatedBody, removeResponseHeader, sanitizeStatusCode, sanitizeStatusMessage, sealSession, send, sendError, sendIterable, sendNoContent, sendProxy, sendRedirect, sendStream, sendWebResponse, serveStatic, setCookie, setHeader, setHeaders, setResponseHeader, setResponseHeaders, setResponseStatus, splitCookiesString, toEventHandler, toNodeListener, toPlainHandler, toWebHandler, toWebRequest, unsealSession, updateSession, useBase, useSession, writeEarlyHints } from 'h3';
export { useNitroApp } from 'nitropack/runtime/internal/app';
export { useRuntimeConfig } from 'nitropack/runtime/internal/config';
export { defineNitroPlugin, nitroPlugin } from 'nitropack/runtime/internal/plugin';
export { defineCachedFunction, defineCachedEventHandler, cachedFunction, cachedEventHandler } from 'nitropack/runtime/internal/cache';
export { useStorage } from 'nitropack/runtime/internal/storage';
export { defineRenderHandler } from 'nitropack/runtime/internal/renderer';
export { defineRouteMeta } from 'nitropack/runtime/internal/meta';
export { getRouteRules } from 'nitropack/runtime/internal/route-rules';
export { useEvent } from 'nitropack/runtime/internal/context';
export { defineTask, runTask } from 'nitropack/runtime/internal/task';
export { defineNitroErrorHandler } from 'nitropack/runtime/internal/error/utils';
export { buildAssetsURL as __buildAssetsURL, publicAssetsURL as __publicAssetsURL } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxt+nitro-server@4.6.4_patch_hash=hk2u72nnnbqvcz7psxn3v4xnie_nxit6j44qtpcmc3lqmyqzj6xve/node_modules/@nuxt/nitro-server/dist/runtime/utils/paths';
export { defineAppConfig } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxt+nitro-server@4.6.4_patch_hash=hk2u72nnnbqvcz7psxn3v4xnie_nxit6j44qtpcmc3lqmyqzj6xve/node_modules/@nuxt/nitro-server/dist/runtime/utils/config';
export { useAppConfig } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxt+nitro-server@4.6.4_patch_hash=hk2u72nnnbqvcz7psxn3v4xnie_nxit6j44qtpcmc3lqmyqzj6xve/node_modules/@nuxt/nitro-server/dist/runtime/utils/app-config';
export { useImage } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/server/utils/image';
export { defineSitemapEventHandler } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+sitemap@8.5.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/sitemap/dist/runtime/server/composables/defineSitemapEventHandler';
export { asSitemapUrl } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+sitemap@8.5.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/sitemap/dist/runtime/server/composables/asSitemapUrl';
export { defineI18nLocale, defineI18nConfig } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/composables/shared';
export { defineI18nLocaleDetector } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/composables/server';
export { useTranslation } from '@intlify/h3';
export { getCookieLocale, getHeaderLanguage, getHeaderLanguages, getHeaderLocale, getHeaderLocales, getPathLocale, getQueryLocale, setCookieLocale, tryCookieLocale, tryHeaderLocale, tryHeaderLocales, tryPathLocale, tryQueryLocale } from '@intlify/utils/h3';
export { getSiteRouteRules } from '/root/workspace/TixXinBlog/node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getRouteRules';
export { getNitroOrigin } from '/root/workspace/TixXinBlog/node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getNitroOrigin';
export { getSiteConfig } from '/root/workspace/TixXinBlog/node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteConfig';
export { getSiteIndexable } from '/root/workspace/TixXinBlog/node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/getSiteIndexable';
export { updateSiteConfig } from '/root/workspace/TixXinBlog/node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/updateSiteConfig';
export { useNitroOrigin } from '/root/workspace/TixXinBlog/node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/useNitroOrigin';
export { createSitePathResolver, withSiteTrailingSlash, withSiteUrl } from '/root/workspace/TixXinBlog/node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/server/composables/utils';
export { getBotDetection, isBot, getBotInfo } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getBotDetection';
export { getPathRobotConfig } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getPathRobotConfig';
export { getSiteRobotConfig } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/getSiteRobotConfig';
export { useRuntimeConfigNuxtRobots } from '/root/workspace/TixXinBlog/node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/server/composables/useRuntimeConfigNuxtRobots';
export { AUTH_VERSION_COOKIE, stripAuthVersionCookie } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/authVersionCookie';
export { scriptOrigin, appendCspSource } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/cspSources';
export { publicApi, publicPosts, publicSiteSettings, publicMetadata, publicFlashes, publicMoments, publicPagedItems, publicArticleFeedContent, publicArticleFeed, absolutizeHtml, mapLimit, latestDate, sendFeed, publicFeedUrl, escapeXml, publicSiteUrl, feedLocale, FLASH_FEED_TEXT } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/publicContent';
export { RELEASE_LIMIT, parseVersion, compareVersions, mentionsMigration, absolutizeLinks, summarizeReleases } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/releaseVersions';
export { enterRequestIdentity, currentRequestIdentity, isInternalRequest, resolveEventClientIp, clientIpForUpstream } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/requestIdentity';
export { API_LOCALE_HEADER, enterRequestLocale, currentRequestLocale, siteDefaultLocale, resolveEventLocale, localeForUpstream } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/requestLocale';
export { SITE_INDEXING_TTL_MS, SITE_INDEXING_RETRY_MS, searchIndexingOf, skipsSiteIndexing, createSiteIndexingLookup, siteSearchIndexing, invalidateSiteSearchIndexing } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/siteIndexing';
export { shouldPurgeSsrCache, purgeSsrCache } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/ssrCache';
export { SSR_CACHED_PAGES, SSR_PAGE_BROWSER_CACHE_CONTROL, isSsrCachedPage, prepareSsrCachedPageRevalidation } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/ssrCacheRoutes';
export { createProxyTrust, resolveProxyClientIp, canCacheMediaResponse } from '/root/workspace/TixXinBlog/src/frontend/web-blog/server/utils/trustedProxy';
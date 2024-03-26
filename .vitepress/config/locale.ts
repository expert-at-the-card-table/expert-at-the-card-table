/**
 * 部署形态配置
 * ------------------------------------------------------------------
 * 同一份源码可以按两种形态部署（默认国际英文）：
 *   - 国际部署（默认）：root 为英文站（en/ 目录重写到根路径），中文站位于 /zh/
 *       npm run docs:build
 *   - 中文站部署：root 为中文站（zh/ 目录重写到根路径），英文站位于 /en/
 *       ROOT_LOCALE=zh npm run docs:build
 *
 * 所有链接前缀、路由重写、sitemap 与 SEO 中的 URL 都由这里统一推导，
 * 业务配置（en.ts / zh.ts）不再硬编码 /en、/zh 前缀。
 */

export type LocaleKey = 'zh' | 'en'

/** 各语言站点名（同时用于 titleTemplate 后缀与 og:site_name） */
export const SITE_NAME: Record<LocaleKey, string> = {
    zh: '纸牌圣经（中文版） | Expert at the Card Table by S.W. Erdnase | 牌桌上的高手',
    en: 'Expert at the Card Table by S.W. Erdnase',
}

const raw = (process.env.ROOT_LOCALE ?? process.env.VITE_ROOT_LOCALE ?? 'en').toLowerCase()

export const ROOT_LOCALE: LocaleKey = raw === 'zh' ? 'zh' : 'en'

export const SITE_HOSTNAME =
    process.env.SITE_HOSTNAME || 'https://expert-at-the-card-table.com'

export const prefix = (locale: LocaleKey): string => (locale === ROOT_LOCALE ? '' : `/${locale}`)

export const path = (locale: LocaleKey, p: string): string =>
    `${prefix(locale)}${p.startsWith('/') ? p : `/${p}`}`

export const zhPath = (p: string): string => path('zh', p)
export const enPath = (p: string): string => path('en', p)

export const home = (locale: LocaleKey): string => `${prefix(locale)}/`

/**
 * 由页面路径判断所属语言。
 * transformHtml / transformPageData 收到的路径中，root 语言的目录前缀已被 rewrites 剥离，
 * 因此以显式目录为准，其余按 ROOT_LOCALE 兜底。
 */
export const localeOf = (page: string): LocaleKey =>
    page.startsWith('en/') ? 'en' : page.startsWith('zh/') ? 'zh' : ROOT_LOCALE

/** 去掉页面路径中的显式语言前缀（root 语言前缀已被 rewrites 剥离） */
export const stripLocalePrefix = (page: string): string => page.replace(/^(?:zh|en)\//, '')

export const rewrites: Record<string, string> = {
    [`${ROOT_LOCALE}/:rest*`]: ':rest*',
}

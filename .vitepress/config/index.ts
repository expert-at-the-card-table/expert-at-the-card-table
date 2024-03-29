import {defineConfig, type PageData, type TransformPageContext} from 'vitepress'
import {shared} from './shared.ts'
import {en} from './en.ts'
import {zh} from './zh.ts'
import {enhanceSeo} from './seo.ts'
import {home, localeOf, ROOT_LOCALE, SITE_NAME, stripLocalePrefix, type LocaleKey} from './locale.ts'

const zhLocale = {label: '简体中文', dir: 'ltr', link: home('zh'), ...zh}
const enLocale = {label: 'English', dir: 'ltr', link: home('en'), ...en}
const locales: NonNullable<ReturnType<typeof defineConfig>['locales']> =
    ROOT_LOCALE === 'zh' ? {root: zhLocale, en: enLocale} : {root: enLocale, zh: zhLocale}

/**
 * 首页 hero 里的语言切换按钮在 frontmatter 中写为 '/en' 或 '/zh'，
 * 不会被 Markdown 链接改写处理，因此在这里按部署形态改写为实际目标地址。
 */
const LANGUAGE_SWITCH_LINKS: Record<string, string> = {
    '/en': home('en'),
    '/zh': home('zh'),
}

const rewriteLanguageSwitch = (pageData: PageData, _ctx: TransformPageContext) => {
    const actions = pageData.frontmatter?.hero?.actions
    if (!Array.isArray(actions)) return
    for (const action of actions) {
        const target = LANGUAGE_SWITCH_LINKS[action?.link]
        if (target) action.link = target
    }
}

const CHAPTER_TITLES: Record<LocaleKey, Record<string, string>> = {
    zh: {
        'card-table-artifice': '赌桌千术',
        legerdemain: '纸牌技巧',
        'card-tricks': '纸牌魔术',
    },
    en: {
        'card-table-artifice': 'Card Table Artifice',
        legerdemain: 'Legerdemain',
        'card-tricks': 'Card Tricks',
    },
}

/**
 * 按章节动态设置 titleTemplate，例如 zh/card-tricks 下：
 * ':title | 纸牌魔术 | 纸牌圣经（中文版） | Expert at the Card Table by S.W. Erdnase | 牌桌上的高手'
 * 章节首页（index.md）标题本身即章节名，只加站点名以免重复。
 */
const applyChapterTitleTemplate = (pageData: PageData, _ctx: TransformPageContext) => {
    const relativePath = String(pageData.relativePath ?? '')
    const locale = localeOf(relativePath)
    const [dir, file] = stripLocalePrefix(relativePath).split('/')
    const chapterName = CHAPTER_TITLES[locale][dir]
    if (!chapterName) return
    const siteName = SITE_NAME[locale]
    pageData.titleTemplate = file === 'index.md' ? `:title | ${siteName}` : `:title | ${chapterName} | ${siteName}`
}

const transformPageData = (pageData: PageData, ctx: TransformPageContext) => {
    rewriteLanguageSwitch(pageData, ctx)
    applyChapterTitleTemplate(pageData, ctx)
}

export default defineConfig({
    ...shared,
    locales,
    transformHtml: enhanceSeo,
    transformPageData,
})

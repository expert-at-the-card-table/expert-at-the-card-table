import {existsSync} from 'node:fs'
import {resolve} from 'node:path'
import type {TransformContext} from 'vitepress'
import {ROOT_LOCALE, SITE_HOSTNAME, SITE_NAME, localeOf, prefix, stripLocalePrefix, type LocaleKey} from './locale.ts'

/** 中英文共用的高频相关人物（沿用英文原名） */
const PERSON_KEYWORDS = [
    'Darwin Ortiz',
    'Larry Jennings',
    'Ed Marlo',
    'Dai Vernon',
    'Si Stebbins',
    'Harry Lorayne',
    'Peter Kane',
    'Frank Garcia',
    'Stanley Collins',
    'Jon Racherbaumer',
    'Nate Leipzig',
    'John Carney',
    'Alton Sharpe',
    'Stephen Minch',
    'Phil Goldstein',
    'Jean Hugard',
    'Jacob Daley',
    'Martin Gardner',
]

/** 站点级关键词（与页面 frontmatter 的 keywords 合并，大小写不敏感去重；按语言取值，与部署形态无关） */
const GLOBAL_KEYWORDS: Record<LocaleKey, string[]> = {
    zh: [
        // 书名、作者与相关称呼
        '纸牌圣经',
        'Expert at the Card Table',
        'The Expert at the Card Table',
        'S.W. Erdnase',
        'Erdnase',
        '牌桌上的高手',
        'Erdnase 之谜',
        // 三大篇章与主题词
        '赌桌千术',
        '纸牌技巧',
        '纸牌魔术',
        '扑克牌',
        '扑克魔术',
        '纸牌手法',
        '魔术手法',
        '纸牌专业术语',
        '牌技',
        '扑克牌艺术',
        '千术',
        '千术揭秘',
        '老千',
        '出千',
        '职业赌徒',
        '赌博',
        '赌具',
        '赌桌',
        '赌王',
        '戒赌',
        '反赌',
        '反赌俱乐部',
        '纸牌魔术教学',
        '魔术教学',
        '免费魔术教学',
        '魔术教程',
        '手法教学',
        '纸牌戏法',
        // 核心手法与术语
        '假洗',
        '过手假洗',
        '不动洗牌法',
        '鸽尾式假洗',
        '假切',
        '假切牌',
        '花式假切',
        '花式洗牌',
        '花切',
        '花式切牌',
        '纸牌花切',
        'XCM',
        '发底牌',
        '底张发牌',
        '发二张',
        '移牌',
        '掌藏',
        '藏牌',
        '迫牌',
        '换牌',
        '变牌',
        '控牌',
        '剔牌洗牌',
        '特定牌叠洗牌',
        '过手洗牌',
        '鸽尾式洗牌',
        '完美洗牌',
        '印度洗牌法',
        '三公术',
        '赌徒三张',
        '墨西哥三公术',
        'C切',
        '洗牌',
        '切牌',
        '发牌',
        // 高频相关人物
        ...PERSON_KEYWORDS,
    ],
    en: [
        // 书名、副标题与作者
        'Expert at the Card Table',
        'The Expert at the Card Table',
        'EATCT',
        'Artifice, Ruse and Subterfuge at the Card Table',
        'A Treatise on the Science and Art of Manipulating Cards',
        'S.W. Erdnase',
        'Erdnase',
        'M. D. Smith',
        // 三大篇章与主题词
        'Card Table Artifice',
        'Legerdemain',
        'Card Tricks',
        'Technical Terms',
        'playing cards',
        'deck of cards',
        'sleight of hand',
        'Sleights',
        'card manipulation',
        'card handling',
        'card control',
        'card cheating',
        'cheating at cards',
        'card sharp',
        'card hustler',
        'card magic',
        'magic tutorial',
        'free magic tutorial',
        'card magic tutorial',
        'free card magic tutorial',
        'card tricks tutorial',
        'sleight of hand tutorial',
        'learn card magic',
        'learn sleight of hand',
        'cardistry',
        'card flourish',
        'XCM',
        'eXtreme Card Manipulation',
        'gamble',
        'gambling',
        'Shuffle',
        'Faro',
        'conjuring',
        'close-up magic',
        // 核心手法与术语
        'false shuffle',
        'blind shuffle',
        'Blind Shuffles',
        'false cut',
        'blind cut',
        'Blind Cuts',
        'blind riffle',
        'Blind Riffles',
        'riffle shuffle',
        'overhand shuffle',
        'Hindu shuffle',
        'faro shuffle',
        'false deal',
        'bottom dealing',
        'second dealing',
        'classic pass',
        'double lift',
        'palming',
        'forcing',
        'changes',
        'transformations',
        'shift',
        'shifts',
        'pass',
        'culling',
        'stocking',
        'Stock Shuffle',
        'Erdnase System of Stock Shuffling',
        'Fancy Blind Cuts',
        'Position for Shuffle',
        'skinning the hand',
        'Charlier Cut',
        'three-card monte',
        'Three Card Monte',
        'Mexican Three Card Monte',
        'jog',
        'break',
        'crimp',
        // 高频相关人物
        ...PERSON_KEYWORDS,
    ],
}

const LOCALE_TAGS: Record<LocaleKey, {htmlLang: string; hreflang: string; ogLocale: string}> = {
    zh: {htmlLang: 'zh-CN', hreflang: 'zh-Hans', ogLocale: 'zh_CN'},
    en: {htmlLang: 'en-US', hreflang: 'en-US', ogLocale: 'en_US'},
}

/** 语言对应的 PWA manifest（两份共享 id / scope / start_url，仅本地化名称与文案，避免被识别为两个应用） */
const MANIFEST: Record<LocaleKey, string> = {zh: '/manifest.zh.json', en: '/manifest.en.json'}

/** 语言对应的 iOS 主屏名称，与两份 manifest 的 short_name 对齐 */
const APPLE_TITLE: Record<LocaleKey, string> = {zh: '纸牌圣经', en: 'Expert at the Card Table'}

/** Book 结构化数据的公共字段（中英文指向同一原著） */
const BOOK_JSON_LD_BASE = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    author: {'@type': 'Person', name: 'S.W. Erdnase'},
    datePublished: '1902',
    isAccessibleForFree: true,
    image: `${SITE_HOSTNAME}/book.avif`,
    url: `${SITE_HOSTNAME}/`,
}

const BOOK_JSON_LD: Record<LocaleKey, Record<string, unknown>> = {
    zh: {...BOOK_JSON_LD_BASE, name: '纸牌圣经（Expert at the Card Table）', inLanguage: 'zh-CN'},
    en: {...BOOK_JSON_LD_BASE, name: 'Expert at the Card Table', inLanguage: 'en-US'},
}

/** 需要被本函数接管的 meta 标签（避免与 config.head 中的默认值重复输出） */
const MANAGED_META = [
    'keywords',
    'og:title',
    'og:description',
    'og:url',
    'og:type',
    'og:locale',
    'og:image',
    'og:site_name',
    'twitter:card',
    'twitter:title',
    'twitter:description',
]

const escapeAttr = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const toKeywords = (value: unknown): string[] => {
    if (!value) return []
    if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean)
    return String(value)
        .split(/[,，]/)
        .map((v) => v.trim())
        .filter(Boolean)
}

/** 大小写不敏感去重，保留首次出现的写法（页面 frontmatter 优先于站点级词表） */
const dedupe = (list: string[]) => {
    const seen = new Set<string>()
    return list.filter((item) => {
        if (!item) return false
        const key = item.toLowerCase()
        if (seen.has(key)) return false
        seen.add(key)
        return true
    })
}

/**
 * 由页面输出路径推出线上 URL。
 * root 语言 → '/'，另一语言 → '/en' 或 '/zh'（由 ./locale.ts 决定）
 */
const toUrl = (page: string, locale?: 'zh' | 'en') => {
    const target = locale ?? localeOf(page)
    let rest = stripLocalePrefix(page)
        .replace(/(^|\/)index\.md$/, '$1')
        .replace(/\.md$/, '')
    if (rest && !rest.startsWith('/')) rest = `/${rest}`
    if (!rest) rest = '/'
    return SITE_HOSTNAME + prefix(target) + rest
}

/** 某源文件在目标语言下是否存在对应译文（如 weixin/alipay 仅中文有） */
const hasTranslation = (srcDir: string, relativePath: string, target: LocaleKey): boolean => {
    const withoutLocale = stripLocalePrefix(relativePath)
    const candidate = target === ROOT_LOCALE ? withoutLocale : `${target}/${withoutLocale}`
    return existsSync(resolve(srcDir, candidate))
}

/** 统一补全每页的 SEO 元数据；config.head 中的同名标签会被替换，避免重复输出 */
export function enhanceSeo(code: string, _id: string, ctx: TransformContext): string {
    const {page, pageData, title, description} = ctx
    const locale = localeOf(page)
    const url = toUrl(page)
    const isHome = /(^|\/)index\.md$/.test(page)
    const isNotFound = Boolean(pageData.isNotFound)
    const altLocale: LocaleKey = locale === 'zh' ? 'en' : 'zh'
    const hasAlt = !isNotFound && hasTranslation(ctx.siteConfig.srcDir, String(pageData.relativePath ?? page), altLocale)

    const keywords = dedupe([
        ...toKeywords(pageData.frontmatter.keywords),
        ...GLOBAL_KEYWORDS[locale],
    ]).join(',')

    const tags: string[] = []
    tags.push(`<link rel="manifest" href="${MANIFEST[locale]}">`)
    tags.push(`<meta name="apple-mobile-web-app-title" content="${escapeAttr(APPLE_TITLE[locale])}">`)
    tags.push(`<script type="application/ld+json">${JSON.stringify(BOOK_JSON_LD[locale]).replace(/</g, '\\u003c')}</script>`)
    if (keywords) tags.push(`<meta name="keywords" content="${escapeAttr(keywords)}">`)
    if (!isNotFound) {
        tags.push(`<link rel="canonical" href="${escapeAttr(url)}">`)
        tags.push(`<meta property="og:url" content="${escapeAttr(url)}">`)
    }
    tags.push(`<meta property="og:type" content="${isHome || isNotFound ? 'website' : 'article'}">`)
    tags.push(`<meta property="og:locale" content="${LOCALE_TAGS[locale].ogLocale}">`)
    if (hasAlt) tags.push(`<meta property="og:locale:alternate" content="${LOCALE_TAGS[altLocale].ogLocale}">`)
    tags.push(`<meta property="og:site_name" content="${escapeAttr(SITE_NAME[locale])}">`)
    tags.push(`<meta property="og:title" content="${escapeAttr(title)}">`)
    tags.push(`<meta property="og:image" content="${SITE_HOSTNAME}/book.avif">`)
    if (description) {
        tags.push(`<meta property="og:description" content="${escapeAttr(description)}">`)
        tags.push(`<meta name="twitter:description" content="${escapeAttr(description)}">`)
    }
    tags.push(`<meta name="twitter:card" content="summary_large_image">`)
    tags.push(`<meta name="twitter:title" content="${escapeAttr(title)}">`)

    tags.push(`<meta http-equiv="content-language" content="${LOCALE_TAGS[locale].htmlLang}">`)
    if (!isNotFound) {
        tags.push(
            `<link rel="alternate" hreflang="${LOCALE_TAGS[locale].hreflang}" href="${escapeAttr(
                toUrl(page, locale)
            )}">`
        )
    }
    if (hasAlt) {
        tags.push(
            `<link rel="alternate" hreflang="${LOCALE_TAGS[altLocale].hreflang}" href="${escapeAttr(
                toUrl(page, altLocale)
            )}">`
        )
    }

    const managedPattern = new RegExp(
        `\\s*<meta(?:\\s[^>]*)?\\s(?:name|property)="(?:${MANAGED_META.join('|')})"[^>]*>`,
        'g'
    )

    return code
        .replace(managedPattern, '')
        .replace(/\s*<link\s+rel="manifest"[^>]*>/g, '')
        .replace('</head>', `\n    ${tags.join('\n    ')}\n  </head>`)
}

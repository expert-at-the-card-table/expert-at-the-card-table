import {writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import type {SiteConfig} from 'vitepress'
import {SITE_HOSTNAME} from './locale.ts'

/** 禁止抓取/训练的 AI 爬虫，保留 Googlebot / Bingbot / Baiduspider 等常规搜索引擎收录 */
const AI_CRAWLERS = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'anthropic-ai',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
    'PerplexityBot',
    'Perplexity-User',
    'Bytespider',
    'PangleBot',
    'Meta-ExternalAgent',
    'Meta-ExternalFetcher',
    'FacebookBot',
    'Amazonbot',
    'cohere-ai',
    'MistralAI-User',
    'AI2Bot',
    'Diffbot',
    'omgili',
    'YouBot',
    'DuckAssistBot',
    'Timpibot',
    'imagesiftbot',
]

/** 构建时生成 robots.txt：预览部署禁止索引，正式部署仅禁 AI 爬虫；域名随 SITE_HOSTNAME 变化 */
export const buildEnd: SiteConfig['buildEnd'] = (siteConfig) => {
    const branch = process.env.CF_PAGES_BRANCH
    const isPreview = Boolean(branch) && branch !== 'master' && branch !== 'main'
    const content = isPreview
        ? [
            '# Cloudflare Pages preview deployment - do not index',
            'User-agent: *',
            'Disallow: /',
            '',
        ].join('\n')
        : [
            '# Site compilation, translation and SVG illustrations: all rights reserved. No AI training use.',
            '# AI crawlers: disallow crawling and training use',
            ...AI_CRAWLERS.map((ua) => `User-agent: ${ua}`),
            'Disallow: /',
            '',
            'User-agent: *',
            'Allow: /',
            '',
            `Host: ${SITE_HOSTNAME}`,
            `Sitemap: ${SITE_HOSTNAME}/sitemap.xml`,
            '',
        ].join('\n')

    writeFileSync(resolve(siteConfig.outDir, 'robots.txt'), content, 'utf-8')
}

import {defineConfig} from 'vitepress'
import {rewrites, SITE_HOSTNAME} from './locale.ts'
import {buildEnd} from './robots.ts'

export const GITHUB_SOCIAL_LINK = {
    icon: 'github',
    link: 'https://github.com/expert-at-the-card-table/expert-at-the-card-table',
    ariaLabel: 'GitHub',
}

export const shared = defineConfig({
    title: 'Expert at the Card Table',
    description: "Artifice, ruse, and subterfuge at the card table : a treatise on the science and art of manipulating cards",
    // og:* 等逐页元数据统一由 seo.ts 的 enhanceSeo 注入，这里只放全站固定标签
    /* prettier-ignore */
    head: [
        ['link', {rel: 'icon', type: 'image/avif', href: '/book.avif'}],
        ['link', {rel: 'apple-touch-icon', href: '/book.avif'}],
        ['meta', {name: 'author', content: 'S.W. Erdnase'}],
        ['meta', {name: 'copyright', content: 'COPYRIGHT, 1902, BY S.W. ERDNASE'}],
        ['meta', {name: 'theme-color', content: '#22863A'}],
        ['meta', {name: 'color-scheme', content: 'light dark'}],
        ['meta', {name: 'applicable-device', content: 'pc,mobile'}],
        // 预览部署仍由 robots.ts 生成的 robots.txt（Disallow: /）禁止索引，其优先级高于本 meta
        ['meta', {name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1'}],
        ['meta', {name: 'apple-mobile-web-app-capable', content: 'yes'}],
        ['meta', {name: 'apple-mobile-web-app-status-bar-style', content: 'default'}],
        ['meta', {property: 'og:author', content: 'S.W. Erdnase'}],
    ],
    themeConfig: {
        logo: '/book.avif',
        outline: {
            level: 'deep',
        },
        footer: {
            copyright: `<a href="https://www.loc.gov/item/34011788/" target="_blank">Expert at the Card Table by S.W. Erdnase<br>COPYRIGHT, 1902, BY S.W. ERDNASE</a><br><img style="height: 20px;margin: 10px;" src="/S.W. Erdnase.svg"  alt="" />`
        },
        search: {
            provider: 'local',
            options: {
                detailedView: 'auto',
            }
        },
        externalLinkIcon: false,
    },
    srcExclude: ['README.md'],
    cleanUrls: true,
    rewrites,
    sitemap: {
        hostname: SITE_HOSTNAME,
    },
    buildEnd,
})

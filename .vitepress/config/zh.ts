import {defineConfig} from 'vitepress'
import {ROOT_LOCALE, SITE_NAME, zhPath} from './locale.ts'
import {GITHUB_SOCIAL_LINK} from './shared.ts'

const CardTableArtificeItems = [
    {text: '赌桌千术', link: zhPath('card-table-artifice/')},
    {text: '专业术语', link: zhPath('card-table-artifice/technical-terms')},
    {
        text: 'Erdnase 过手假洗系统',
        collapsed: false,
        items: [
            {
                text: '过手洗牌姿势',
                link: zhPath('card-table-artifice/erdnase-system-of-blind-shuffles/position-for-shuffle')
            },
            {text: '过手假洗', link: zhPath('card-table-artifice/erdnase-system-of-blind-shuffles/blind-shuffles')},
        ],
    },
    {
        text: 'Erdnase 桌面假洗、假切系统',
        collapsed: false,
        items: [
            {text: '桌面鸽尾式假洗', link: zhPath('card-table-artifice/blind-riffles')},
            {text: '假切', link: zhPath('card-table-artifice/blind-cuts')},
            {text: '花式假切', link: zhPath('card-table-artifice/fancy-blind-cuts')},
            {text: '单手花式切牌', link: zhPath('card-table-artifice/one-handed-fancy-true-cut')},
            {
                text: '指示切牌位置',
                link: zhPath('card-table-artifice/to-indicate-the-location-for-the-cut')
            },
        ],
    },
    {
        text: '发牌',
        collapsed: false,
        items: [
            {text: '发底牌', link: zhPath('card-table-artifice/bottom-dealing')},
            {text: '单手发顶牌、底牌', link: zhPath('card-table-artifice/top-and-bottom-dealing-with-one-hand')},
            {text: '发二张', link: zhPath('card-table-artifice/second-dealing')},
        ]

    },
    {
        text: '普通放置、定位与控牌手法',
        link: zhPath('card-table-artifice/ordinary-methods-of-stocking-locating-and-securing')
    },
    {text: '特定牌叠洗牌', link: zhPath('card-table-artifice/stock-shuffle')},
    {text: 'Erdnase 特定牌叠洗牌法', link: zhPath('card-table-artifice/erdnase-system-of-stock-shuffling')},
    {text: 'Erdnase 剔牌洗牌系统', link: zhPath('card-table-artifice/erdnase-system-of-cull-shuffling')},
    {text: 'Erdnase 掌藏体系', link: zhPath('card-table-artifice/erdnase-system-of-palming')},
    {
        text: '发牌时保持底牌掌藏',
        link: zhPath('card-table-artifice/to-maintain-the-bottom-palm-while-dealing')
    },
    {
        text: '发牌时保持切牌位置',
        link: zhPath('card-table-artifice/to-hold-the-location-of-cut-while-dealing')
    },
    {text: '移牌', link: zhPath('card-table-artifice/shifts')},
    {
        text: '交叉洗牌时确认顶牌并保留至牌底',
        link: zhPath('card-table-artifice/to-ascertain-the-top-cards-while-riffling-and-reserve-them-at-bottom')
    },
    {text: '持牌手势', link: zhPath('card-table-artifice/mode-of-holding-the-hand')},
    {text: '理牌', link: zhPath('card-table-artifice/skinning-the-hand')},
    {text: '没有搭档的玩家', link: zhPath('card-table-artifice/the-player-without-an-ally')},
    {text: '三公术', link: zhPath('card-table-artifice/three-card-monte')},
]

const LegerdemainItems = [
    {text: '纸牌技巧', link: zhPath('legerdemain/')},
    {text: '移牌', link: zhPath('legerdemain/shifts')},
    {
        text: '取得观众选牌的假洗（控牌）',
        link: zhPath('legerdemain/the-blind-shuffle-for-securing-selected-card')
    },
    {text: '迫牌', link: zhPath('legerdemain/forcing')},
    {text: '藏牌', link: zhPath('legerdemain/palming')},
    {text: '换牌', link: zhPath('legerdemain/changes')},
    {text: '双手变牌', link: zhPath('legerdemain/transformations-two-hands')},
    {text: '单手变牌', link: zhPath('legerdemain/transformations-one-hand')},
    {text: '保持整副牌序不变的假洗', link: zhPath('legerdemain/blind-shuffles-retaining-entire-order')},
    {
        text: '测出观众心中所想之牌的方法',
        link: zhPath('legerdemain/methods-for-determining-a-card-thought-of')
    },
    {text: '偷看观众选的牌', link: zhPath('legerdemain/to-get-sight-of-selected-card')},
    {text: '滑牌', link: zhPath('legerdemain/the-slide')},
    {
        text: '用于收尾的常用手法',
        link: zhPath('legerdemain/favorite-sleights-for-terminating-tricks')
    },
]

const CardTricksItems = [
    {text: '纸牌魔术', link: zhPath('card-tricks/')},
    {text: '专属小圈子（排他性牌组）', link: zhPath('card-tricks/the-exclusive-coterie')},
    {text: '探牌魔杖', link: zhPath('card-tricks/the-divining-rod')},
    {text: '无形飞牌', link: zhPath('card-tricks/the-invisible-flight')},
    {text: '预先排序牌叠的魔术', link: zhPath('card-tricks/the-prearranged-deck')},
    {text: '游走的牌', link: zhPath('card-tricks/the-traveling-cards')},
    {text: '十张牌的牌阵', link: zhPath('card-tricks/the-row-of-ten-cards')},
    {text: '杂耍般的四张 Jacks', link: zhPath('card-tricks/the-acrobatic-jacks')},
    {text: '读心术', link: zhPath('card-tricks/a-mind-reading-trick')},
    {text: '意念集中', link: zhPath('card-tricks/power-of-concentrated-thought')},
    {text: '控牌的至高境界', link: zhPath('card-tricks/the-acme-of-control')},
    {text: '牌与手帕', link: zhPath('card-tricks/the-card-and-handkerchief')},
    {text: '从牌顶与牌底双双出牌', link: zhPath('card-tricks/the-top-and-bottom-production')},
    {text: '三张Ace', link: zhPath('card-tricks/the-three-aces')},
    {text: '牌与帽子', link: zhPath('card-tricks/the-card-and-hat')},
]

export const zh = defineConfig({
    lang: 'zh-Hans',
    title: '纸牌圣经',
    titleTemplate: `:title | ${SITE_NAME.zh}`,
    description: '牌桌上的诡计、诈术与欺瞒 —— 论纸牌手法之科学与艺术',
    themeConfig: {
        outline: {
            level: 'deep',
            label: '目录'
        },
        nav: [
            {text: '首页', link: zhPath('')},
            {text: '前言', link: zhPath('preface')},
            {text: '简介', link: zhPath('introduction')},
            {
                text: '赌桌千术',
                items: CardTableArtificeItems,
                activeMatch: zhPath('card-table-artifice/'),
            },
            {
                text: '纸牌技巧',
                items: LegerdemainItems,
                activeMatch: zhPath('legerdemain/'),
            },
            {
                text: '纸牌魔术',
                items: CardTricksItems,
                activeMatch: zhPath('card-tricks/'),
            },
        ],
        sidebar: [
            {text: '首页', link: zhPath('')},
            {text: '前言', link: zhPath('preface')},
            {text: '简介', link: zhPath('introduction')},
            {
                text: '赌桌千术',
                collapsed: true,
                items: CardTableArtificeItems,
            },
            {
                text: '纸牌技巧',
                collapsed: true,
                items: LegerdemainItems
            },
            {
                text: '纸牌魔术',
                collapsed: true,
                items: CardTricksItems
            },
            {text: '相关参考', link: zhPath('references')},
        ],
        docFooter: {
            prev: '上一页',
            next: '下一页'
        },
        socialLinks: [
            GITHUB_SOCIAL_LINK,
        ],
        footer: {
            message: '仅限于魔术师和魔术爱好者学习参考使用',
        },
        darkModeSwitchLabel: '主题',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '回到顶部',
        langMenuLabel: '多语言',
        navMenuLabel: '主导航',
        mobileMenuLabel: '菜单',
        extraMenuLabel: '更多选项',
        skipToContentLabel: '跳转到正文',
        search: {
            options: {
                locales: {
                    [ROOT_LOCALE === 'zh' ? 'root' : 'zh']: {
                        translations: {
                            button: {
                                buttonText: '搜索本书',
                                buttonAriaLabel: '搜索本书内容'
                            },
                            modal: {
                                noResultsText: '无法找到相关结果',
                                resetButtonTitle: '清除查询条件',
                                footer: {
                                    selectText: '选择',
                                    navigateText: '切换',
                                    closeText: '关闭'
                                }
                            }
                        }
                    }
                }
            }
        },
    }
})

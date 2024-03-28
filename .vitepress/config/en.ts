import {defineConfig} from 'vitepress'
import {SITE_NAME, enPath} from './locale.ts'
import {GITHUB_SOCIAL_LINK} from './shared.ts'

const CardTableArtificeItems = [
    {text: 'Card Table Artifice', link: enPath('card-table-artifice/')},
    {text: 'Technical Terms', link: enPath('card-table-artifice/technical-terms')},
    {
        text: 'Erdnase System of Blind Shuffles',
        items: [
            {
                text: 'Position For Shuffle',
                link: enPath('card-table-artifice/erdnase-system-of-blind-shuffles/position-for-shuffle')
            },
            {text: 'Blind Shuffles', link: enPath('card-table-artifice/erdnase-system-of-blind-shuffles/blind-shuffles')},
        ],
    },
    {
        text: 'Erdnase System of Blind Riffles and Cuts',
        items: [
            {text: 'Blind Riffles', link: enPath('card-table-artifice/blind-riffles')},
            {text: 'Blind Cuts', link: enPath('card-table-artifice/blind-cuts')},
            {text: 'Fancy Blind Cuts', link: enPath('card-table-artifice/fancy-blind-cuts')},
            {text: 'One-Handed Fancy True Cut', link: enPath('card-table-artifice/one-handed-fancy-true-cut')},
            {
                text: 'To Indicate the Location for the Cut',
                link: enPath('card-table-artifice/to-indicate-the-location-for-the-cut')
            },
        ],
    },
    {text: 'Bottom Dealing', link: enPath('card-table-artifice/bottom-dealing')},
    {text: 'Top And Bottom Dealing With One Hand', link: enPath('card-table-artifice/top-and-bottom-dealing-with-one-hand')},
    {text: 'Second Dealing', link: enPath('card-table-artifice/second-dealing')},
    {
        text: 'Ordinary Methods Of Stocking, Locating And Securing',
        link: enPath('card-table-artifice/ordinary-methods-of-stocking-locating-and-securing')
    },
    {text: 'Stock Shuffle', link: enPath('card-table-artifice/stock-shuffle')},
    {text: 'Erdnase System of Stock Shuffling', link: enPath('card-table-artifice/erdnase-system-of-stock-shuffling')},
    {text: 'Erdnase System of Cull Shuffling', link: enPath('card-table-artifice/erdnase-system-of-cull-shuffling')},
    {text: 'Erdnase System of Palming', link: enPath('card-table-artifice/erdnase-system-of-palming')},
    {
        text: 'To Maintain the Bottom Palm While Dealing',
        link: enPath('card-table-artifice/to-maintain-the-bottom-palm-while-dealing')
    },
    {
        text: 'To Hold the Location of Cut While Dealing',
        link: enPath('card-table-artifice/to-hold-the-location-of-cut-while-dealing')
    },
    {text: 'Shifts', link: enPath('card-table-artifice/shifts')},
    {
        text: 'To Ascertain the Top Cards While Riffling and Reserve Them at Bottom',
        link: enPath('card-table-artifice/to-ascertain-the-top-cards-while-riffling-and-reserve-them-at-bottom')
    },
    {text: 'Mode of Holding the Hand', link: enPath('card-table-artifice/mode-of-holding-the-hand')},
    {text: 'Skinning the Hand', link: enPath('card-table-artifice/skinning-the-hand')},
    {text: 'The Player Without an Ally', link: enPath('card-table-artifice/the-player-without-an-ally')},
    {text: 'Three Card Monte', link: enPath('card-table-artifice/three-card-monte')},
]

const LegerdemainItems = [
    {text: 'Legerdemain', link: enPath('legerdemain/')},
    {text: 'Shifts', link: enPath('legerdemain/shifts')},
    {
        text: 'The Blind Shuffle for Securing Selected Card',
        link: enPath('legerdemain/the-blind-shuffle-for-securing-selected-card')
    },
    {text: 'Forcing', link: enPath('legerdemain/forcing')},
    {text: 'Palming', link: enPath('legerdemain/palming')},
    {text: 'Changes', link: enPath('legerdemain/changes')},
    {text: 'Transformations - Two Hands', link: enPath('legerdemain/transformations-two-hands')},
    {text: 'Transformations - One Hand', link: enPath('legerdemain/transformations-one-hand')},
    {text: 'Blind Shuffles, Retaining Entire Order', link: enPath('legerdemain/blind-shuffles-retaining-entire-order')},
    {text: 'Methods for Determining a Card Thought of', link: enPath('legerdemain/methods-for-determining-a-card-thought-of')},
    {text: 'To Get Sight of Selected Card', link: enPath('legerdemain/to-get-sight-of-selected-card')},
    {text: 'The Slide', link: enPath('legerdemain/the-slide')},
    {text: 'Favorite Sleights for Terminating Tricks', link: enPath('legerdemain/favorite-sleights-for-terminating-tricks')},
]

const CardTricksItems = [
    {text: 'Card Tricks', link: enPath('card-tricks/')},
    {text: 'The Exclusive Coterie', link: enPath('card-tricks/the-exclusive-coterie')},
    {text: 'The Divining Rod', link: enPath('card-tricks/the-divining-rod')},
    {text: 'The Invisible Flight', link: enPath('card-tricks/the-invisible-flight')},
    {text: 'The Prearranged Deck', link: enPath('card-tricks/the-prearranged-deck')},
    {text: 'The Traveling Cards', link: enPath('card-tricks/the-traveling-cards')},
    {text: 'The Row of Ten Cards', link: enPath('card-tricks/the-row-of-ten-cards')},
    {text: 'The Acrobatic Jacks', link: enPath('card-tricks/the-acrobatic-jacks')},
    {text: 'A Mind-Reading Trick', link: enPath('card-tricks/a-mind-reading-trick')},
    {text: 'Power of Concentrated Thought', link: enPath('card-tricks/power-of-concentrated-thought')},
    {text: 'The Acme of Control', link: enPath('card-tricks/the-acme-of-control')},
    {text: 'The Card and Handkerchief', link: enPath('card-tricks/the-card-and-handkerchief')},
    {text: 'The Top and Bottom Production', link: enPath('card-tricks/the-top-and-bottom-production')},
    {text: 'The Three Aces', link: enPath('card-tricks/the-three-aces')},
    {text: 'The Card and Hat', link: enPath('card-tricks/the-card-and-hat')},
]

export const en = defineConfig({
    lang: 'en-US',
    titleTemplate: `:title | ${SITE_NAME.en}`,
    description: 'Artifice, ruse, and subterfuge at the card table : a treatise on the science and art of manipulating cards',
    themeConfig: {
        socialLinks: [
            GITHUB_SOCIAL_LINK,
            {
                icon: 'kofi',
                link: 'https://ko-fi.com/noob_coder',
                ariaLabel: 'Buy me a coffee',
            },
            {
                icon: 'paypal',
                link: 'https://paypal.me/runoobcoder',
                ariaLabel: 'PayPal Donate',
            },
        ],
        nav: [
            {
                text: '<i class="acorn-acorn"></i>',
                items: [
                    {text: 'Home', link: enPath('')},
                    {text: 'Preface', link: enPath('preface')},
                    {text: 'Introduction', link: enPath('introduction')}
                ]
            },
            {
                text: 'Card Table Artifice',
                items: CardTableArtificeItems,
                activeMatch: enPath('card-table-artifice/'),
            },
            {
                text: 'Legerdemain',
                items: LegerdemainItems,
                activeMatch: enPath('legerdemain/'),
            },
            {
                text: 'Card Tricks',
                items: CardTricksItems,
                activeMatch: enPath('card-tricks/'),
            },
        ],

        sidebar: [
            {text: 'Home', link: enPath('')},
            {text: 'Preface', link: enPath('preface')},
            {text: 'Introduction', link: enPath('introduction')},
            {
                text: 'Card Table Artifice',
                collapsed: true,
                items: CardTableArtificeItems,
            },
            {
                text: 'Legerdemain',
                collapsed: true,
                items: LegerdemainItems
            },
            {
                text: 'Card Tricks',
                collapsed: true,
                items: CardTricksItems
            },
            {text: 'References', link: enPath('references')},
        ],

        footer: {
            message: 'STUDY AND REFERENCE FOR MAGICIANS AND ENTHUSIASTS ONLY',
        },
    }
})

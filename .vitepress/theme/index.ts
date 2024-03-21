// .vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import Layout from './Layout.vue'
import type {Theme} from 'vitepress'

const theme: Theme = {
    extends: DefaultTheme,
    Layout,
}

export default theme

/// <reference types="vitepress/client" />

declare module '*.vue' {
    import type {DefineComponent} from 'vue'
    const component: DefineComponent<{}, {}, any>
    export default component
}

interface Window {
    kofiWidgetOverlay?: {
        draw: (user: string, options: Record<string, string>) => void
    }
}

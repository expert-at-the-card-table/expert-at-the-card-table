<script setup lang="ts">
import {onContentUpdated} from 'vitepress'
import {onBeforeUnmount, onMounted} from 'vue'
import mediumZoom from 'medium-zoom'

let zoom: ReturnType<typeof mediumZoom> | undefined

const initZoom = () => {
    // 为所有图片增加缩放功能；复用实例，避免路由切换后重复绑定
    zoom ??= mediumZoom({background: 'var(--vp-c-bg)'})
    zoom.detach()
    zoom.attach('.main img')
}

onMounted(initZoom)
onContentUpdated(initZoom)
onBeforeUnmount(() => {
    zoom?.detach()
})
</script>

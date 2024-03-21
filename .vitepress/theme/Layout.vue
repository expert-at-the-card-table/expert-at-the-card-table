<script setup lang="ts">
import {onContentUpdated, useData} from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import {nextTick, onBeforeUnmount, onMounted, provide} from 'vue'
import mediumZoom from 'medium-zoom'
import OfficialWechatAccount from "./components/OfficialWechatAccount.vue";
import BuyMeACoffee from "./components/BuyMeACoffee.vue";
import KofiWidget from "./components/KofiWidget.vue";
import Appreciate from "./components/Appreciate.vue";
import copyright from './copyright'

const {isDark, lang} = useData()

const enableTransitions = () =>
    'startViewTransition' in document &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches

provide('toggle-appearance', async ({clientX: x, clientY: y}: MouseEvent) => {
  if (!enableTransitions()) {
    isDark.value = !isDark.value
    return
  }

  const clipPath = [
    `circle(0px at ${x}px ${y}px)`,
    `circle(${Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y)
    )}px at ${x}px ${y}px)`
  ]

  await document.startViewTransition(async () => {
    isDark.value = !isDark.value
    await nextTick()
  }).ready

  document.documentElement.animate(
      {clipPath: isDark.value ? clipPath.reverse() : clipPath},
      {
        duration: 300,
        easing: 'ease-in',
        pseudoElement: `::view-transition-${isDark.value ? 'old' : 'new'}(root)`
      }
  )
})

let zoom: ReturnType<typeof mediumZoom> | undefined

const initZoom = () => {
    // 为所有图片增加缩放功能；复用实例，避免路由切换后重复绑定
    zoom ??= mediumZoom({background: 'var(--vp-c-bg)'})
    zoom.detach()
    zoom.attach('.main img')
}

onMounted(() => {
    initZoom()
    copyright(lang.value)
})

onContentUpdated(() => {
    initZoom()
})

onBeforeUnmount(() => {
    zoom?.detach()
})

</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-screen-content-after>
      <OfficialWechatAccount v-if="lang.startsWith('zh')"/>
      <BuyMeACoffee v-else/>
    </template>
    <template #sidebar-nav-after>
      <Appreciate v-if="lang.startsWith('zh')"/>
      <BuyMeACoffee v-else class="small-screen-only"/>
      <OfficialWechatAccount v-if="lang.startsWith('zh')" class="small-screen-only"/>
    </template>
    <template #aside-bottom>
      <OfficialWechatAccount v-if="lang.startsWith('zh')"/>
      <BuyMeACoffee v-else/>
    </template>
  </DefaultTheme.Layout>
  <KofiWidget/>
</template>

<style>
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

::view-transition-old(root),
.dark::view-transition-new(root) {
  z-index: 1;
}

::view-transition-new(root),
.dark::view-transition-old(root) {
  z-index: 9999;
}

.VPSwitchAppearance {
  width: 22px !important;
}

.VPSwitchAppearance .check {
  transform: none !important;
}

@media (min-width: 960px) {
  .small-screen-only {
    display: none !important;
  }
}
</style>

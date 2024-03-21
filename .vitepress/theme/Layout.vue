<script setup lang="ts">
import {useData} from 'vitepress'
import {onMounted} from 'vue'
import AppearanceToggleTransition from './components/AppearanceToggleTransition.vue'
import ImageZoom from './components/ImageZoom.vue'
import OfficialWechatAccount from "./components/OfficialWechatAccount.vue";
import BuyMeACoffee from "./components/BuyMeACoffee.vue";
import KofiWidget from "./components/KofiWidget.vue";
import Appreciate from "./components/Appreciate.vue";
import copyright from './copyright'

const {lang} = useData()

onMounted(() => {
    copyright(lang.value)
})
</script>

<template>
  <AppearanceToggleTransition>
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
  </AppearanceToggleTransition>
  <ImageZoom/>
  <KofiWidget/>
</template>

<style>
@media (min-width: 960px) {
  .small-screen-only {
    display: none !important;
  }
}
</style>

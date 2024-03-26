<script setup lang="ts">
import {VPImage} from 'vitepress/theme-without-fonts'

const wechatImg = {
  dark: '/wechat/qrcode-white.png',
  light: '/wechat/qrcode.png',
}

</script>

<template>
  <div class="official-wechat-account">
    <VPImage :image=wechatImg alt="官网微信公众号"></VPImage>
  </div>
</template>

<style scoped>
.official-wechat-account {
  width: 100%;
}
</style>

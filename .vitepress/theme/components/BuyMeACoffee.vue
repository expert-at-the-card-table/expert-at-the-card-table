<script setup lang="ts">
import {VPImage} from 'vitepress/theme-without-fonts'

const links = [
  {href: 'https://ko-fi.com/noob_coder', src: '/kofi6.webp', alt: 'Buy me a coffee'},
  {href: 'https://paypal.me/runoobcoder', src: '/paypal-donate-button.avif', alt: 'PayPal Donate'},
]
</script>

<template>
  <div class="buy-me-a-coffee">
    <a v-for="link in links" :key="link.href" :href="link.href" target="_blank" rel="noopener noreferrer">
      <VPImage :image="link.src" :alt="link.alt"></VPImage>
    </a>
  </div>
</template>

<style scoped>
.buy-me-a-coffee {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin: 8px 0;
}

.buy-me-a-coffee a {
  display: block;
  width: 100%;
}

.buy-me-a-coffee :deep(img) {
  display: block;
  width: 100%;
}
</style>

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
  position: relative;
  display: block;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  transition: filter 0.3s ease;
}

.buy-me-a-coffee a:first-child {
  border-radius: 999px;
}

.buy-me-a-coffee a::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg,
    transparent 25%,
    rgb(255 255 255 / 45%) 50%,
    transparent 75%);
  transform: translateX(-140%) skewX(-18deg);
  pointer-events: none;
}

.buy-me-a-coffee :deep(img) {
  display: block;
  width: 100%;
}

.buy-me-a-coffee a:hover,
.buy-me-a-coffee a:focus-visible {
  filter: brightness(1.06);
}

.buy-me-a-coffee a:hover::after,
.buy-me-a-coffee a:focus-visible::after {
  animation: bmac-shine 0.8s ease-out;
}

@keyframes bmac-shine {
  100% {
    transform: translateX(140%) skewX(-18deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .buy-me-a-coffee a,
  .buy-me-a-coffee a::after {
    transition: none;
    animation: none;
  }
}
</style>

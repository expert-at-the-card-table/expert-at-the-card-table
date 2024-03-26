<script setup lang="ts">
import {useData} from 'vitepress'
import {onBeforeUnmount, onMounted, watch} from 'vue'

const {lang} = useData()
const SCRIPT_ID = 'kofi-overlay-widget'
const SCRIPT_SRC = 'https://storage.ko-fi.com/cdn/scripts/overlay-widget.js'
const DESKTOP_QUERY = '(min-width: 960px)'

let mediaQuery: MediaQueryList | undefined
let injectedNodes: ChildNode[] = []
let loaded = false

const isVisible = () => lang.value.startsWith('en') && (mediaQuery?.matches ?? false)

const brandColor = () => getComputedStyle(document.documentElement).getPropertyValue('--vp-c-brand-1').trim()

const setVisible = (visible: boolean) => {
  injectedNodes.forEach((node) => {
    if (node instanceof HTMLElement) node.style.display = visible ? '' : 'none'
  })
}

const cleanup = () => {
  injectedNodes.forEach((node) => node.parentNode?.removeChild(node))
  injectedNodes = []
  document.getElementById(SCRIPT_ID)?.remove()
  document.getElementById('kofiWidgetOverlay')?.remove()
  delete window.kofiWidgetOverlay
  loaded = false
}

const captureInjected = (before: Set<ChildNode>) => {
  const added = Array.from(document.body.childNodes).filter((node) => !before.has(node))
  injectedNodes = Array.from(new Set([...injectedNodes, ...added]))
}

const sync = () => {
  if (typeof document === 'undefined') return
  if (loaded) {
    setVisible(isVisible())
    return
  }
  if (!isVisible()) return

  const before = new Set(Array.from(document.body.childNodes))
  const script = document.createElement('script')
  script.id = SCRIPT_ID
  script.src = SCRIPT_SRC
  script.onload = () => {
    window.kofiWidgetOverlay?.draw('noob_coder', {
      'type': 'floating-chat',
      'floating-chat.donateButton.text': 'Support Us',
      'floating-chat.donateButton.background-color': brandColor(),
      'floating-chat.donateButton.text-color': '#fff',
    })
    captureInjected(before)
    requestAnimationFrame(() => {
      captureInjected(before)
      setVisible(isVisible())
    })
  }
  document.body.appendChild(script)
  loaded = true
}

onMounted(() => {
  mediaQuery = window.matchMedia(DESKTOP_QUERY)
  mediaQuery.addEventListener('change', sync)
  sync()
})
watch(lang, sync)
onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', sync)
  cleanup()
})
</script>

<template></template>

<script setup lang="ts">
import SiteHeader from '../components/site/SiteHeader.vue'
import SiteFooter from '../components/site/SiteFooter.vue'
import CustomCursor from '../components/site/CustomCursor.vue'
import { useSmoothScroll } from '../composables/useSmoothScroll'

useSmoothScroll()
</script>

<template>
  <div class="site-shell">
    <CustomCursor />
    <SiteHeader />
    <main class="site-main">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>

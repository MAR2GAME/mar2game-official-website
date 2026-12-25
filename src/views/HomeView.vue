<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import HeroSection from '../components/site/HeroSection.vue'
import PublishingSection from '../components/site/PublishingSection.vue'
import GamesSection from '../components/site/GamesSection.vue'
import AboutSection from '../components/site/AboutSection.vue'

useReveal()
</script>

<template>
  <div class="home-view">
    <HeroSection />
    <PublishingSection />
    <GamesSection />
    <AboutSection />
  </div>
</template>

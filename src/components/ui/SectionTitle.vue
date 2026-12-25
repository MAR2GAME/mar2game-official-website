<script setup lang="ts">
defineProps<{ eyebrow?: string; title: string }>()
</script>

<template>
  <div class="section-title" data-reveal>
    <p v-if="eyebrow" class="section-title__eyebrow">{{ eyebrow }}</p>
    <h2 class="section-heading">{{ title }}</h2>
  </div>
</template>

<style scoped>
.section-title__eyebrow {
  margin: 0 0 1.25rem;
  color: var(--color-faint);
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
</style>

<script setup lang="ts">
import type { Game } from '../../content/games'

defineProps<{ game: Game; revealDelay?: number }>()
</script>

<template>
  <article class="game-card">
    <div class="game-card__image-wrap">
      <img class="game-card__image" :src="game.image" :alt="game.title" loading="lazy" />
    </div>
    <h3 data-reveal="from-left-top" :style="{ '--reveal-delay': `${revealDelay ?? 0}ms` }">{{ game.title }}</h3>
    <p data-reveal="from-left-top" :style="{ '--reveal-delay': `${revealDelay ?? 0}ms` }">{{ game.description }}</p>
  </article>
</template>

<style scoped>
.game-card {
  display: grid;
  align-content: start;
  gap: 1.15rem;
}

.game-card__image-wrap {
  overflow: hidden;
  aspect-ratio: 1.35;
  background: #1d1e23;
}

.game-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms var(--ease-out);
}

.game-card:hover .game-card__image {
  transform: scale(1.06);
}

.game-card h3 {
  margin: 0;
  font-size: clamp(1.25rem, 1.65vw, 1.75rem);
  font-weight: 500;
  letter-spacing: -0.04em;
}

.game-card p {
  max-width: 29rem;
  margin: 0;
  color: var(--color-muted);
  font-size: clamp(1rem, 1.05vw, 1.2rem);
  line-height: 1.45;
}
</style>

<script setup lang="ts">
import { homeContent } from '../../content/home'
import { featuredGames, moreGames } from '../../content/games'
import GameCard from './GameCard.vue'
</script>

<template>
  <section id="games-hint" class="games section">
    <div class="games__container">
      <div class="games__intro">
        <h2 class="section-heading" data-reveal="from-left-top">{{ homeContent.gamesTitle }}</h2>
        <p class="section-copy" data-reveal="from-left-top" style="--reveal-delay: 120ms">{{ homeContent.gamesDescription }}</p>
      </div>

      <div class="games__grid">
        <GameCard
          v-for="(game, index) in featuredGames"
          :key="game.title"
          :game="game"
          :reveal-delay="index * 90"
        />
      </div>
    </div>

    <h2 class="more-games-title" data-reveal>More Game</h2>

    <div class="marquee" aria-label="More Mar2game titles">
      <div class="marquee__track">
        <span v-for="(item, index) in [...moreGames, ...moreGames]" :key="`${item}-${index}`">{{ item }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.games {
  background: #000;
}

.games__intro {
  max-width: none;
  text-align: center;
}

.games__intro .section-heading {
  font-size: clamp(3.2rem, 5.8vw, 5.8rem);
}

.games__intro .section-copy {
  width: 100%;
  max-width: none;
  margin-inline: auto;
  margin-top: 0.65rem;
  font-size: clamp(1.05rem, 1.8vw, 1.65rem);
}

.games__grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: clamp(1.25rem, 1.3vw, 1.5rem);
  margin-top: clamp(1.5rem, 1.6vw, 2rem);
}

.games__container {
  width: min(80vw, 1600px);
  max-width: none;
  margin-inline: auto;
}

.marquee {
  overflow: hidden;
  margin-top: 1.5rem;
}

.marquee__track {
  display: flex;
  width: max-content;
  gap: 3rem;
  padding: 0.85rem 0 1.25rem;
  animation: marquee 32s linear infinite;
  will-change: transform;
}

.marquee__track:hover {
  animation-play-state: paused;
}

.marquee span {
  color: var(--color-white);
  font-size: clamp(2rem, 3.2vw, 4rem);
  font-weight: 500;
  letter-spacing: -0.06em;
}

.more-games-title {
  margin: 2rem 0 0;
  text-align: center;
  font-size: clamp(1.75rem, 2.2vw, 2.5rem);
  font-weight: 600;
}

@media (max-width: 850px) {
  .games__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .games__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation-play-state: paused;
  }
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}
</style>

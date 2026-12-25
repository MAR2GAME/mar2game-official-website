<script setup lang="ts">
import { homeContent } from '../../content/home'
import { heroIcons } from '../../content/games'

function getAlt(index: number) {
  return `Mar2game game icon ${index + 1}`
}
</script>

<template>
  <section class="hero section" data-reveal-trigger>
    <div class="hero__inner container">
      <div class="hero__copy">
        <h1 data-reveal>{{ homeContent.heroTitle }}</h1>
        <p data-reveal>{{ homeContent.heroSubtitle }}</p>
      </div>
      <div class="hero__icons" aria-label="Featured Mar2game titles">
        <img
          v-for="(icon, index) in heroIcons"
          :key="icon"
          :src="icon"
          :alt="getAlt(index)"
          data-reveal
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100svh;
  padding-top: clamp(11rem, 10vw, 13rem);
  padding-bottom: clamp(4rem, 9vw, 8rem);
}

.hero__inner {
  display: grid;
  justify-items: center;
  gap: clamp(3rem, 7vw, 6rem);
  width: min(80vw, 1600px);
  max-width: none;
}

.hero__copy {
  max-width: 980px;
  text-align: center;
}

.hero h1 {
  margin: 0 auto;
  font-size: clamp(3.2rem, 5.8vw, 5.8rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
}

.hero p {
  max-width: 60vw;
  margin: 1rem auto 0;
  color: var(--color-muted);
  font-size: clamp(1.05rem, 1.8vw, 1.65rem);
  line-height: 1.25;
}

.hero__icons {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 262px));
  gap: 11px;
  width: fit-content;
  max-width: 100%;
  justify-content: center;
}

.hero__icons img {
  aspect-ratio: 1;
  width: 100%;
  max-width: 262px;
  justify-self: center;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.2);
  transition: transform 450ms var(--ease-out);
}

.hero__icons img:hover {
  transform: translateY(-0.45rem) scale(1.04);
}

@media (max-width: 700px) {
  .hero {
    min-height: auto;
    padding-top: 7.6rem;
  }

  .hero__inner {
    width: min(calc(100% - 2rem), 620px);
  }

  .hero__icons {
    grid-template-columns: repeat(2, minmax(100px, 1fr));
    width: min(100%, 310px);
  }

  .hero h1 {
    max-width: 470px;
  }

  .hero p {
    max-width: 430px;
    margin-top: 1.8rem;
  }
}
</style>

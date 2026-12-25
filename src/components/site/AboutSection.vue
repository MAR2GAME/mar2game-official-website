<script setup lang="ts">
import { homeContent } from '../../content/home'
</script>

<template>
  <section id="about-hint" class="about section" data-reveal-trigger>
    <div class="about__grid container">
      <div>
        <h2 class="section-heading" data-reveal="from-left-top">{{ homeContent.aboutTitle }}</h2>
        <p class="section-copy" data-reveal="from-left-top" style="--reveal-delay: 140ms">{{ homeContent.aboutDescription }}</p>
      </div>
      <div class="about__mark">
        <img src="/assets/images/cropped-cropped-cropped-cropped-mar2game-2-1.jpeg" alt="Mar2game logo" loading="lazy" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  min-height: 32rem;
  background: #000;
}

.about__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  width: min(80vw, 1600px);
  max-width: none;
}

.about .section-heading {
  font-size: 7rem;
}

.about .section-copy {
  font-size: 1.625rem;
}

.about__mark {
  width: 100%;
  max-width: 681px;
  justify-self: center;
}

.about__mark img {
  width: 100%;
  aspect-ratio: 681 / 643;
  object-fit: contain;
}

@media (max-width: 750px) {
  .about__grid {
    grid-template-columns: 1fr;
  }

  .about .section-heading {
    font-size: 2.8rem;
  }

  .about .section-copy {
    font-size: 1.2rem;
  }

  .about__mark {
    width: min(100%, 681px);
  }
}
</style>

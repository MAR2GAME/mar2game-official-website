<script setup lang="ts">
import { homeContent } from '../../content/home'
import MetricItem from '../ui/MetricItem.vue'
</script>

<template>
  <section id="Publishing-hint" class="publishing section">
    <video class="publishing__video" autoplay muted loop playsinline preload="metadata" poster="/assets/images/ce3111f9-1675-47ff-b7d6-d2a76b99da3a-1-edited-1024x576.jpeg">
      <source src="/assets/videos/background.mp4" type="video/mp4" />
    </video>
    <div class="publishing__shade"></div>
    <div class="publishing__content">
      <div class="publishing__intro" data-reveal="from-top">
        <h2 class="section-heading">{{ homeContent.publishingTitle }}</h2>
        <p class="section-copy">{{ homeContent.publishingDescription }}</p>
      </div>
      <div class="metrics">
        <MetricItem
          v-for="(metric, index) in homeContent.metrics"
          :key="metric.label"
          v-bind="metric"
          data-reveal
          :style="{ '--reveal-delay': `${index * 120}ms` }"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.publishing {
  min-height: 100svh;
  padding: 0;
  overflow: hidden;
  isolation: isolate;
  background: #101010 url('/assets/images/ce3111f9-1675-47ff-b7d6-d2a76b99da3a-1-edited-1024x576.jpeg') center / cover no-repeat;
}

.publishing__video,
.publishing__shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.publishing__video {
  z-index: 0;
  object-fit: cover;
  filter: none;
  transform: none;
}

.publishing__shade {
  z-index: 1;
  background: transparent;
}

.publishing__content {
  position: relative;
  z-index: 2;
  width: min(80vw, 1600px);
  min-height: 100svh;
  margin-inline: auto;
  padding-bottom: clamp(5rem, 10vh, 8rem);
}

.publishing__intro {
  padding-top: 30vh;
  text-align: center;
}

.publishing__intro .section-heading {
  font-family: var(--font-display);
  font-size: 7rem;
  font-weight: 600;
  letter-spacing: normal;
  line-height: 1;
}

.publishing__intro .section-copy {
  width: 100%;
  max-width: none;
  margin: 24px 0 0;
  color: #9c9c9c;
  font-family: var(--font-body);
  font-size: 26px;
  font-weight: 400;
  line-height: normal;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  width: 100vw;
  margin-left: calc((100% - 100vw) / 2);
  margin-top: 55px;
}

@media (max-width: 768px) {
  .publishing__content {
    width: min(calc(100% - 2rem), 620px);
  }

  .publishing__intro {
    padding-top: 8rem;
    text-align: left;
  }

  .publishing__intro .section-heading {
    font-size: 2.8rem;
  }

  .publishing__intro .section-copy {
    width: auto;
    margin-top: 24px;
    font-size: 26px;
  }

  .metrics {
    grid-template-columns: 1fr;
    width: 100%;
    margin-left: 0;
    margin-top: 55px;
  }
}

@media (min-width: 769px) {
  .publishing__intro .section-heading {
    white-space: nowrap;
  }
}
</style>

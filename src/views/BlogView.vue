<script setup lang="ts">
import { onMounted } from 'vue'
import { blogContent } from '../content/blog'

onMounted(() => {
  document.title = 'Mar2game'
})
</script>

<template>
  <section class="blog-page">
    <div class="blog-page__overlay" aria-hidden="true"></div>
    <div class="blog-page__inner">
      <h1 class="section-heading">{{ blogContent.title }}</h1>
      <p class="section-copy">{{ blogContent.intro }}</p>
    </div>
  </section>
</template>

<style scoped>
.blog-page {
  position: relative;
  display: grid;
  align-items: center;
  width: min(84vw, 1600px);
  min-height: 100svh;
  margin: 15.5rem auto 0;
  overflow: hidden;
  isolation: isolate;
  background: #1b1b1b url('https://s.w.org/images/core/5.8/art-01.jpg') center / cover no-repeat;
  background-attachment: fixed;
}

.blog-page__inner {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 2rem 1.5rem 4rem;
  color: var(--color-white);
}

.blog-page__overlay {
  position: absolute;
  z-index: 0;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
}

.blog-page h1 {
  margin: 0;
  font-size: 3rem;
  font-weight: 600;
  line-height: 1.2;
}

.blog-page .section-copy {
  max-width: 60%;
  margin: 2rem 0 0;
  color: var(--color-white);
  font-size: 1.625rem;
  line-height: 1.45;
}

@media (prefers-reduced-motion: reduce) {
  .blog-page {
    background-attachment: scroll;
  }
}

@media (max-width: 700px) {
  .blog-page {
    width: calc(100% - 2rem);
    margin-top: 8rem;
  }

  .blog-page__inner {
    padding: 2rem 1rem 3rem;
  }

  .blog-page h1 {
    font-size: 2.8rem;
  }

  .blog-page .section-copy {
    max-width: none;
    font-size: 1.2rem;
  }
}
</style>

<template>
  <section class="not-found section">
    <div class="container">
      <p class="not-found__code">404</p>
      <h1 class="section-heading">Page not found</h1>
      <a class="not-found__back" href="/">Return home</a>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  min-height: 78svh;
  padding-top: 12rem;
}

.not-found__code {
  margin: 0 0 1.5rem;
  color: var(--color-muted);
  font-size: 0.8rem;
  letter-spacing: 0.2em;
}

.not-found__back {
  display: inline-flex;
  margin-top: 3rem;
  padding: 0.85rem 1.25rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-pill);
}
</style>

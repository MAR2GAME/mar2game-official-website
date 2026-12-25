<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <img class="site-footer__brand" src="/assets/images/cropped-cropped-cropped-cropped-mar2game-2-1.jpeg" alt="Mar2game" loading="lazy" />
      <div class="site-footer__contact">
        <span>Find Us</span>
        <a class="mail-link" href="mailto:AM@mar2game.com" aria-label="Email Mar2game">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2Zm0 2v.4l8 5.7 8-5.7V7H4Zm16 10V9.85l-7.42 5.29a1 1 0 0 1-1.16 0L4 9.85V17h16Z" /></svg>
        </a>
      </div>
      <div class="site-footer__meta">Copyright © 2025 Mar2game</div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 3.4rem 0 3rem;
  background: #0d0d0d;
}

.site-footer__inner {
  display: grid;
  justify-items: center;
  gap: 1.25rem;
  text-align: center;
}

.site-footer__brand {
  width: 7.5rem;
  height: auto;
}

.site-footer__contact {
  display: grid;
  gap: 0.75rem;
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 1.625rem;
  font-weight: 600;
  line-height: 1.2;
}

.site-footer__contact a {
  color: var(--color-white);
}

.mail-link {
  display: grid;
  place-items: center;
  width: 2.375rem;
  height: 2.375rem;
  margin-inline: auto;
  border-radius: 50%;
  background: #3962e3;
}

.mail-link svg {
  width: 1.4rem;
  height: 1.4rem;
  fill: #fff;
}

.site-footer__meta {
  color: var(--color-white);
  font-family: var(--font-display);
  font-size: 1.625rem;
  font-weight: 600;
  line-height: 1.2;
}
</style>

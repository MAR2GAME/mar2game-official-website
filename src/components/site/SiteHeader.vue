<script setup lang="ts">
import { onUnmounted } from 'vue'
import { useMenu } from '../../composables/useMenu'

const { isOpen, toggleMenu, closeMenu } = useMenu()

const links = [
  { label: 'Home', to: '/' },
  { label: 'Publishing', to: '/#Publishing-hint' },
  { label: 'Games', to: '/#games-hint' },
  { label: 'Blog', to: '/index.php/380-2/' },
  { label: 'About', to: '/#about-hint' }
]

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) closeMenu()
}

window.addEventListener('keydown', handleKeydown)
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <header class="site-header">
    <nav class="desktop-nav" aria-label="Main navigation">
      <a v-for="link in links" :key="link.label" :href="link.to">{{ link.label }}</a>
    </nav>
    <button
      class="menu-toggle"
      type="button"
      :aria-expanded="isOpen"
      aria-controls="site-navigation"
      aria-label="Toggle navigation"
      @click="toggleMenu"
    >
      <span></span><span></span><span></span>
    </button>

    <Transition name="menu-fade">
      <div v-if="isOpen" id="site-navigation" class="menu-panel" role="dialog" aria-modal="true">
        <button class="menu-close" type="button" aria-label="Close navigation" @click="closeMenu">×</button>
        <nav aria-label="Main navigation">
          <a v-for="link in links" :key="link.label" :href="link.to" @click="closeMenu">{{ link.label }}</a>
        </nav>
        <div class="menu-panel__footer">Happiness the World™</div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: absolute;
  z-index: 20;
  top: 0;
  left: 0;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  width: 100%;
  padding: clamp(4.5rem, 4vw, 5rem) 1rem 0;
  pointer-events: none;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: clamp(2rem, 3.1vw, 3.75rem);
  pointer-events: auto;
}

.desktop-nav a {
  color: var(--color-muted);
  font-size: clamp(1.1rem, 1.55vw, 1.7rem);
  line-height: 1;
  transition: color 220ms ease;
}

.desktop-nav a:hover {
  color: var(--color-white);
}

.menu-toggle,
.menu-close {
  border: 0;
  background: transparent;
  cursor: pointer;
  pointer-events: auto;
}

.menu-toggle {
  display: grid;
  gap: 0.45rem;
  width: 3rem;
  padding: 0.4rem;
  margin-left: clamp(2rem, 3.5vw, 4.5rem);
}

.menu-toggle span {
  display: block;
  height: 3px;
  background: var(--color-white);
}

.menu-panel {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(6rem, 14vw, 9rem) clamp(1.5rem, 6vw, 6rem) 2rem;
  background: #07080a;
  pointer-events: auto;
}

.menu-close {
  position: absolute;
  top: 1.7rem;
  right: clamp(1.25rem, 4vw, 3.5rem);
  font-size: 3rem;
  line-height: 1;
}

.menu-panel nav {
  display: grid;
  gap: 0.15rem;
}

.menu-panel nav a {
  width: fit-content;
  font-size: clamp(3rem, 9vw, 8rem);
  font-weight: 500;
  letter-spacing: -0.07em;
  line-height: 0.98;
}

.menu-panel nav a:hover {
  color: var(--color-muted);
}

.menu-panel__footer {
  color: var(--color-muted);
  font-size: 0.95rem;
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 250ms ease;
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}

@media (max-width: 700px) {
  .site-header {
    padding: 1.25rem 1.25rem 0;
  }

  .desktop-nav {
    display: none;
  }

  .menu-toggle {
    margin-left: 0;
  }
}
</style>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useMenu } from '../../composables/useMenu'

const { isOpen, toggleMenu, closeMenu } = useMenu()
const menuRef = ref<HTMLElement | null>(null)
const toggleRef = ref<HTMLButtonElement | null>(null)

const links = [
  { label: 'Home', to: '/' },
  { label: 'Publishing', to: '/#Publishing-hint' },
  { label: 'Games', to: '/#games-hint' },
  { label: 'Blog', to: '/index.php/380-2/' },
  { label: 'About', to: '/#about-hint' }
]

function handleKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !isOpen.value) return
  closeMenu()
  toggleRef.value?.focus({ preventScroll: true })
}

function closeIfOutside(event: Event) {
  if (isOpen.value && event.target instanceof Node && !menuRef.value?.contains(event.target)) {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('pointerdown', closeIfOutside)
  window.addEventListener('focusin', closeIfOutside)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('pointerdown', closeIfOutside)
  window.removeEventListener('focusin', closeIfOutside)
})
</script>

<template>
  <header class="site-header">
    <nav class="desktop-nav" aria-label="Main navigation">
      <a v-for="link in links" :key="link.label" :href="link.to">{{ link.label }}</a>
    </nav>
    <div ref="menuRef" class="menu">
      <button
        ref="toggleRef"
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
        <nav v-show="isOpen" id="site-navigation" class="menu-panel" aria-label="Main navigation">
          <a v-for="link in links" :key="link.label" :href="link.to" @click="closeMenu">{{ link.label }}</a>
        </nav>
      </Transition>
    </div>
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

.menu {
  position: relative;
  margin-left: clamp(2rem, 3.5vw, 4.5rem);
  pointer-events: auto;
}

.menu-toggle {
  display: grid;
  gap: 0.45rem;
  width: 3rem;
  padding: 0.4rem;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.menu-toggle span {
  display: block;
  height: 3px;
  background: var(--color-white);
}

.menu-panel {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 1rem;
  width: min(11.5rem, calc(100vw - 2.5rem));
  max-height: 70vh;
  overflow-y: auto;
  padding: 0.5rem 0 0.75rem;
  border-radius: 10px;
  background: var(--color-white);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  color: #000;
  font: 400 1rem/1.5 'Microsoft YaHei', system-ui, sans-serif;
  text-align: left;
}

.menu-panel a {
  display: block;
  padding: 0.75rem 1.625rem 0.75rem 1rem;
}

.menu-panel a:hover,
.menu-panel a:focus-visible {
  background: #f2f4f7;
}

.menu-panel a:focus-visible {
  outline-color: currentColor;
  outline-offset: -2px;
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 250ms ease, transform 300ms var(--ease-out);
  transform-origin: top right;
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem) scale(0.98);
}

@media (max-width: 700px) {
  .site-header {
    padding: 1.25rem 1.25rem 0;
  }

  .desktop-nav {
    display: none;
  }

  .menu {
    margin-left: 0;
  }
}
</style>

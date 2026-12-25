<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const ring = ref<HTMLElement | null>(null)
const dot = ref<HTMLElement | null>(null)

let frame = 0
let active = false
let enabled = false
let pointerX = 0
let pointerY = 0
let ringX = 0
let ringY = 0
let dotX = 0
let dotY = 0

function move(event: MouseEvent) {
  pointerX = event.clientX
  pointerY = event.clientY
}

function setActive(event: MouseEvent) {
  active = Boolean((event.target as HTMLElement | null)?.closest('a, button, [role="button"]'))
}

function render() {
  if (!enabled) return
  ringX += (pointerX - ringX) * 0.12
  ringY += (pointerY - ringY) * 0.12
  dotX += (pointerX - dotX) * 0.28
  dotY += (pointerY - dotY) * 0.28

  if (ring.value) {
    ring.value.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${active ? 1.45 : 1})`
  }
  if (dot.value) {
    dot.value.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) scale(${active ? 0.6 : 1})`
  }
  frame = requestAnimationFrame(render)
}

onMounted(() => {
  enabled = window.matchMedia('(min-width: 760px) and (prefers-reduced-motion: no-preference)').matches
  if (!enabled) return
  window.addEventListener('mousemove', move, { passive: true })
  document.addEventListener('mouseover', setActive, { passive: true })
  frame = requestAnimationFrame(render)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', move)
  document.removeEventListener('mouseover', setActive)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="custom-cursor" aria-hidden="true">
    <span ref="ring" class="custom-cursor__ring"></span>
    <span ref="dot" class="custom-cursor__dot"></span>
  </div>
</template>

<style scoped>
.custom-cursor {
  position: fixed;
  z-index: 100;
  inset: 0;
  pointer-events: none;
}

.custom-cursor__ring,
.custom-cursor__dot {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  border-radius: 50%;
  will-change: transform;
}

.custom-cursor__ring {
  width: 2rem;
  height: 2rem;
  border: 1.5px solid rgba(255, 255, 255, 0.9);
  transition: transform 220ms ease-out;
}

.custom-cursor__dot {
  width: 0.4rem;
  height: 0.4rem;
  background: #fff;
  transition: transform 160ms ease-out;
}

@media (max-width: 759px), (prefers-reduced-motion: reduce) {
  .custom-cursor {
    display: none;
  }
}
</style>

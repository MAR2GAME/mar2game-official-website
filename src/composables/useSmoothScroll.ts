import Lenis from 'lenis'
import { onMounted, onUnmounted } from 'vue'

export function useSmoothScroll() {
  let lenis: Lenis | undefined
  let frame = 0

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    lenis = new Lenis({
      duration: 2.5,
      easing: (value: number) => Math.min(1, 1.001 - 2 ** (-10 * value)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 2
    })

    const raf = (time: number) => {
      lenis?.raf(time)
      frame = requestAnimationFrame(raf)
    }

    frame = requestAnimationFrame(raf)
  })

  onUnmounted(() => {
    cancelAnimationFrame(frame)
    lenis?.destroy()
  })
}

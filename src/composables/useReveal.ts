import { onMounted, onUnmounted } from 'vue'

export function useReveal(selector = '[data-reveal]') {
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const initialize = () => {
      const nodes = document.querySelectorAll<HTMLElement>(selector)
      if (!nodes.length) return

      const revealAll = () => nodes.forEach((node) => node.classList.add('is-visible'))

      if (!('IntersectionObserver' in window)) {
        revealAll()
        return
      }

      document.documentElement.classList.add('motion-enabled')
      const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal-trigger]'))
      const groupedNodes = new Set<HTMLElement>()

      triggers.forEach((trigger) => {
        trigger.querySelectorAll<HTMLElement>(selector).forEach((node) => groupedNodes.add(node))
      })

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const target = entry.target as HTMLElement
            if (target.hasAttribute('data-reveal-trigger')) {
              target.querySelectorAll<HTMLElement>(selector).forEach((node) => {
                node.classList.add('is-visible')
                observer?.unobserve(node)
              })
              observer?.unobserve(target)
              return
            }

            if (groupedNodes.has(target)) return

            target.classList.add('is-visible')
            observer?.unobserve(target)
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px 12% 0px' }
      )

      nodes.forEach((node) => observer?.observe(node))
      triggers.forEach((trigger) => observer?.observe(trigger))
    }

    requestAnimationFrame(() => requestAnimationFrame(initialize))
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}

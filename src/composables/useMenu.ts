import { ref } from 'vue'

export function useMenu() {
  const isOpen = ref(false)

  function openMenu() {
    isOpen.value = true
    document.body.classList.add('menu-is-open')
  }

  function closeMenu() {
    isOpen.value = false
    document.body.classList.remove('menu-is-open')
  }

  function toggleMenu() {
    isOpen.value ? closeMenu() : openMenu()
  }

  return { isOpen, openMenu, closeMenu, toggleMenu }
}

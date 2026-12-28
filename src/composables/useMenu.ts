import { ref } from 'vue'

export function useMenu() {
  const isOpen = ref(false)

  function openMenu() {
    isOpen.value = true
  }

  function closeMenu() {
    isOpen.value = false
  }

  function toggleMenu() {
    isOpen.value ? closeMenu() : openMenu()
  }

  return { isOpen, openMenu, closeMenu, toggleMenu }
}

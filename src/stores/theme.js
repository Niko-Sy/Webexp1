import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const currentTheme = ref(localStorage.getItem('theme') || 'blue')

  function setTheme(theme) {
    currentTheme.value = theme
    document.documentElement.setAttribute('data-theme', theme === 'yellow' ? 'yellow' : '')
    localStorage.setItem('theme', theme)
  }

  function toggleTheme() {
    setTheme(currentTheme.value === 'blue' ? 'yellow' : 'blue')
  }

  // Initialize theme on load
  setTheme(currentTheme.value)

  return {
    currentTheme,
    setTheme,
    toggleTheme
  }
})

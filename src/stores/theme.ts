import { defineStore } from 'pinia'
import { ref } from 'vue'
import { THEMES } from '../types'

const STORAGE_KEY = 'calendar-theme'

export const useThemeStore = defineStore('theme', () => {
  const currentTheme = ref(localStorage.getItem(STORAGE_KEY) || 'light')

  function setTheme(name: string) {
    currentTheme.value = name
    localStorage.setItem(STORAGE_KEY, name)
    applyTheme()
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme.value)
  }

  // Apply on init
  applyTheme()

  return {
    currentTheme,
    themes: THEMES,
    setTheme,
    applyTheme,
  }
})

<template>
  <div class="theme-switcher" ref="containerRef">
    <button class="theme-trigger" @click="open = !open">
      <span class="theme-dot" :style="{ background: currentColors.accent }"></span>
      <span class="theme-label">{{ currentLabel }}</span>
      <svg class="arrow" :class="{ flipped: open }" width="12" height="12" viewBox="0 0 12 12">
        <path d="M3 5l3 3 3-3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      </svg>
    </button>
    <Transition name="dropdown">
      <div class="theme-dropdown" v-if="open">
        <button
          v-for="theme in themeStore.themes"
          :key="theme.name"
          :class="['theme-option', { active: themeStore.currentTheme === theme.name }]"
          @click="selectTheme(theme.name)"
        >
          <span class="theme-dot" :style="{ background: theme.colors.accent }"></span>
          <span>{{ theme.label }}</span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useThemeStore } from '../../stores/theme'

const themeStore = useThemeStore()
const open = ref(false)
const containerRef = ref<HTMLElement | null>(null)

const currentLabel = computed(() => {
  const t = themeStore.themes.find(t => t.name === themeStore.currentTheme)
  return t?.label || '浅色'
})

const currentColors = computed(() => {
  const t = themeStore.themes.find(t => t.name === themeStore.currentTheme)
  return t?.colors || { primary: '#fff', accent: '#4A90D9' }
})

function selectTheme(name: string) {
  themeStore.setTheme(name)
  open.value = false
}

function onClickOutside(e: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', onClickOutside))
</script>

<style scoped>
.theme-switcher {
  position: relative;
}

.theme-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
}

.theme-trigger:hover {
  background: var(--hover-bg);
}

.theme-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}

.theme-label {
  min-width: 48px;
}

.arrow {
  transition: transform 0.2s;
}

.arrow.flipped {
  transform: rotate(180deg);
}

.theme-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 6px;
  box-shadow: var(--shadow-md);
  z-index: 100;
  min-width: 140px;
}

.theme-option {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  color: var(--text-primary);
}

.theme-option:hover {
  background: var(--hover-bg);
}

.theme-option.active {
  background: var(--accent-light);
  color: var(--accent-color);
  font-weight: 600;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>

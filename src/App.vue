<template>
  <div class="app-container">
    <AppHeader />
    <main class="app-main">
      <Transition name="view-fade" mode="out-in">
        <MonthView v-if="calendarStore.viewType === 'month'" />
        <WeekView v-else />
      </Transition>
    </main>
    <TaskModal />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { useCalendarStore } from './stores/calendar'
import { useTaskStore } from './stores/tasks'
import { useThemeStore } from './stores/theme'
import AppHeader from './components/ui/AppHeader.vue'
import MonthView from './components/calendar/MonthView.vue'
import WeekView from './components/calendar/WeekView.vue'
import TaskModal from './components/task/TaskModal.vue'

const calendarStore = useCalendarStore()
const taskStore = useTaskStore()
const themeStore = useThemeStore()

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && taskStore.isModalOpen) {
    taskStore.closeModal()
  }
}

onMounted(() => {
  themeStore.applyTheme()
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
})
</script>

<style>
@import './assets/styles/themes.css';
@import './assets/styles/base.css';

.app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
}

.app-main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.view-fade-enter-active,
.view-fade-leave-active {
  transition: opacity 0.2s ease;
}

.view-fade-enter-from,
.view-fade-leave-to {
  opacity: 0;
}
</style>

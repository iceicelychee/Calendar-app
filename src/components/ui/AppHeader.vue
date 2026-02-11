<template>
  <header class="app-header">
    <div class="header-left">
      <h1 class="app-title">CalendarFlow</h1>
      <ViewToggle />
    </div>

    <div class="header-center">
      <button class="nav-btn" @click="goPrev" title="上一个">
        <svg width="20" height="20" viewBox="0 0 20 20"><path d="M13 4l-6 6 6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <span class="date-display">{{ dateDisplay }}</span>
      <button class="nav-btn" @click="goNext" title="下一个">
        <svg width="20" height="20" viewBox="0 0 20 20"><path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <button class="today-btn" @click="calendarStore.goToToday()">今天</button>
    </div>

    <div class="header-right">
      <ThemeSwitcher />
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCalendarStore } from '../../stores/calendar'
import { formatMonthYear, formatWeekRange } from '../../utils/date'
import ViewToggle from './ViewToggle.vue'
import ThemeSwitcher from './ThemeSwitcher.vue'

const calendarStore = useCalendarStore()

const dateDisplay = computed(() => {
  if (calendarStore.viewType === 'month') {
    return formatMonthYear(calendarStore.currentDate)
  }
  return formatWeekRange(calendarStore.weekDays)
})

function goPrev() {
  if (calendarStore.viewType === 'month') {
    calendarStore.goToPrevMonth()
  } else {
    calendarStore.goToPrevWeek()
  }
}

function goNext() {
  if (calendarStore.viewType === 'month') {
    calendarStore.goToNextMonth()
  } else {
    calendarStore.goToNextWeek()
  }
}
</script>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.app-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--accent-color);
  letter-spacing: -0.5px;
}

.header-center {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  color: var(--text-secondary);
}

.nav-btn:hover {
  background: var(--hover-bg);
  color: var(--text-primary);
}

.date-display {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  min-width: 160px;
  text-align: center;
}

.today-btn {
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--accent-color);
  border: 1px solid var(--accent-color);
  margin-left: 4px;
}

.today-btn:hover {
  background: var(--accent-light);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>

<template>
  <div class="week-view">
    <div class="week-header">
      <div class="time-gutter-header"></div>
      <div
        v-for="day in calendarStore.weekDays"
        :key="day.date.toISOString()"
        :class="['week-day-header', { 'is-today': day.isToday }]"
      >
        <span class="week-day-name">{{ WEEKDAY_LABELS[day.date.getDay() === 0 ? 6 : day.date.getDay() - 1] }}</span>
        <span :class="['week-day-num', { 'today-badge': day.isToday }]">{{ day.date.getDate() }}</span>
      </div>
    </div>

    <div class="week-body" ref="weekBodyRef">
      <div class="week-grid">
        <!-- Time gutter -->
        <div class="time-gutter">
          <div v-for="h in 24" :key="h" class="time-label">
            {{ String(h - 1).padStart(2, '0') }}:00
          </div>
        </div>

        <!-- Day columns -->
        <div
          v-for="day in calendarStore.weekDays"
          :key="day.date.toISOString()"
          class="day-column"
        >
          <div
            v-for="h in 24"
            :key="h"
            class="hour-slot"
            @click="onSlotClick(day.date, h - 1)"
          ></div>

          <!-- Tasks -->
          <div
            v-for="task in getTasksForDay(day.date)"
            :key="task.id"
            class="week-task"
            :style="getTaskStyle(task)"
            @click.stop="taskStore.openModal(undefined, task)"
          >
            <span class="week-task-title">{{ task.title }}</span>
            <span class="week-task-time">{{ formatTime(task.startTime) }} - {{ formatTime(task.endTime) }}</span>
          </div>

          <!-- Current time indicator -->
          <div
            v-if="day.isToday"
            class="current-time-line"
            :style="{ top: currentTimePosition + '%' }"
          >
            <span class="current-time-dot"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useCalendarStore } from '../../stores/calendar'
import { useTaskStore } from '../../stores/tasks'
import { WEEKDAY_LABELS, formatTime, getHourFromISO } from '../../utils/date'
import type { Task } from '../../types'

const calendarStore = useCalendarStore()
const taskStore = useTaskStore()
const weekBodyRef = ref<HTMLElement | null>(null)

const HOUR_HEIGHT = 60 // px per hour
const hourHeightPx = `${HOUR_HEIGHT}px`
const gridMinHeight = `${24 * HOUR_HEIGHT}px`

const currentTimePosition = ref(0)
let timer: number | null = null

function updateCurrentTime() {
  const now = new Date()
  currentTimePosition.value = ((now.getHours() + now.getMinutes() / 60) / 24) * 100
}

onMounted(() => {
  updateCurrentTime()
  timer = window.setInterval(updateCurrentTime, 60000)

  // Scroll to 8 AM
  if (weekBodyRef.value) {
    weekBodyRef.value.scrollTop = 8 * HOUR_HEIGHT
  }
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

function getTasksForDay(date: Date): Task[] {
  return taskStore.getTasksByDate(date)
}

function getTaskStyle(task: Task) {
  const startHour = getHourFromISO(task.startTime)
  const endHour = getHourFromISO(task.endTime)
  const duration = Math.max(endHour - startHour, 0.5) // min 30min display

  return {
    top: `${startHour * HOUR_HEIGHT}px`,
    height: `${duration * HOUR_HEIGHT - 2}px`,
    background: task.color,
    opacity: task.isCompleted ? 0.5 : 1,
  }
}

function onSlotClick(date: Date, hour: number) {
  const d = new Date(date)
  d.setHours(hour, 0, 0, 0)
  taskStore.openModal(d)
}
</script>

<style scoped>
.week-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.week-header {
  display: flex;
  border-bottom: 2px solid var(--border-color);
  background: var(--bg-secondary);
  flex-shrink: 0;
}

.time-gutter-header {
  width: 60px;
  flex-shrink: 0;
}

.week-day-header {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 0;
  gap: 4px;
}

.week-day-header.is-today {
  background: var(--accent-light);
}

.week-day-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
}

.week-day-num {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  border-radius: 50%;
}

.today-badge {
  background: var(--today-bg) !important;
  color: var(--today-text) !important;
}

.week-body {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

.week-grid {
  display: flex;
  position: relative;
  min-height: v-bind(gridMinHeight);
}

.time-gutter {
  width: 60px;
  flex-shrink: 0;
}

.time-label {
  height: v-bind(hourHeightPx);
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  padding-right: 8px;
  font-size: 11px;
  color: var(--text-muted);
  transform: translateY(-7px);
}

.day-column {
  flex: 1;
  position: relative;
  border-left: 1px solid var(--border-color);
}

.hour-slot {
  height: v-bind(hourHeightPx);
  border-bottom: 1px solid var(--border-color);
  cursor: pointer;
}

.hour-slot:hover {
  background: var(--hover-bg);
}

.week-task {
  position: absolute;
  left: 2px;
  right: 2px;
  border-radius: 6px;
  padding: 4px 6px;
  color: #fff;
  font-size: 12px;
  overflow: hidden;
  cursor: pointer;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: opacity 0.2s, transform 0.1s;
}

.week-task:hover {
  opacity: 0.9;
  transform: scale(1.01);
  z-index: 11;
}

.week-task-title {
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.week-task-time {
  font-size: 10px;
  opacity: 0.8;
}

.current-time-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: #e74c3c;
  z-index: 20;
  pointer-events: none;
}

.current-time-dot {
  position: absolute;
  left: -5px;
  top: -4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #e74c3c;
}
</style>

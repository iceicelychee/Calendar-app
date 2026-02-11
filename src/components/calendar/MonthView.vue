<template>
  <div class="month-view">
    <div class="weekday-header">
      <div v-for="label in WEEKDAY_LABELS" :key="label" class="weekday-label">
        {{ label }}
      </div>
    </div>
    <div class="month-grid">
      <DayCell v-for="(day, i) in calendarStore.monthDays" :key="i" :day="day" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCalendarStore } from '../../stores/calendar'
import { WEEKDAY_LABELS } from '../../utils/date'
import DayCell from './DayCell.vue'

const calendarStore = useCalendarStore()
</script>

<style scoped>
.month-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.weekday-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
}

.weekday-label {
  padding: 10px 0;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
}

.month-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-auto-rows: 1fr;
}
</style>

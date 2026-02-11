<template>
  <div class="view-toggle">
    <button
      :class="['toggle-btn', { active: calendarStore.viewType === 'month' }]"
      @click="calendarStore.setViewType('month')"
    >
      月
    </button>
    <button
      :class="['toggle-btn', { active: calendarStore.viewType === 'week' }]"
      @click="calendarStore.setViewType('week')"
    >
      周
    </button>
  </div>
</template>

<script setup lang="ts">
import { useCalendarStore } from '../../stores/calendar'

const calendarStore = useCalendarStore()
</script>

<style scoped>
.view-toggle {
  display: flex;
  background: var(--bg-tertiary);
  border-radius: 8px;
  padding: 3px;
  gap: 2px;
}

.toggle-btn {
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  transition: all 0.2s ease;
}

.toggle-btn:hover {
  color: var(--text-primary);
}

.toggle-btn.active {
  background: var(--accent-color);
  color: var(--today-text);
  box-shadow: var(--shadow-sm);
}
</style>

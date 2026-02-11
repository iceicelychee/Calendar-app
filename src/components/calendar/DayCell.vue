<template>
  <div
    :class="['day-cell', {
      'other-month': !day.isCurrentMonth,
      'is-today': day.isToday,
      'is-weekend': day.isWeekend,
    }]"
    @click="onCellClick"
  >
    <div class="day-header">
      <span :class="['day-number', { 'today-badge': day.isToday }]">
        {{ day.date.getDate() }}
      </span>
    </div>
    <div class="day-tasks">
      <TaskCard v-for="task in dayTasks" :key="task.id" :task="task" />
      <span v-if="overflowCount > 0" class="more-tasks" @click.stop="showAll = !showAll">
        +{{ overflowCount }} 更多
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useTaskStore } from '../../stores/tasks'
import type { CalendarDay } from '../../types'
import TaskCard from '../task/TaskCard.vue'

const props = defineProps<{ day: CalendarDay }>()
const taskStore = useTaskStore()
const showAll = ref(false)

const MAX_VISIBLE = 3

const allTasks = computed(() => taskStore.getTasksByDate(props.day.date))

const dayTasks = computed(() => {
  if (showAll.value) return allTasks.value
  return allTasks.value.slice(0, MAX_VISIBLE)
})

const overflowCount = computed(() => {
  if (showAll.value) return 0
  return Math.max(0, allTasks.value.length - MAX_VISIBLE)
})

function onCellClick() {
  taskStore.openModal(props.day.date)
}
</script>

<style scoped>
.day-cell {
  min-height: 100px;
  padding: 4px 6px;
  border: 1px solid var(--border-color);
  background: var(--bg-primary);
  cursor: pointer;
  transition: background 0.15s;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.day-cell:hover {
  background: var(--hover-bg);
}

.day-cell.other-month {
  opacity: 0.4;
}

.day-cell.is-weekend .day-number {
  color: var(--weekend-text);
}

.day-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 4px;
}

.day-number {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.today-badge {
  background: var(--today-bg) !important;
  color: var(--today-text) !important;
  font-weight: 700;
}

.day-tasks {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  overflow: hidden;
}

.more-tasks {
  font-size: 11px;
  color: var(--accent-color);
  cursor: pointer;
  padding: 1px 4px;
}

.more-tasks:hover {
  text-decoration: underline;
}
</style>

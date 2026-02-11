<template>
  <div
    :class="['task-card', { completed: task.isCompleted }]"
    :style="{ '--task-color': task.color }"
    @click.stop="taskStore.openModal(undefined, task)"
  >
    <span class="task-dot"></span>
    <span class="task-title">{{ task.title }}</span>
    <span class="task-time">{{ timeLabel }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatTime } from '../../utils/date'
import { useTaskStore } from '../../stores/tasks'
import type { Task } from '../../types'

const props = defineProps<{ task: Task }>()
const taskStore = useTaskStore()

const timeLabel = computed(() => {
  return `${formatTime(props.task.startTime)}`
})
</script>

<style scoped>
.task-card {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--task-color);
  cursor: pointer;
  font-size: 12px;
  line-height: 1.4;
  color: #fff;
  overflow: hidden;
  white-space: nowrap;
  transition: opacity 0.2s, transform 0.1s;
}

.task-card:hover {
  opacity: 0.85;
  transform: scale(1.02);
}

.task-card.completed {
  opacity: 0.5;
  text-decoration: line-through;
}

.task-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255,255,255,0.7);
  flex-shrink: 0;
}

.task-title {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-time {
  flex-shrink: 0;
  font-size: 10px;
  opacity: 0.8;
}
</style>

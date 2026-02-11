<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="taskStore.isModalOpen" class="modal-overlay" @click.self="taskStore.closeModal()">
        <div class="modal-content">
          <div class="modal-header">
            <h3>{{ taskStore.selectedTask ? '编辑任务' : '新建任务' }}</h3>
            <button class="modal-close" @click="taskStore.closeModal()">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path d="M4 4l10 10M14 4l-10 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <TaskForm
            :task="taskStore.selectedTask"
            :default-date="taskStore.modalDate"
            @submit="onSubmit"
            @delete="onDelete"
            @cancel="taskStore.closeModal()"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useTaskStore } from '../../stores/tasks'
import type { TaskFormData } from '../../types'
import TaskForm from './TaskForm.vue'

const taskStore = useTaskStore()

function onSubmit(data: TaskFormData) {
  if (taskStore.selectedTask) {
    taskStore.updateTask(taskStore.selectedTask.id, data)
  } else {
    taskStore.addTask(data)
  }
  taskStore.closeModal()
}

function onDelete(id: string) {
  taskStore.deleteTask(id)
  taskStore.closeModal()
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: var(--modal-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 20px;
}

.modal-content {
  background: var(--bg-primary);
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 480px;
  box-shadow: var(--shadow-lg);
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
}

.modal-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  color: var(--text-secondary);
}

.modal-close:hover {
  background: var(--hover-bg);
  color: var(--text-primary);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content {
  transform: scale(0.95) translateY(10px);
}

.modal-leave-to .modal-content {
  transform: scale(0.95) translateY(10px);
}
</style>

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { isSameDay, parseISO, isWithinInterval, startOfDay, endOfDay } from 'date-fns'
import type { Task, TaskFormData } from '../types'

const STORAGE_KEY = 'calendar-tasks'

function loadFromStorage(): Task[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveToStorage(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>(loadFromStorage())
  const selectedTask = ref<Task | null>(null)
  const isModalOpen = ref(false)
  const modalDate = ref<Date | null>(null)

  function getTasksByDate(date: Date): Task[] {
    return tasks.value.filter(task => {
      const start = startOfDay(parseISO(task.startTime))
      const end = endOfDay(parseISO(task.endTime))
      const dayStart = startOfDay(date)
      return (
        isSameDay(parseISO(task.startTime), date) ||
        isSameDay(parseISO(task.endTime), date) ||
        isWithinInterval(dayStart, { start, end })
      )
    })
  }

  function addTask(formData: TaskFormData) {
    const now = new Date().toISOString()
    const task: Task = {
      id: crypto.randomUUID(),
      ...formData,
      isCompleted: false,
      createdAt: now,
      updatedAt: now,
    }
    tasks.value.push(task)
    saveToStorage(tasks.value)
  }

  function updateTask(id: string, formData: Partial<TaskFormData>) {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      Object.assign(task, formData, {
        updatedAt: new Date().toISOString(),
      })
      saveToStorage(tasks.value)
    }
  }

  function toggleComplete(id: string) {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.isCompleted = !task.isCompleted
      task.updatedAt = new Date().toISOString()
      saveToStorage(tasks.value)
    }
  }

  function deleteTask(id: string) {
    tasks.value = tasks.value.filter(t => t.id !== id)
    saveToStorage(tasks.value)
  }

  function openModal(date?: Date, task?: Task) {
    modalDate.value = date || null
    selectedTask.value = task || null
    isModalOpen.value = true
  }

  function closeModal() {
    isModalOpen.value = false
    selectedTask.value = null
    modalDate.value = null
  }

  return {
    tasks,
    selectedTask,
    isModalOpen,
    modalDate,
    getTasksByDate,
    addTask,
    updateTask,
    toggleComplete,
    deleteTask,
    openModal,
    closeModal,
  }
})

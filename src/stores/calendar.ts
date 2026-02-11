import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  addMonths, subMonths, addWeeks, subWeeks,
  eachDayOfInterval, isSameMonth, isToday, isWeekend
} from 'date-fns'
import type { ViewType, CalendarDay } from '../types'

export const useCalendarStore = defineStore('calendar', () => {
  const currentDate = ref(new Date())
  const viewType = ref<ViewType>('month')
  const selectedDate = ref<Date | null>(null)

  const monthDays = computed<CalendarDay[]>(() => {
    const monthStart = startOfMonth(currentDate.value)
    const monthEnd = endOfMonth(currentDate.value)
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 })
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })

    return eachDayOfInterval({ start: gridStart, end: gridEnd }).map(date => ({
      date,
      isCurrentMonth: isSameMonth(date, currentDate.value),
      isToday: isToday(date),
      isWeekend: isWeekend(date),
    }))
  })

  const weekDays = computed<CalendarDay[]>(() => {
    const weekStart = startOfWeek(currentDate.value, { weekStartsOn: 1 })
    const weekEnd = endOfWeek(currentDate.value, { weekStartsOn: 1 })

    return eachDayOfInterval({ start: weekStart, end: weekEnd }).map(date => ({
      date,
      isCurrentMonth: isSameMonth(date, currentDate.value),
      isToday: isToday(date),
      isWeekend: isWeekend(date),
    }))
  })

  function setViewType(type: ViewType) {
    viewType.value = type
  }

  function goToNextMonth() {
    currentDate.value = addMonths(currentDate.value, 1)
  }

  function goToPrevMonth() {
    currentDate.value = subMonths(currentDate.value, 1)
  }

  function goToNextWeek() {
    currentDate.value = addWeeks(currentDate.value, 1)
  }

  function goToPrevWeek() {
    currentDate.value = subWeeks(currentDate.value, 1)
  }

  function goToToday() {
    currentDate.value = new Date()
  }

  function selectDate(date: Date) {
    selectedDate.value = date
  }

  return {
    currentDate,
    viewType,
    selectedDate,
    monthDays,
    weekDays,
    setViewType,
    goToNextMonth,
    goToPrevMonth,
    goToNextWeek,
    goToPrevWeek,
    goToToday,
    selectDate,
  }
})

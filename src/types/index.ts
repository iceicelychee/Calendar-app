export interface Task {
  id: string
  title: string
  description: string
  startTime: string // ISO 8601
  endTime: string   // ISO 8601
  color: string     // hex color
  isCompleted: boolean
  createdAt: string
  updatedAt: string
}

export interface TaskFormData {
  title: string
  description: string
  startTime: string
  endTime: string
  color: string
}

export interface CalendarDay {
  date: Date
  isCurrentMonth: boolean
  isToday: boolean
  isWeekend: boolean
}

export type ViewType = 'month' | 'week'

export interface ThemeConfig {
  name: string
  label: string
  colors: {
    primary: string
    accent: string
  }
}

export const TASK_COLORS = [
  '#4A90D9', '#E74C3C', '#2ECC71', '#F39C12',
  '#9B59B6', '#1ABC9C', '#E67E22', '#3498DB',
  '#E91E63', '#00BCD4'
] as const

export const THEMES: ThemeConfig[] = [
  { name: 'light', label: '浅色', colors: { primary: '#ffffff', accent: '#4A90D9' } },
  { name: 'dark', label: '深色', colors: { primary: '#1a1a2e', accent: '#6C63FF' } },
  { name: 'ocean', label: '海洋蓝', colors: { primary: '#e8f4f8', accent: '#0077B6' } },
  { name: 'forest', label: '森林绿', colors: { primary: '#e8f5e9', accent: '#2E7D32' } },
  { name: 'sunset', label: '暖橘', colors: { primary: '#fff3e0', accent: '#E65100' } },
  { name: 'lavender', label: '薰衣草', colors: { primary: '#f3e5f5', accent: '#7B1FA2' } },
]

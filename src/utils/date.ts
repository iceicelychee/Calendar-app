import { format, parseISO } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export function formatMonthYear(date: Date): string {
  return format(date, 'yyyy年 M月', { locale: zhCN })
}

export function formatWeekRange(days: { date: Date }[]): string {
  if (days.length < 2) return ''
  const start = days[0]!.date
  const end = days[days.length - 1]!.date
  return `${format(start, 'M月d日')} - ${format(end, 'M月d日')}`
}

export function formatTime(isoString: string): string {
  return format(parseISO(isoString), 'HH:mm')
}

export function formatDateForInput(date: Date): string {
  return format(date, "yyyy-MM-dd'T'HH:mm")
}

export function getHourFromISO(isoString: string): number {
  const d = parseISO(isoString)
  return d.getHours() + d.getMinutes() / 60
}

export const WEEKDAY_LABELS = ['一', '二', '三', '四', '五', '六', '日']

import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  startOfMonth,
  startOfWeek,
} from "date-fns"
import { ptBR } from "date-fns/locale"

export type DateRange = {
  from?: Date
  to?: Date
}

export function getCalendarDays(monthDate: Date): Date[] {
  const start = startOfWeek(startOfMonth(monthDate), { weekStartsOn: 0 })

  const end = endOfWeek(endOfMonth(monthDate), { weekStartsOn: 0 })

  return eachDayOfInterval({ start, end })
}

export function isInRange(day: Date, range: DateRange): boolean {
  if (!range.from || !range.to) return false

  return isWithinInterval(day, { start: range.from, end: range.to })
}

export function isRangeEdge(day: Date, range: DateRange): boolean {
  return Boolean(
    (range.from && isSameDay(day, range.from)) ||
      (range.to && isSameDay(day, range.to)),
  )
}

export function formatRangeDisplay(range: DateRange): string {
  if (!range.from && !range.to) return ""

  if (range.from && !range.to) {
    return format(range.from, "dd/MM/yyyy", { locale: ptBR })
  }

  if (range.from && range.to) {
    return `${format(range.from, "dd/MM/yyyy", { locale: ptBR })} — ${format(
      range.to,
      "dd/MM/yyyy",
      { locale: ptBR },
    )}`
  }

  return ""
}

export function nextSelection(range: DateRange, clickedDay: Date): DateRange {
  // nenhum periodo ainda selecionado, ou um periodo completo ja fechado:
  // começa um novo periodo do zero
  if (!range.from || (range.from && range.to)) {
    return { from: clickedDay, to: undefined }
  }

  // ja tem "from", esta esperando o clique do "to"
  if (isBefore(clickedDay, range.from)) {
    // clicou antes do inicio: vira o novo inicio
    return { from: clickedDay, to: range.from }
  }

  return { from: range.from, to: clickedDay }
}

export function formatSingleDate(value?: Date | string): string {
  if (!value) return ""

  const date = typeof value === "string" ? new Date(`${value}T00:00:00`) : value

  if (Number.isNaN(date.getTime())) return ""

  return format(date, "dd/MM/yyyy", { locale: ptBR })
}

export function parseSingleDate(value?: Date | string): Date | undefined {
  if (!value) return undefined

  const date = typeof value === "string" ? new Date(`${value}T00:00:00`) : value

  return Number.isNaN(date.getTime()) ? undefined : date
}

export { addMonths, format, isSameMonth, ptBR }

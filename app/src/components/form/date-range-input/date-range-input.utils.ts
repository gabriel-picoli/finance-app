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
  // Nenhum período ainda selecionado, ou um período completo já fechado:
  // começa um novo período do zero
  if (!range.from || (range.from && range.to)) {
    return { from: clickedDay, to: undefined }
  }

  // Já tem "from", está esperando o clique do "to"
  if (isBefore(clickedDay, range.from)) {
    // clicou antes do início: vira o novo início
    return { from: clickedDay, to: range.from }
  }

  return { from: range.from, to: clickedDay }
}

export { addMonths, format, isSameMonth, ptBR }
